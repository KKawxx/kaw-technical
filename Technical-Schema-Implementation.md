# Technical Schema Implementation Specification
## Personal Portfolio — Version 1.0

**Status:** Approved direction for implementation; verify package compatibility at implementation time.

## 1. Purpose

Translate the Content Schema into an implementable technical architecture covering:
- Runtime validation
- Type inference
- JSON and MDX parsing
- Content loading
- Draft / published handling
- Search and filtering
- Testing and build validation

## 2. Principles

1. Zod is the schema source of truth.
2. Infer TypeScript types from Zod.
3. Keep content separate from UI.
4. Process filesystem content on the server.
5. Validate content before production build.
6. Exclude drafts at the data-access and route-generation layers.
7. Avoid unnecessary database or CMS dependencies in v1.0.

## 3. Technology

| Component | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Validation | Zod |
| Frontmatter | gray-matter |
| MDX Rendering | next-mdx-remote / RSC |
| Markdown extensions | remark-gfm |
| Tests | Vitest |
| Deployment | Vercel |
| Source control | GitHub |

Use compatible stable versions. Verify the current Next.js, Zod, gray-matter, next-mdx-remote and remark-gfm compatibility before installing.

## 4. Proposed Project Structure

```text
personal-portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/page.tsx
│   ├── expertise/page.tsx
│   ├── knowledge/page.tsx
│   ├── knowledge/[slug]/page.tsx
│   ├── projects/page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── certifications/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── knowledge/
│   ├── projects/
│   ├── profile/
│   └── ui/
├── content/
│   ├── profile/
│   ├── knowledge/
│   ├── projects/
│   └── certifications/
├── config/
│   ├── navigation.ts
│   ├── tags.ts
│   └── site.ts
├── lib/
│   ├── schemas/
│   │   ├── common.schema.ts
│   │   ├── profile.schema.ts
│   │   ├── knowledge.schema.ts
│   │   ├── project.schema.ts
│   │   └── certification.schema.ts
│   ├── content/
│   │   ├── loader.ts
│   │   ├── parser.ts
│   │   ├── validator.ts
│   │   ├── knowledge.ts
│   │   ├── projects.ts
│   │   └── profile.ts
│   ├── utils/
│   │   ├── date.ts
│   │   └── slug.ts
│   └── mdx/
│       └── components.tsx
├── scripts/
│   └── validate-content.ts
├── tests/
│   ├── schemas/
│   └── content/
├── public/
│   ├── images/
│   └── documents/
├── package.json
├── tsconfig.json
└── next.config.ts
```

This is a proposed structure. Small adjustments are acceptable if responsibilities remain clear.

## 5. Zod Schema Architecture

### 5.1 Single Source of Truth

Zod schemas define runtime validation and TypeScript types.

```text
Zod Schema
  ├── Runtime Validation
  └── TypeScript Type Inference (z.infer)
                |
                v
        Application Logic
                |
                v
            UI Rendering
```

Do not manually duplicate interfaces that can be inferred from the Zod schema.

### 5.2 Common Schema

`lib/schemas/common.schema.ts` should define reusable schemas for:
- ISO date-only strings
- URLs
- IDs
- Slugs
- Content status
- Difficulty
- SEO metadata
- Tag references

Use a date validator that verifies a real calendar date, not merely a matching regular expression. Check API syntax against the installed Zod version.

### 5.3 Knowledge Schema

Use a discriminated union based on `type`:
- technical-notes
- labs
- troubleshooting
- technical-guides

Each type includes common fields and its own required fields as defined in Content Schema.

### 5.4 Draft and Published Validation

Draft:
- Must have minimum identifying fields: id, title, slug, type and status.
- May omit incomplete type-specific writing fields.
- Any supplied field must still have a valid type and valid format.
- IDs and slugs must remain unique.

Published:
- Must pass complete common and type-specific schema validation.
- Must have non-empty MDX body.
- Must have valid `publishedAt`.
- Must be eligible for public loading.

Do not weaken validation of malformed fields simply because an item is a draft.

## 6. TypeScript Types

Use `z.infer<typeof schema>` to derive types.

Expected types include:
- PersonalProfile
- Experience
- Education
- KnowledgeArticle
- TechnicalNote
- LabArticle
- TroubleshootingArticle
- TechnicalGuide
- Project
- Certification
- Training
- Course
- Achievement

Avoid `any` unless there is a documented reason.

## 7. MDX Processing

### 7.1 Responsibilities

- `gray-matter`: extract frontmatter and body.
- Zod: validate parsed metadata.
- `next-mdx-remote/rsc`: render MDX on the server.
- `remark-gfm`: support GitHub Flavored Markdown.

### 7.2 Processing Flow

```text
MDX source
   |
   v
Read file
   |
   v
Parse frontmatter and body
   |
   v
Validate metadata
   |
   v
Apply publication rules
   |
   v
Render MDX on server
```

### 7.3 MDX Safety

- Only trusted repository content may provide MDX.
- Do not allow arbitrary public MDX uploads.
- Review custom MDX components carefully.
- Do not expose server secrets or privileged operations through MDX components.
- Keep MDX rendering on the server where possible.

## 8. Content Loader

Content Loader is the server-side boundary between files and the application.

Responsibilities:
- Read JSON and MDX
- Parse frontmatter
- Validate metadata
- Apply publication filtering
- Sort and filter content
- Return serializable data to page components

Filesystem-dependent modules must be server-only.

Proposed functions:
- `getProfile()`
- `getExperiences()`
- `getEducation()`
- `getAllKnowledge()`
- `getKnowledgeBySlug(slug)`
- `getKnowledgeByType(type)`
- `getKnowledgeByTag(tag)`
- `getFeaturedKnowledge()`
- `getAllProjects()`
- `getProjectBySlug(slug)`
- `getCertifications()`
- `getTraining()`
- `getCourses()`
- `getAchievements()`

Public functions must return only eligible public content. Missing slugs should return `null` or the framework's not-found flow. Never return absolute filesystem paths.

## 9. Publication and Visibility

### 9.1 Knowledge

- `status: draft` is private to production.
- `status: published` is eligible for public access if valid.
- Drafts must not appear in public lists, search, sitemap or generated public routes.
- Filtering must happen in server-side loaders and route generation, not only in UI.

### 9.2 Projects

Project `status` describes lifecycle (`planning`, `in-progress`, `completed`, `archived`) only. The required `visibility` field uses `draft` / `published` and is the sole publication control. The current Project Zod schema and query service already enforce this distinction. Public pages must use the published-project query functions and must not load drafts directly.

### 9.3 JSON Collections

Profile and certification JSON schemas do not define per-record visibility. The owner-approved policy is that records intentionally entered into these collections are public portfolio data. Do not add private contact details, credentials that should remain private, or confidential information. Optional contact values are rendered only when populated.

### 9.4 Preview

Draft preview may be performed locally or through a controlled Vercel Preview Deployment. A preview URL may be accessible to anyone who has it unless access protection is configured. Never place confidential information in drafts.

## 10. Date Handling

Storage: `YYYY-MM-DD`  
Display: `DD/MM/YYYY`

Create `lib/utils/date.ts` for:
- Format date
- Validate date
- Compare date
- Format date range

Treat date-only strings as calendar dates. Avoid unnecessary conversion to timestamps or timezone-sensitive parsing that could shift the displayed day.

## 11. Tag Registry

`config/tags.ts` is the central tag registry.

Rules:
- Unique Tag IDs
- Valid category: domain / vendor / technology / platform
- Content references IDs, not display labels
- Unknown tag IDs fail validation
- Tags without public content may be hidden from public navigation

## 12. Validation System

Create `scripts/validate-content.ts` and command:

```bash
npm run content:validate
```

Validate:
- JSON and MDX parsing
- Required fields according to publication state
- Data types and enums
- Real calendar dates
- Unique IDs
- Unique slugs within defined collections
- Tag references
- Image paths
- URL formats
- Internal links
- Current experience relationship
- Collection/type-directory consistency

Errors must identify filename, field/path and reason. Distinguish errors from non-blocking warnings.

Build must fail when published content is invalid. Drafts must pass draft validation.

## 13. Search and Filtering

No external search service or database is required for v1.0.

Search fields:
- Title
- Summary
- Tags
- Content type

Filters:
- Content type
- Technology tags
- Difficulty
- Featured

Default sorting:
- Knowledge: newest published date first
- Projects: newest updated first
- Certifications: newest issue date first

Only public/published content participates.

## 14. Testing

Use Vitest.

Schema tests:
- Valid and invalid records
- Missing required fields
- Invalid enum
- Invalid date
- Invalid slug
- Invalid tags

Parser tests:
- Frontmatter parsing
- Body extraction
- Content type handling
- Empty body detection

Loader tests:
- Published content loading
- Draft exclusion
- Slug lookup
- Tag and type filtering
- Missing slug handling

Security/publication tests:
- Draft absent from public loader
- Draft absent from routes
- Draft absent from search and sitemap

## 15. Build Pipeline

Recommended pipeline:

```text
GitHub Push
    |
    v
Install Dependencies
    |
    v
TypeScript Check
    |
    v
Lint
    |
    v
Tests
    |
    v
Content Validation
    |
    v
Next.js Build
    |
    v
Vercel Deployment
```

A failed required check must block production deployment.

## 16. Package Scripts — Proposal

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest",
    "test:run": "vitest run",
    "content:validate": "tsx scripts/validate-content.ts",
    "typecheck": "tsc --noEmit"
  }
}
```

This snippet reflects the current package.json scripts. Keep documentation, local commands, and CI commands synchronized whenever scripts change.

## 17. Implementation Phases

1. Schema Foundation — Zod schemas and inferred types.
2. Content Processing — JSON/MDX parser and date utilities.
3. Validation — validation script and relationship checks.
4. Content Engine — server loaders, publication filters, search and filtering.
5. Testing and Integration — tests, build and preview deployment.

## 18. Out of Scope

- Database
- Admin Dashboard
- Authentication
- External CMS
- Content management API
- Real-time editing
- Cloud file uploads
- Photography Gallery integration

## 19. Acceptance Criteria

- All Zod schemas implemented.
- Types inferred from schemas.
- JSON and MDX load correctly.
- Date storage and display conventions work.
- Draft and published rules are enforced.
- Content validation reports actionable errors.
- Public loaders do not expose drafts.
- Search and filtering work on eligible content.
- Tests, type checks and production build pass.


## 20. Current Repository Implementation Snapshot

The application implements all agreed v1.0 routes: Home, About, Expertise, Knowledge index/detail, Projects index/detail, Certifications, and Contact. Page data is sourced through the existing cached wrappers over query-service.ts. Knowledge and Projects retain their separate publication rules.

The current UI imports cached wrappers from `lib/content/cached-queries.ts`, which wrap `lib/content/query-service.ts`. The repository also contains `lib/content/content-queries.ts`, a separate query/validation module with different responsibilities and tests. Inspect all consumers and tests before modifying either module. Do not add a third query API or assume the two modules are interchangeable.

The current package scripts are documented in README.md and REQUIREMENTS.md. GitHub Actions quality checks are defined in `.github/workflows/quality.yml` and run typecheck, lint, tests, content validation, and build.

Profile and certification JSON are approved public portfolio data when intentionally populated. Keep private and confidential information out; optional contact fields remain hidden when empty.
