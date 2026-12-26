# A Little Apology

A responsive, illustrated apology experience built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run typecheck
npm run build
npm start
```

## Customize

- Edit the personal messages and interactions in `components/apology-experience.tsx`.
- Edit the original SVG illustrations in `components/illustrations.tsx`.
- Theme colors and typography live in `app/globals.css`. Agrave Pro is the first font in the serif stack. The site uses Playfair Display from Google Fonts as its fallback. Install a properly licensed Agrave Pro font and add its `@font-face` rule if available.
- Page metadata lives in `app/layout.tsx` and the favicon in `app/icon.svg`.

Music is off by default. The toggle plays the included `public/apology-music.mp3` file on repeat. Replace that file to change the music. Animations respect the system reduced-motion preference.

Google Fonts requires an internet connection. The system font fallbacks work offline.
