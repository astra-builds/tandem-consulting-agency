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

## Before publishing

- Set `enquiryEmail` and/or `enquiryEndpoint` in `src/config/site.ts`.
  Until then the form only lets visitors copy or download their note.
- Review the commitments in `src/content/method.ts` and the pages in `src/pages/`.
- The findings report is labelled as an example. Keep that label.

## Where things live

- Text: `src/content/`
- Colours and type: `src/styles/tokens.css`
- The light shapes: `src/components/ui/Planes.astro`. Their soft shadows are
  pre-rendered (`public/shadow-b.webp`, `shadow-c.webp`) because a live blur is
  too slow in Firefox. If you change a shape, re-render its shadow with
  ImageMagick, replacing `PATH` with the shape's `d` value:
  `magick -size 360x215 xc:none -fill "rgba(0,0,0,0.74)" -draw "scale 0.25,0.25 translate -20,26 path 'PATH'" -channel RGBA -blur 0x7 +channel public/shadow-b.webp`
- Home page sections: `src/components/home/`

`concepts/` holds the earlier still mockups and is not part of the site.
