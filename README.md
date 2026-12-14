# Little Knocks website

The new website for Little Knocks Accident Repair Centre, Brendale. Built with [Astro](https://astro.build) as a static site and hosted on Cloudflare.

**Status:** work-in-progress preview. Not password-protected, but every page tells search engines not to index it (an `X-Robots-Tag: noindex` header plus a robots meta tag). The forms don't send anything yet.

## Run it locally

Needs Node 22.23 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Status line, nav, address, hours | `src/data/site.ts` |
| Resources list | `src/data/resources.ts` |
| Colours, spacing, radii (design tokens) | `src/styles/tokens.css` |
| Shared styles | `src/styles/global.css` |
| Header, footer, cards, FAQ and other parts | `src/components/` |
| Pages (one file per page, the path is the URL) | `src/pages/` |
| Logo and photos | `public/images/` |

Design decisions are recorded in `DESIGN.md`.

## Hosting

Cloudflare builds and deploys every push to `main`. Build command `npm run build`, output folder `dist`. Node version is set in `.node-version`.

## Before launch

- Remove the `X-Robots-Tag` line from `public/_headers`.
- Add a `Sitemap:` line to `public/robots.txt`.
- Remove the `robots` meta tag in `src/layouts/Base.astro`.
- Connect the forms (trade enquiry, careers).
- Replace every `[placeholder]` and "Photo to come" slot.
- Add redirects from the old WordPress addresses in `public/_redirects`.
- In Acuity (Intake Form Questions), point the Terms and Conditions link at https://www.littleknocks.com.au/terms-and-conditions/ in place of the OneDrive PDF.
- Restore any Acuity notes Summer wants back (originals in `docs/acuity-original-text.md`).
