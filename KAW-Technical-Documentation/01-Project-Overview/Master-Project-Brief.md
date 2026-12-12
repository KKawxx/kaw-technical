# Master Project Brief
## KAW. Personal Portfolio — Version 1.0

**Project:** KAW. Personal Portfolio  
**Project Type:** Personal Portfolio + Technical Knowledge Base  
**Primary Domain:** Network Engineering / Network Security / Infrastructure  
**Status:** Pre-Development

## 1. Project Overview

พัฒนาเว็บไซต์ส่วนตัวเพื่อแสดงประวัติการทำงาน ความเชี่ยวชาญ ผลงาน และความรู้ทางเทคนิค มีเป้าหมายหลักสองด้าน:

1. **Professional Portfolio** — นำเสนอ Professional Identity, ประสบการณ์ ความสามารถ และผลงานเพื่อใช้สมัครงานและสร้างตัวตนทางวิชาชีพ
2. **Technical Knowledge Base** — คลังความรู้ส่วนตัวสำหรับ Technical Notes, Labs, Troubleshooting และ Technical Guides

เว็บไซต์ต้องเพิ่มเนื้อหาในอนาคตได้โดยไม่ต้องแก้โครงสร้างระบบหลักทุกครั้ง

## 2. Goals

- แสดง Professional Profile และ Career Background
- นำเสนอความเชี่ยวชาญด้าน Networking, Network Security และ Infrastructure
- สร้าง Technical Knowledge Base ซึ่งเป็น Core Section
- บันทึก Lab และ Technical Experiments
- นำเสนอ Personal Projects และ Infrastructure Projects
- แสดง Certifications, Training, Courses และ Achievements
- สร้าง Personal Brand ที่เป็นมืออาชีพและมีเอกลักษณ์
- รองรับการขยายระบบในอนาคต

## 3. Scope

### Included in v1.0

- Home
- About
- Expertise
- Knowledge
- Projects
- Certifications
- Contact
- JSON / MDX content workflow
- Validation, search, filtering และ SEO
- GitHub source control
- Vercel deployment

### Out of Scope for v1.0

- Photography Gallery implementation
- Database
- Admin Dashboard
- Authentication / User Accounts
- External CMS
- API สำหรับจัดการ Content
- Real-time editing
- Cloud file upload
- Automated content generation

## 4. Photography Gallery — Future Separate Project

Photography Gallery จะเป็นเว็บไซต์แยกในอนาคต โดยมี:

- Separate GitHub Repository
- Separate Vercel Project
- Separate Subdomain
- Shared Personal Brand: `KAW.`
- Shared brand elements บางส่วนได้ แต่มี Visual Identity และ Color Palette แยก

ตัวอย่างโครงสร้าง Domain:

```text
yourdomain.com          -> Personal Portfolio
gallery.yourdomain.com  -> Photography Gallery
```

Gallery ไม่อยู่ในขอบเขตการพัฒนา v1.0

## 5. Technology Stack

| Area | Decision |
|---|---|
| Framework | Next.js |
| Architecture | App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Structured Content | JSON |
| Long-form Content | MDX |
| Validation | Zod |
| Frontmatter Parser | gray-matter |
| MDX Renderer | next-mdx-remote / RSC |
| Markdown Extensions | remark-gfm |
| Testing | Vitest |
| Version Control | GitHub |
| Hosting | Vercel |
| Database | None in v1.0 |

Exact package versions ต้องตรวจ compatibility และเลือกเวอร์ชัน stable ที่เหมาะสม ณ เวลาพัฒนา ไม่ควรยึดเลขเวอร์ชันจากตัวอย่างโดยไม่ตรวจสอบ

## 6. Content Management

เนื้อหาจัดเก็บเป็น JSON และ MDX ใน Repository

```text
Create / Edit Content
        |
        v
 JSON / MDX files
        |
        v
 Commit & Push to GitHub
        |
        v
 Validation & Build
        |
        v
 Vercel Deployment
        |
        v
 Public Website Updated
```

การเพิ่มหรือแก้ไขเนื้อหาทั่วไปไม่ควรต้องแก้ UI หรือ Source Code

## 7. Development Principles

1. Define before implementation.
2. Content must be separated from UI.
3. Use JSON for structured data and MDX for long-form content.
4. Zod is the runtime validation source of truth.
5. Public production output must exclude drafts.
6. Keep server-side content processing on the server.
7. Build and tests must pass before deployment.
8. Do not invent personal facts, credentials, work achievements, or project details.
9. Do not expose confidential employer or customer information.
10. Implement in small, reviewable phases.

## 8. Important Pending Decisions

- Official font family and typography scale
- Publication visibility rules for Projects and JSON collections
- Exact stable package versions at implementation time
- GitHub repository name
- Domain name
- Complete UI references for all pages

## 9. Definition of Done — v1.0

- Navigation includes all agreed sections.
- Design System is consistently implemented.
- Profile and experience data render correctly.
- Knowledge supports all four content types.
- MDX rendering works.
- Projects support detail routes.
- Certifications collections render.
- Search and filtering work.
- Draft content is not exposed in production.
- Dates display as `DD/MM/YYYY`.
- Responsive layouts work on desktop, tablet and mobile.
- SEO metadata works.
- Validation, type checks and tests pass.
- Production deployment succeeds on Vercel.
- Content can be updated through GitHub.
