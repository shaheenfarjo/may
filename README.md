# Mohammed Ali Yassin · Architecture portfolio

Bilingual (English / Arabic) portfolio built with Next.js App Router. Every page is statically prerendered.

## Routes

| Path | Page |
|---|---|
| `/` | Redirects to `/en` |
| `/en`, `/ar` | Home: intro and selected work |
| `/<lang>/work/<slug>` | Project case study (currently INBAT) |
| `/<lang>/about` | Bio, education, experience, tools, CV/portfolio downloads, contact |

Arabic pages render right-to-left; layout uses CSS logical properties so both directions share one stylesheet.

## Editing content

- **Site, bio, CV entries, contact:** [`lib/site.ts`](lib/site.ts)
- **Projects:** [`lib/projects.ts`](lib/projects.ts). Images go in `public/work/<slug>/`. A project with `blocks` gets a case-study page; without them it shows as a card only. Fill `credits` (course, tutor, individual/group, role) for every project: graduate schools ask for it.
- **Interface labels:** [`lib/i18n.ts`](lib/i18n.ts)
- **CV and portfolio PDFs:** drop them in `public/` and set `cvPath` (one file per language) / `portfolioPath` in `lib/site.ts`; the download buttons appear automatically.

Every text field has an `en` and an `ar` value. Search for `CONFIRM` to find facts that still need Mohammed's sign-off.

## Brand

Visual values live in [`app/tokens.css`](app/tokens.css) (colour, type scale, spacing) and the typefaces in [`lib/fonts.ts`](lib/fonts.ts). They are neutral placeholders: applying the personal brand means changing those two files, not the components.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build
```

Set `NEXT_PUBLIC_SITE_URL=https://mohammedaliyassin.com` in Vercel to use a custom domain for canonical URLs, hreflang, Open Graph, `robots.txt` and `sitemap.xml`. On Vercel it falls back to the production deployment URL.
