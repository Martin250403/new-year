# To My Favorite Person — New Year 2027 Website

A romantic, interactive New Year 2027 web experience built for **Papuuu** (`Pattu` / `Motta Manda`) from **motta thalachii ♡**, featuring real photographs from `./images/`, a 2026 scrapbook timeline, tap-to-reveal gratitude cards, a dedicated pride section, a curated lightbox gallery, a wax-sealed interactive love letter, interactive star notes, a 2026 → 2027 sunrise wish, and a replayable 10-to-0 fireworks celebration.

---

## 1. Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## 2. Production Build

```bash
npm run build
```

This runs TypeScript type-checking (`tsc -b`), bundles the app into `dist/`, and automatically copies the root `images/` folder into `dist/images/` while leaving your original `images/` files untouched.

To preview the production build locally:

```bash
npm run preview
```

---

## 3. Personalizing Text, Nicknames, Letter & Captions

All editable copy lives in a single file:

- [`src/content/siteContent.ts`](src/content/siteContent.ts)

Inside `src/content/siteContent.ts`, you can easily edit:
- **Nicknames & Signature** (`people`): `Papuuu`, `Pattu`, `Motta Manda`, `motta thalachii ♡`
- **2026 Timeline & Captions** (`timeline.items`)
- **Gratitude Cards** (`gratitude.cards`)
- **2026 Journey / Proud of You Section** (`proud`)
- **Curated Photo Gallery** (`gallery.photos`)
- **The Love Letter** (`letter.paragraphs`, `salutation`, `signature`)
- **Interactive Star Notes** (`littleNotesSection.notes`)
- **2027 Wish & Final Celebration** (`wish2027`, `finalSurprise`, `quietEnding`)

---

## 4. Adding or Replacing Photos

Your original photos live in `./images/` (`cute/`, `dates/`, `early/`, `kodaikanal/`, `recent/`, `travel/`).
To add or swap photos:
1. Drop the new image into `./images/` (JPG, JPEG, PNG, WebP, or AVIF).
2. Add or update the entry's `src` path (e.g., `./images/kodaikanal/your-photo.jpg`) and `caption` in `src/content/siteContent.ts`.

---

## 5. Adding Your Own Ambient Music

Music never autoplays (it only starts when the **Ambient Music** button is clicked).
- Place your own licensed or personal MP3 track at: `public/audio/ambient.mp3`
- If no file is placed there, clicking the **Ambient Music** button gently plays a soft built-in Web Audio ambient chord pad.

---

## 6. Deploying Online (Static Hosting)

Because the site uses relative paths (`base: './'`) and requires no backend or API keys, you can deploy the `dist/` folder directly to any static host:
- **Netlify / Vercel / Cloudflare Pages**: Connect the repo or drag-and-drop the `dist/` folder (`npm run build` as build command, `dist` as output directory).
- **GitHub Pages**: Publish the contents of `dist/`.

> Note: If you want to keep private photographs private, deploy with password protection (e.g., Netlify Password Protection, Cloudflare Access, or a private link) rather than a public search-indexed site.
