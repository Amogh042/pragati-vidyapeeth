import type { ImageMetadata } from 'astro';

const allImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/media/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

const allVideos = import.meta.glob<string>(
  '/src/assets/media/**/*.{mp4,webm}',
  { eager: true, query: '?url', import: 'default' }
);

function filesInFolder<T>(
  store: Record<string, T>,
  folder: string,
  recursive = false,
): [string, T][] {
  const prefix = `/src/assets/media/${folder}/`;
  return Object.entries(store)
    .filter(([path]) => {
      if (!path.startsWith(prefix)) return false;
      const rel = path.slice(prefix.length);
      return recursive ? true : !rel.includes('/');
    })
    .sort(([a], [b]) => {
      const nameA = a.split('/').pop()!;
      const nameB = b.split('/').pop()!;
      return nameA.localeCompare(nameB, undefined, { numeric: true });
    });
}

export function getImages(folder: string, recursive = false): ImageMetadata[] {
  return filesInFolder(allImages, folder, recursive).map(([, mod]) => mod.default);
}

export function getImage(folder: string): ImageMetadata | undefined {
  return getImages(folder)[0];
}

export function getProgramImage(slug: string): ImageMetadata | undefined {
  // 0. Background-removed logo produced by scripts/process-logos.mjs
  const generated = allImages[`/src/assets/media/_generated/programs/${slug}.png`];
  if (generated) return generated.default;

  // 1. Check direct file: /src/assets/media/programs/{slug}.{ext}
  for (const [path, mod] of Object.entries(allImages)) {
    const filename = path.split('/').pop()?.split('.')[0]?.toLowerCase();
    if (path.startsWith('/src/assets/media/programs/') && filename === slug.toLowerCase()) {
      return mod.default;
    }
  }
  // 2. Check dedicated folder: /src/assets/media/programs/{slug}/
  const inFolder = getImage(`programs/${slug}`);
  if (inFolder) return inFolder;

  // 3. Fallback to gallery folder if previously used
  return getImage(`gallery/${slug}`);
}

export function getVideo(folder: string): string | undefined {
  const entries = filesInFolder(allVideos, folder);
  return entries[0]?.[1];
}
