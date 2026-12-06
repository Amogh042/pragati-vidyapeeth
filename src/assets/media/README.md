# Media Assets

Drop photos and videos into these folders — the site picks them up automatically.
Name files `01.jpg`, `02.jpg`, … to control display order.

**Supported formats:** jpg, jpeg, png, webp, avif, mp4, webm

| Folder | Shows on | Notes |
|---|---|---|
| `hero/` | Homepage hero (top of page) | First image or video used in the Hero visual slot. Recommended size: 1020×1200px (4:5 / 5:6 ratio). |
| `home-campus/` | Homepage "For Parents" section | First image only. Aspect 4:3. |
| `director/` | About page — Director's Profile | First image only. Recommended size: 900×1200px (3:4 portrait). |
| `gallery/` | Dedicated Gallery page (`/gallery`) | Drop any photos here without renaming. They load automatically with responsive optimization. |
| `programs/preschool/` | Programs Hub — Preschool block | Drop the preschool logo or photo here (e.g. `logo.png`). |
| `programs/career-academy/` | Programs Hub — Career Academy block | Drop the Career Academy logo or photo here. |
| `programs/sslc-classes/` | Programs Hub — SSLC Classes block | Drop the SSLC Classes logo or photo here. |
| `programs/x-cbse-classes/` | Programs Hub — X-CBSE Classes block | Drop the X-CBSE Classes logo or photo here. |
| `programs/learnx/` | Programs Hub — LearnX block | Drop the LearnX logo or photo here. |

If a folder is empty the site shows the existing placeholder, so nothing breaks while you're adding photos.

## Programme logos — automatic background removal

Logos dropped into `programs/<slug>/` can have a plain white (or any solid-colour) background — JPEGs from WhatsApp are fine.
`npm run dev` and `npm run build` automatically run `scripts/process-logos.mjs`, which:

- cuts away the background connected to the image edges (white areas *inside* the logo are kept),
- cleans the anti-aliased edges so there's no white halo,
- trims empty margins so the logo displays as large as possible,
- writes the result to `_generated/programs/<slug>.png`, which the site uses instead of the original.

Your original file is never modified. Replace or add a logo, then restart `npm run dev` (or run `npm run logos`).
Don't edit `_generated/` by hand — it is rebuilt from the originals.
