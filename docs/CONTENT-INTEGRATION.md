# KAW. Content Integration

## Public routes

- `/` — Home; profile headline, current focus, featured public Knowledge and Projects.
- `/about` — Personal profile, experience, education, interests and career goals.
- `/expertise` — Areas of interest, current technical focus and career direction. It does not assert skill levels.
- `/knowledge` — Published Knowledge with type, tag and text search filters.
- `/knowledge/[slug]` — Published Knowledge article, date metadata and related items.
- `/projects` — Published Projects with category and text search filters.
- `/projects/[slug]` — Published Project case file.
- `/certifications` — Certification, Training, Course and Achievement records.
- `/contact` — Only configured email, resume and social links.

## Content sources

Profile and certification pages read the existing JSON collections through cached wrappers in `lib/content/cached-queries.ts`, backed by `lib/content/query-service.ts`.

The owner-approved public-data rule is: records intentionally placed in `content/profile/*.json` or `content/certifications/*.json` are intended for public display. Keep private details out. Optional contact fields are shown only when populated; empty collections and empty values are not fabricated or filled with placeholders.

Knowledge and Project pages use the same existing query service:
- Knowledge publication is controlled by `status`.
- Project publication is controlled by `visibility`.
- Project lifecycle `status` never controls publication.
- Draft content is excluded before list, detail, search and sitemap generation.

## MDX rendering

Detail pages use the shared `MdxContent` Server Component.

MDX files remain in:
- `content/knowledge/`
- `content/projects/`

Only trusted repository-controlled MDX is rendered. Preserve path validation in `lib/content/mdx-loader.ts`, frontmatter and tag validation in `lib/content/content-validator.ts`, and the shared rendering components under `components/mdx/`.

## Search and filters

- Knowledge: search title, summary, type, tags and body; filter by type and registered tag.
- Projects: search title, summary, objective, role, technologies and body; filter by category.
- Search and filters use URL query parameters and are server-rendered; no external search service is required.

## Caching

Cached query wrappers use Next.js Cache Components.
A content change is reflected after the corresponding deployment/build. During local development, restart the dev server if cached results appear stale.

## Dates

Content stores dates as date-only `YYYY-MM-DD` strings and displays `DD/MM/YYYY` using timezone-independent formatting. Keep date-only values out of timestamp conversion.

## SEO and deployment

Page metadata is defined per route. Knowledge metadata falls back to title and summary; Project metadata uses its required SEO object.

`app/sitemap.ts` builds static route entries and only published Knowledge/Project slugs. It returns an empty sitemap if `NEXT_PUBLIC_SITE_URL` is not set, rather than inventing a canonical domain. `app/robots.ts` blocks Vercel Preview environments from crawling.

Set `NEXT_PUBLIC_SITE_URL` to the real canonical HTTPS origin in the deployment environment before production indexing. Production deployment still requires owner approval and a verified Vercel deployment.

## Editing instructions

See `docs/CONTENT-EDITING-GUIDE.md` for file locations, JSON/MDX examples, schema fields, publication rules and the GitHub editing workflow.
