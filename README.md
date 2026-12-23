# KAW. Personal Portfolio

A personal portfolio and technical knowledge base focused on network engineering, network security, and infrastructure.

## Project status

**Portfolio v1.0 implementation is complete.** All agreed public routes, content-driven page rendering, search and filtering, responsive navigation, metadata, sitemap/robots support, validation, and content editing documentation are in place.

**Production website:** https://kaw-technical.vercel.app/ (Vercel). Production changes are deployed through the normal Vercel Git integration after an authorized merge to `main`; verify the deployment is `READY` before treating a change as live.

### Routes

| Route | Status |
|---|---|
| `/` | Implemented — Home |
| `/about` | Implemented — About |
| `/expertise` | Implemented — Expertise |
| `/knowledge` | Implemented — Knowledge index and search |
| `/knowledge/[slug]` | Implemented — Knowledge detail |
| `/projects` | Implemented — Projects index and search |
| `/projects/[slug]` | Implemented — Project detail |
| `/certifications` | Implemented — Certifications, training, courses, achievements |
| `/contact` | Implemented — Configured contact methods |

The Photography Gallery is a separate project and is not part of this repository.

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
| Hosting target | Vercel |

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

On Windows with nvm-windows, run the equivalent commands in PowerShell.

## Quality commands

~~~bash
npm run typecheck
npm run lint
npm run test:run
npm run content:validate
npm run build
~~~

Run the full sequence before considering a change complete. GitHub Actions runs the same quality gates for pull requests and pushes to main.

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
- docs/CONTENT-EDITING-GUIDE.md — practical guide to adding and editing portfolio data.
- docs/MDX-GUIDE.md — MDX authoring and security restrictions.

### AI and engineering instructions
- AGENTS.md — repository-level coding guidance and generated Next.js agent rules.
- docs/KAW-WEBSITE-AGENT.md — dedicated role, editorial judgement, privacy boundaries, proactive review, and PR workflow for the KAW Website Agent.
- docs/KAW-WEBSITE-AGENT-STARTER.md — reusable prompt for starting a ChatGPT session with the website agent.
- 00-Master-Instructions.md — project-wide AI instructions.
- 01-Project-Setup.md through 05-Testing-Deployment.md — phase-specific prompts and historical implementation guidance.

## Content model and public data policy

All records intentionally placed in the following files are portfolio-public and may be rendered on the corresponding public pages:
- content/profile/personal.json
- content/profile/experience.json
- content/profile/education.json
- content/profile/career-interests.json
- content/certifications/*.json

Only place information in these files when it is intended for public viewing. Omit private contact details, personal identifiers, confidential employment information, and any credential data that should not be public. Optional fields such as email, resume, avatar, and socialLinks are shown only when explicitly populated.

Knowledge and Projects use MDX:
- Knowledge publication uses status: draft or published.
- Project publication uses visibility: draft or published.
- Project status is a separate lifecycle field and must never be used as a publication flag.
- Draft content remains absent from public lists, detail routes, search, metadata, and sitemap.

See docs/CONTENT-EDITING-GUIDE.md for exact examples and editing steps.

The application uses cached wrappers in lib/content/cached-queries.ts over lib/content/query-service.ts. lib/content/content-queries.ts is a separate module with its own consumers and tests. Inspect both before changing query behavior; do not introduce a third query API or assume they are interchangeable.

## SEO and deployment

Set NEXT_PUBLIC_SITE_URL to the real canonical production origin (for example, the actual HTTPS domain you own) when configuring production. The sitemap stays empty until this value is set, so the repository does not publish an invented domain. Vercel Preview deployments are disallowed by robots.txt; production is crawlable.

Routine factual content updates may be merged without separate per-PR approval when they are supported by owner-provided/verified facts, low-risk, within scope, privacy-safe, and all required checks pass. Ask first before publishing new personal/contact details, unverified credentials or achievements, unsupported ownership/impact claims, material design-direction changes, or deleting meaningful content. Verify each production deployment is `READY`. Do not commit secrets or environment values.

## Security

- Only trusted, repository-controlled MDX is rendered.
- Preserve existing MDX validation and rendering restrictions.
- Keep filesystem access and content-loading internals server-side.
- Never commit credentials, tokens, private IP addresses, customer names, internal network diagrams, or confidential production configurations.
