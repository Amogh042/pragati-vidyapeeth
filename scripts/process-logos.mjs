// Turns each programme logo into a tightly-cropped transparent PNG.
// Source: first image in src/assets/media/programs/<slug>/  (left untouched)
// Output: src/assets/media/_generated/programs/<slug>.png
// Runs automatically before `npm run dev` and `npm run build`; skips logos that are up to date.

import sharp from 'sharp';
import { readdir, stat, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const SRC_ROOT = 'src/assets/media/programs';
const OUT_ROOT = 'src/assets/media/_generated/programs';
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

// Max per-channel difference from the background colour that still counts as background.
const BG_TOLERANCE = 38;
// Width (px) of the anti-aliased edge band that gets colour-to-alpha treatment.
const EDGE_BAND = 2;
const TRIM_PADDING = 6;

async function mtime(file) {
  try { return (await stat(file)).mtimeMs; } catch { return 0; }
}

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

async function removeBackground(src, out) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const px = Buffer.from(data);

  const border = [];
  for (let x = 0; x < W; x++) border.push(x, (H - 1) * W + x);
  for (let y = 1; y < H - 1; y++) border.push(y * W, y * W + W - 1);

  const opaqueBorder = border.filter(i => px[i * 4 + 3] > 200);
  const alreadyTransparent = opaqueBorder.length < border.length / 2;

  if (!alreadyTransparent) {
    const bg = [0, 1, 2].map(c => median(opaqueBorder.map(i => px[i * 4 + c])));
    const diff = i => Math.max(
      Math.abs(px[i * 4] - bg[0]),
      Math.abs(px[i * 4 + 1] - bg[1]),
      Math.abs(px[i * 4 + 2] - bg[2]),
    );
    const isBgLike = i => px[i * 4 + 3] < 16 || diff(i) <= BG_TOLERANCE;

    // Flood-fill from the edges so enclosed light areas inside the logo survive.
    const bgMask = new Uint8Array(N);
    const queue = new Int32Array(N);
    let head = 0, tail = 0;
    for (const i of border) if (!bgMask[i] && isBgLike(i)) { bgMask[i] = 1; queue[tail++] = i; }
    while (head < tail) {
      const i = queue[head++], x = i % W, y = (i - x) / W;
      const next = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1];
      for (const n of next) if (n >= 0 && !bgMask[n] && isBgLike(n)) { bgMask[n] = 1; queue[tail++] = n; }
    }

    // Distance (in px, up to EDGE_BAND) from each logo pixel to the background.
    let band = bgMask;
    const edge = new Uint8Array(N);
    for (let step = 1; step <= EDGE_BAND; step++) {
      const grown = new Uint8Array(band);
      for (let i = 0; i < N; i++) {
        if (band[i]) continue;
        const x = i % W, y = (i - x) / W;
        if ((x > 0 && band[i - 1]) || (x < W - 1 && band[i + 1]) || (y > 0 && band[i - W]) || (y < H - 1 && band[i + W])) {
          grown[i] = 1;
          edge[i] = 1;
        }
      }
      band = grown;
    }

    for (let i = 0; i < N; i++) {
      const o = i * 4;
      if (bgMask[i]) { px[o + 3] = 0; continue; }
      if (!edge[i]) continue;
      // Colour-to-alpha: un-mix the background colour from anti-aliased edge pixels to avoid a halo.
      let a = 0;
      for (let c = 0; c < 3; c++) {
        const v = px[o + c], b = bg[c];
        const ac = v > b ? (v - b) / (255 - b || 1) : (b - v) / (b || 1);
        if (ac > a) a = ac;
      }
      a = Math.min(1, a);
      if (a <= 0.02) { px[o + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) {
        px[o + c] = Math.max(0, Math.min(255, Math.round((px[o + c] - bg[c] * (1 - a)) / a)));
      }
      px[o + 3] = Math.round(Math.min(px[o + 3], a * 255));
    }
  }

  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let i = 0; i < N; i++) {
    if (px[i * 4 + 3] <= 12) continue;
    const x = i % W, y = (i - x) / W;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) throw new Error('nothing left after background removal');

  const left = Math.max(0, x0 - TRIM_PADDING), top = Math.max(0, y0 - TRIM_PADDING);
  const width = Math.min(W, x1 + TRIM_PADDING + 1) - left;
  const height = Math.min(H, y1 + TRIM_PADDING + 1) - top;

  await sharp(px, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left, top, width, height })
    .png({ compressionLevel: 9 })
    .toFile(out);
  return { width, height, alreadyTransparent };
}

const slugs = (await readdir(SRC_ROOT, { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name);
await mkdir(OUT_ROOT, { recursive: true });

for (const slug of slugs) {
  const dir = path.join(SRC_ROOT, slug);
  const files = (await readdir(dir))
    .filter(f => IMAGE_EXT.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const out = path.join(OUT_ROOT, `${slug}.png`);

  if (files.length === 0) {
    if (await mtime(out)) { await rm(out); console.log(`[logos] ${slug}: source removed, deleted generated logo`); }
    continue;
  }

  const src = path.join(dir, files[0]);
  if ((await mtime(out)) >= (await mtime(src))) continue;

  try {
    const r = await removeBackground(src, out);
    console.log(`[logos] ${slug}: ${files[0]} -> ${out} (${r.width}x${r.height}${r.alreadyTransparent ? ', already transparent, trimmed' : ''})`);
  } catch (err) {
    console.warn(`[logos] ${slug}: skipped (${err.message})`);
  }
}
