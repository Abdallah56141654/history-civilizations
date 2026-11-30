# Historica | هيستوريكا

A multilingual digital encyclopedia of human history, built as a static Next.js site.

**Live:** https://abdallah56141654.github.io/history-civilizations/

**Languages (12):** English, العربية, 中文, हिन्दी, Español, Français, বাংলা, Português, Русский, Bahasa Indonesia, Deutsch, Italiano.

**Content:** 28 civilizations and 150+ sourced records - people, events, places, articles (including a science-of-history / historiography section), mysteries, artifacts, technologies, comparison profiles and quizzes. Arabic and English carry full depth; the other languages fall back to English with a visible notice where a translation is still missing.

## Tech stack
Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS 3 · no database or backend.

## Development
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL (and NEXT_PUBLIC_BASE_PATH for GitHub project pages)
npm run dev                  # http://localhost:3000 (redirects to your browser language)
```

## Quality gates
```bash
npm run validate     # content integrity: ids, relations, sources, language coverage
npm run typecheck    # tsc --noEmit
npm run build        # static export to ./out
NEXT_PUBLIC_BASE_PATH=/history-civilizations npm run check:build   # verifies built pages and internal links
```

## Deployment
GitHub Actions builds on every push to `main` and deploys `./out` to GitHub Pages.
For `https://user.github.io/repo` set `NEXT_PUBLIC_BASE_PATH=/repo` before building.

## Environment variables
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for canonical, hreflang, sitemap |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path for GitHub project pages |

## Multilingual system
- URLs: `/<lang>/…` for all 12 languages. Arabic renders with `dir="rtl"`.
- Root `/` picks a language client-side: saved choice -> browser languages -> English. IP is never used.
- Every page emits canonical + `hreflang` (including `x-default`).
- UI strings: `src/i18n/dictionaries/<lang>.json`. Content text lives per language inside each record, with English fallback and a visible "not translated" notice.
- **Add a language:** add it to `src/i18n/config.ts`, create its dictionary, register it in `get-dictionary.ts`, add names to the data records.

## Content management
Content is data, not components: one object per record in `src/data/*.ts` (`names` in all languages, per-language `summary`, `keywords` for search).
Every record has `status: "draft" | "reviewed"`. Drafts are `noindex` and excluded from the sitemap; `reviewed` records are published and indexed.
Editorial workflow: research -> draft -> source verification -> review -> publish. Every reviewed record cites at least one real source. AI must not publish facts unverified.
Images: records carry source, creator, license, licenseUrl and attribution (`ImageRecord`). No image is shipped without a verified license.

## Data model
`src/data/*.ts` holds civilizations, people, events, places, articles, sources, authors, mysteries, artifacts, technologies, profiles and quizzes. Entities reference each other by id (`civIds`, `personIds`, `eventIds`, `placeIds`, `sourceIds`, `authorId`); `src/lib/content.ts` resolves the relations, so a page links to everything related automatically. Add a record and its pages, cards, search entry and cross-links appear on the next build.

## Search
- Index generated at build time, one file per language: `/<lang>/search-index.json`.
- Fetched lazily on first search-box focus, then cached in memory.
- Arabic/Latin normalization (diacritics, alef/ya/ta-marbuta variants), names in all languages, keyword synonyms, one-typo tolerance.
- Accessible autocomplete combobox; results page `/<lang>/search/?q=…` with type/civilization/period/region filters in the URL.
