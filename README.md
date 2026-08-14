# HH GOA 2026 — Builder ID

A production-quality, mobile-first image generator for **Hacker House Goa 2026**. Upload a photo and instantly create a branded **PFP Frame** or **Builder ID Card** — download it or share directly to X.

**BUILD. SHIP. SHARE.**

---

## Features

- **Two formats:** PFP Frame (1080×1080) and Builder ID Card (1080×1350)
- **Client-side rendering:** Live canvas preview — no server round-trips for editing
- **Photo controls:** Zoom, horizontal/vertical positioning, drag & pinch
- **HEIC support:** iPhone photos converted client-side via `heic2any`
- **Download:** Real PNG export at full resolution
- **Share to X:** Upload to Vercel Blob → public share page with dynamic OG/Twitter metadata
- **No auth:** Complete flow in one pass, no signup

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript, Tailwind CSS v4 |
| Motion | Framer Motion |
| Image Engine | HTML Canvas API |
| HEIC | heic2any |
| Storage | Vercel Blob |
| Deploy | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example env file:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `BLOB_READ_WRITE_TOKEN` | For sharing | Vercel Blob read/write token |
| `NEXT_PUBLIC_APP_URL` | Production | Canonical app URL for share links & OG metadata |

**Local development:** Download and sharing work without Blob for **download**. Share-to-X requires `BLOB_READ_WRITE_TOKEN`.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm start
```

---

## Vercel Deployment

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Add environment variables in Project Settings → Environment Variables:
   - `BLOB_READ_WRITE_TOKEN` — create a Blob store in your Vercel project dashboard
   - `NEXT_PUBLIC_APP_URL` — your production URL (e.g. `https://your-app.vercel.app`)
4. Deploy

Vercel Blob is automatically linked when you create a Blob store in the same project.

---

## Image Generation Architecture

All preview and export rendering happens **entirely in the browser** using a reusable canvas engine:

```
lib/canvas/
├── renderPfp.ts      # 1080×1080 PFP frame renderer
├── renderIdCard.ts   # 1080×1350 Builder ID renderer
├── cropUtils.ts      # Cover-crop, zoom, offset math
├── imageUtils.ts     # Canvas setup, blob export, image loading
├── fonts.ts          # Typography from CSS variables
└── types.ts          # Shared render types
```

### Render pipeline

1. **Upload** — File validated (type, size). HEIC converted to JPEG via `heic2any`.
2. **Preview** — `CanvasPreview` calls `renderPfp` or `renderIdCard` with `preview: true` (capped DPR for performance).
3. **Adjust** — Crop state (`offsetX`, `offsetY`, `zoom`) updated via sliders, drag, or pinch.
4. **Export** — Final render at full resolution with `devicePixelRatio` up to 3×.
5. **Download** — `canvas.toBlob()` → trigger browser download as PNG.
6. **Share** — PNG uploaded to Vercel Blob via `/api/upload` → metadata JSON stored → share page at `/share/[id]`.

### Crop algorithm

Photos use **cover-style cropping** — never stretched. The engine calculates a base scale to fill the target area, applies user zoom on top, then shifts the crop window via normalized offset (-1 to 1).

### Share & OG metadata

- Generated PNG stored at `shares/{id}/image.png` (public)
- Metadata at `shares/{id}/meta.json` (name, role, title, format, imageUrl)
- Share page uses dynamic `generateMetadata()` pointing OG/Twitter images to the generated graphic
- `opengraph-image.tsx` and `twitter-image.tsx` proxy the blob image for social crawlers

---

## Project Structure

```
app/
├── page.tsx                    # Landing page
├── builder/page.tsx            # Builder studio
├── share/[id]/page.tsx         # Public share page
├── share/[id]/opengraph-image.tsx
├── share/[id]/twitter-image.tsx
└── api/upload/route.ts         # Vercel Blob upload

components/
├── landing/                    # Hero section
├── builder/                    # Upload, controls, actions
├── preview/                    # Live canvas preview
├── share/                      # Share page actions
└── ui/                         # Button, Input, Label, Slider

lib/
├── canvas/                     # Image rendering engine
├── image/heic.ts               # HEIC conversion & validation
├── storage/share.ts            # Blob upload & metadata
├── sharing/client.ts           # Download & X share helpers
└── constants.ts                # Titles, sizes, share text
```

---

## User Flow

```
Landing → Upload photo → Adjust position/zoom → Edit fields (ID card)
       → Live preview → Download PNG / Share to X
```

---

## Privacy

- No accounts or authentication
- Original photos are **never** uploaded — only processed locally
- Only final generated graphics are stored (for sharing)

---

## License

Built for Hacker House Goa 2026 shortlisting task.

#FrameInGoa #HHGoa2026
