# Tandem Consulting website

Static site built with Astro, GSAP and Lenis.

```bash
npm install
npm run dev       # local development
npm run build     # static output in dist/
npm run preview   # serve the built site
npm run check     # type check
npm test          # unit tests for the enquiry note
```

## Client portal and Tandem OS (preview)


- Entrance: `/preview`. Client portal: `/portal`. Tandem OS: `/os`. All are `noindex` and not linked from the public site.
- **Every name, number and file is sample data** (`src/content/demo/index.ts`). Tandem has no clients yet. Do not link these pages publicly, and add real sign-in, before any real client data goes near them.
- Overview figures are derived in `src/lib/app/derive.ts`, so they always agree with the modules.
- Shared shell: `src/layouts/App.astro`, styles `src/styles/app.css`, behaviour `src/lib/app/client.ts`. Navigation: `src/config/app.ts`.
- Not connected yet: sign-in, saving, payments, and the AI Assistant (it answers a fixed set of questions from the sample data).
