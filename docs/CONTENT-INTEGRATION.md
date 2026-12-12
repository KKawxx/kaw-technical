# KAW. Content Integration

## Routes

- `/` - Portfolio home
- `/knowledge` - Published knowledge collection
- `/knowledge/[slug]` - Knowledge article
- `/projects` - Published project collection
- `/projects/[slug]` - Project detail

## Content sources

Knowledge and Project pages use the existing content query service.

Knowledge publication is controlled by `status`.
Project publication is controlled by `visibility`.

Draft content is not returned by the public query functions.

## MDX rendering

Detail pages use the shared `MdxContent` component.

MDX files remain in:

- `content/knowledge/`
- `content/projects/`

## Caching

Cached query wrappers use Next.js Cache Components.
When content changes during development, restart the dev server if
cached results appear stale.

## SEO

Page metadata uses the content SEO fields when available.
Knowledge metadata falls back to title and summary.
Project metadata uses the required project SEO object.

Set the deployment URL in the hosting environment when configuring
absolute canonical URLs and sitemap generation in a later phase.

## Adding content

Create an MDX file in the relevant content directory.
Add valid frontmatter matching the existing Zod schema.
Use `status: published` for Knowledge or `visibility: published`
for Projects only when the content is ready for public viewing.

Do not include customer names, credentials, private IP addresses,
production configurations, or confidential network diagrams.
