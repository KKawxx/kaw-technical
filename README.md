# KAW. Personal Portfolio

A personal portfolio and technical knowledge base focused on network engineering, network security, and infrastructure.

## Project status

**Development in progress.** The Next.js application foundation, server-side content processing, Knowledge pages, Projects pages, validation, and automated quality checks are established. The full Portfolio information architecture and visual system are documented; several public-facing pages are still planned.

### Current routes

| Route | Status |
|---|---|
| \`/\` | Implemented — Home |
| \`/knowledge\` | Implemented — Knowledge index |
| \`/knowledge/[slug]\` | Implemented — Knowledge detail |
| \`/projects\` | Implemented — Projects index |
| \`/projects/[slug]\` | Implemented — Project detail |
| \`/about\` | Planned |
| \`/expertise\` | Planned |
| \`/certifications\` | Planned |
| \`/contact\` | Planned |

The planned routes must be implemented using the existing content and query architecture. Do not scaffold duplicate systems.

## Technology

| Area | Current implementation |
|---|---|
| Runtime | Node.js 26.15.0, npm 11.21.3 |
| Framework | Next.js 16.5.1, App Router |
| UI | React 19.3.1, TypeScript |
| Styling | Tailwind CSS 4.3.3 and project CSS |
| Structured content | JSON |
| Long-form content | MDX |
| Validation | Zod 4 |
| Frontmatter | gray-matter |
| MDX rendering | next-mdx-remote / RSC |
| Markdown | remark-gfm |
| Code highlighting | highlight.js |
| Tests | Vitest 5 |
| Hosting target | Vercel (production deployment is not asserted by this repository documentation) |

Exact dependency resolutions are recorded in package-lock.json. Do not update the framework or dependencies as part of a visual task without a separate compatibility review.

## Getting started

Use the Node.js version in .nvmrc and the npm version in REQUIREMENTS.md.

~~~bash
nvm install 26.15.0
nvm use 26.15.0
npm install -g npm@11.21.3
npm ci
npm run dev
~~~

Open http://localhost:3000.

On Windows with nvm-windows, run the equivalent commands in PowerShell. Do not use a different Node version without updating and validating the runtime requirements consistently.

## Quality commands

Run the complete local quality sequence before considering a code change complete:

~~~bash
npm run typecheck
npm run lint
npm run test:run
npm run content:validate
npm run build
~~~

| Command | Purpose |
|---|---|
| \`npm run dev\` | Start the development server |
| \`npm run typecheck\` | Run TypeScript without emitting files |
| \`npm run lint\` | Run ESLint |
| \`npm run test:run\` | Run Vitest once (non-interactive) |
| \`npm run test\` | Start Vitest in its default interactive mode |
| \`npm run content:validate\` | Validate JSON and MDX content collections |
| \`npm run build\` | Create a production build |
| \`npm run start\` | Run the production server after a successful build |

GitHub Actions runs the same quality gates for pull requests and pushes to main. A successful local command must be based on its actual output; do not infer success from a previous run.

## Repository guide

### Project and design decisions

- Master-Project-Brief.md — goals, scope, architecture, and delivery criteria.
- Information-Architecture.md — navigation, sitemap, and route responsibilities.
- DESIGN_SYSTEM.md — visual source of truth for the Portfolio.
- Design-Direction.md — concise art-direction summary.
- Brand-Color-System.md — palette, token usage, and contrast constraints.
- Typography-Specification.md — typography roles, scale, and font decision process.

### Content and implementation contracts

- Content-Schema-Specification.md — JSON/MDX data contracts.
- Technical-Schema-Implementation.md — validation, loading, rendering, security, and query architecture.
- docs/CONTENT-INTEGRATION.md — current content-to-route integration.
- docs/MDX-GUIDE.md — MDX authoring and security restrictions.

### AI and engineering instructions

- AGENTS.md — repository-level coding guidance and generated Next.js agent rules.
- 00-Master-Instructions.md — project-wide AI instructions.
- 01-Project-Setup.md through 05-Testing-Deployment.md — phase-specific prompts.

All documentation references use the files' actual repository-root locations. Update the source-of-truth specification first, then align dependent prompts.

## Content model

- Structured profile and certification records are stored as JSON under content/profile/ and content/certifications/.
- Knowledge articles are MDX under content/knowledge/.
- Project case studies are MDX under content/projects/.
- Knowledge publication uses the status field: draft or published.
- Project publication uses visibility: draft or published. Project status is a separate lifecycle field and must never be used as a publication flag.
- Profile and certification JSON currently have no per-record visibility field. Do not expose those collections in new public pages until their public-data policy is explicitly approved. Never put private or confidential information in public repository content.

The application UI currently uses cached wrappers in lib/content/cached-queries.ts over lib/content/query-service.ts. lib/content/content-queries.ts is a separate query/validation module with its own consumers and tests. Inspect both before changing query behavior; do not introduce a third query API or assume they are interchangeable.

## Security and privacy

- Only trusted, repository-controlled MDX is rendered.
- Preserve the existing MDX validation and rendering restrictions.
- Keep filesystem access and content-loading internals server-side.
- Never commit credentials, tokens, private IP addresses, customer names, internal network diagrams, or confidential production configurations.
- Do not invent personal details, employment claims, certifications, achievements, project results, or contact URLs.
- Production deployment requires explicit owner approval and a verified Vercel deployment.

## Scope boundary

The Photography Gallery is a separate future project with its own repository, Vercel project, subdomain, brief, and art direction. It is not a Portfolio route or feature. Do not add Gallery routes, components, navigation, content models, assets, or deployment configuration here.
