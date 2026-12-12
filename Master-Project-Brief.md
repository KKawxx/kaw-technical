# Master Project Brief
## KAW. Personal Portfolio — Version 1.0

**Project:** KAW. Personal Portfolio  
**Project type:** Professional portfolio + technical knowledge base  
**Primary domain:** Network Engineering / Network Security / Infrastructure  
**Status:** All v1.0 routes and content-driven page compositions are implemented. Automated quality checks and owner review of the Vercel Preview remain part of release readiness.

## 1. Project overview

พัฒนาเว็บไซต์ส่วนตัวเพื่อแสดง Professional Identity, ประวัติการศึกษาและการทำงาน, ความเชี่ยวชาญ, ผลงาน และความรู้ทางเทคนิค โดยมีเป้าหมายหลักสองด้าน:

1. **Professional Portfolio** — นำเสนอประวัติและความสามารถอย่างน่าเชื่อถือ ใช้ประกอบการสมัครงานและสร้างตัวตนทางวิชาชีพ
2. **Technical Knowledge Base** — คลังความรู้สำหรับ Technical Notes, Labs, Troubleshooting และ Technical Guides ที่สามารถเพิ่มเนื้อหาได้โดยไม่ต้องแก้ UI หรือโครงสร้างระบบทุกครั้ง

เว็บไซต์ต้องดูเป็นมืออาชีพ อ่านง่าย ตรวจสอบข้อเท็จจริงได้ และยังมีเอกลักษณ์ทางภาพที่ชัดเจน

## 2. Goals

- แสดง Professional Profile, Education และ Professional Experience
- นำเสนอความสนใจและความสามารถด้าน Networking, Network Security และ Infrastructure ตามหลักฐานจริง
- สร้าง Knowledge Base เป็นส่วนสำคัญของเว็บไซต์
- บันทึก Labs, Experiments และ Troubleshooting ที่สามารถเปิดเผยได้
- นำเสนอ Personal Projects และ Infrastructure Projects โดยแยกสถานะโครงการออกจากสถานะการเผยแพร่
- แสดง Certifications, Training, Courses และ Achievements ที่ยืนยันได้
- สร้าง Personal Brand ที่แตกต่างโดยไม่ลดทอนความน่าเชื่อถือ
- รองรับการเพิ่มและปรับปรุงเนื้อหาในอนาคตผ่าน GitHub

## 3. Scope

### Included in v1.0

- Home
- About
- Expertise
- Knowledge index and detail
- Projects index and detail
- Certifications, Training, Courses and Achievements
- Contact
- JSON / MDX content workflow
- Zod validation and content validation CLI
- Search/filter capabilities where defined by the current content APIs
- Responsive UI and accessibility basics
- SEO metadata and production build
- GitHub source control, quality checks and Vercel deployment

### Out of scope for v1.0

- Photography Gallery implementation or integration
- Database
- Admin dashboard
- Authentication / user accounts
- External CMS
- Content-management API
- Real-time editing
- Cloud file upload
- Automated generation or publication of personal content

## 4. Separate Photography Gallery project

The Photography Gallery is **not a Portfolio page, route, or feature**. It will be a separate project with:

- A separate GitHub repository
- A separate Vercel project
- A separate subdomain
- An independent project brief and art direction
- Optional shared KAW. brand cues, without sharing the Portfolio's layout or visual constraints

Example domain arrangement:

~~~text
yourdomain.com          -> Personal Portfolio
gallery.yourdomain.com  -> Photography Gallery
~~~

Do not add Gallery routes, navigation, components, content models, assets, or deployment configuration to this repository.

## 5. Architecture and technology

| Area | Decision / current implementation |
|---|---|
| Framework | Next.js 16.5.1 |
| Architecture | App Router |
| Language | TypeScript |
| UI | React 19.3.1 |
| Styling | Tailwind CSS 4.3.3 + CSS |
| Structured content | JSON |
| Long-form content | MDX |
| Validation | Zod 4 |
| Frontmatter parser | gray-matter |
| MDX renderer | next-mdx-remote / RSC |
| Markdown extensions | remark-gfm |
| Code highlighting | highlight.js |
| Testing | Vitest 5 |
| Version control | GitHub |
| Runtime | Node.js 26.15.0, npm 11.21.3 |
| Hosting target | Vercel |

The package manifest and lockfile are authoritative for installed dependencies. Verify compatibility before changing package versions.

## 6. Content management

Content remains in the repository:

~~~text
content/
├── profile/                 # JSON profile collections
├── certifications/          # JSON credential and learning collections
├── knowledge/               # MDX knowledge articles
└── projects/                # MDX project case studies
~~~

Content workflow:

~~~text
Create or edit JSON / MDX
          |
          v
Validate schema and content
          |
          v
Commit and push to GitHub
          |
          v
Quality checks and production build
          |
          v
Vercel Preview
          |
          v
Owner review and approval
          |
          v
Production deployment
~~~

Ordinary content updates should not require UI changes unless the content contract itself must evolve.

## 7. Publication and data policy

- Knowledge uses its existing status field: draft or published. Drafts must remain absent from public lists, detail routes, search, sitemap, and metadata.
- Projects use the required visibility field: draft or published. The separate status field describes project lifecycle only (planning, in-progress, completed, archived).
- Profile and certification JSON collections are public portfolio data: only records intentionally entered in these files are displayed. Keep private details out. Optional contact fields are shown only when explicitly populated; empty values are not replaced with invented placeholders.
- Never publish confidential employer/customer information, private infrastructure details, credentials, private IP addresses, or unapproved diagrams.

## 8. Development principles

1. Define before implementation.
2. Keep content separate from presentation.
3. Use JSON for structured records and MDX for long-form material.
4. Treat Zod as the runtime schema source of truth.
5. Keep filesystem access and content loading on the server.
6. Enforce publication rules in query and route-data layers, not only in UI.
7. Preserve MDX security constraints.
8. Run typecheck, lint, tests, content validation, and production build before delivery.
9. Implement in focused, reviewable changes.
10. Do not claim checks or deployment succeeded without actual results.
11. Do not invent personal facts, qualifications, project outcomes, or URLs.
12. Do not introduce architecture changes as a side effect of visual work.

## 9. Current implementation snapshot

Implemented v1.0 routes:

- / — Home
- /about — Profile, education, experience, career direction
- /expertise — Technical interests and current focus
- /knowledge — Published Knowledge index, text search and filters
- /knowledge/[slug] — Published Knowledge detail
- /projects — Published Projects index, text search and category filter
- /projects/[slug] — Published Project detail
- /certifications — Certifications, Training, Courses and Achievements
- /contact — Configured email, social and résumé links

The page routes consume the existing cached wrappers over query-service.ts. No parallel content API or Gallery route was introduced.

The application has Zod schemas, JSON/MDX loaders, validation utilities, query services, cached query wrappers, MDX rendering/security controls, Vitest tests, and a content validation CLI. The UI currently imports cached wrappers around query-service.ts. content-queries.ts is a separate module with a different set of consumers/tests; do not merge these modules without a dedicated architecture review.

## 10. Decisions and prerequisites

| Decision | Current state |
|---|---|
| Information Architecture | Approved in Information-Architecture.md |
| Portfolio art direction | Approved; detailed in DESIGN_SYSTEM.md |
| Portfolio palette | Approved; contrast constraints documented |
| Typography roles and scale | Defined; exact font family remains pending visual verification |
| Project publication visibility | Resolved and implemented through visibility |
| Knowledge publication visibility | Resolved and implemented through status |
| Profile/certification public-data policy | Resolved: explicitly populated records are public; private data must not be committed |
| Domain / canonical production URL | Pending |
| Full page-specific visual references | Not required to start foundational UI work; page composition still needs review |
| Production deployment | Requires explicit owner approval |

## 11. Definition of done — v1.0

- All agreed public routes exist and render only the factual content present in the repository; empty collections display intentional empty states.
- Design System is consistently applied without making every page a card dashboard.
- Profile, education, and experience data render according to approved visibility rules.
- Knowledge supports all four content types and enforces draft exclusion.
- Projects support index/detail routes and enforce visibility independently of lifecycle status.
- Certification-related collections render only approved public records.
- Search/filter behavior matches the documented scope.
- Dates display as DD/MM/YYYY without timezone shifts.
- Responsive layouts work on desktop, tablet, and mobile.
- Semantic HTML, keyboard interaction, focus visibility, reduced motion, and color contrast are reviewed.
- SEO metadata, robots, sitemap, and canonical URLs are correct.
- Typecheck, lint, tests, content validation, and production build pass.
- Vercel Preview deployment has been reviewed at desktop, tablet and mobile sizes before release.
- Production deployment is verified and explicitly approved.
