# Master Project Brief
## KAW. Personal Portfolio — Version 1.0

**Project:** KAW. Personal Portfolio  
**Type:** Personal Portfolio + Technical Knowledge Base  
**Primary domain:** Network Engineering / Network Security / Infrastructure  
**Status:** In development

## 1. Overview
เว็บไซต์ส่วนตัวเพื่อแสดงประวัติการทำงาน ความเชี่ยวชาญ ผลงาน และความรู้ทางเทคนิค โดยมีเป้าหมายหลักสองด้าน:
1. **Professional Portfolio** — นำเสนอ Professional Identity, ประสบการณ์ ความสามารถและผลงาน
2. **Technical Knowledge Base** — คลัง Technical Notes, Labs, Troubleshooting และ Technical Guides

ระบบต้องรองรับการเพิ่มเนื้อหาโดยไม่ต้องเปลี่ยนโครงสร้างหลักทุกครั้ง

## 2. Goals
- แสดง Professional Profile และ Career Background
- นำเสนอ Networking, Network Security และ Infrastructure
- สร้าง Knowledge Base เป็น Core Section
- บันทึก Labs และ Technical Experiments
- นำเสนอ Personal/Infrastructure Projects
- แสดง Certifications, Training, Courses และ Achievements
- สร้าง Personal Brand ที่มีเอกลักษณ์และน่าเชื่อถือ

## 3. Scope
**Included:** Home, About, Expertise, Knowledge, Projects, Certifications, Contact, JSON/MDX workflow, validation, search, filtering, SEO, GitHub and Vercel deployment.

**Out of scope:** Photography Gallery, database, admin dashboard, authentication, external CMS, content API, real-time editing, cloud upload and automated content generation.

## 4. Future Photography Gallery
Gallery เป็นเว็บไซต์แยกในอนาคต มี repository/deployment/subdomain และ Visual Identity/Palette ของตัวเอง อาจใช้ KAW. brand elements ร่วมกันบางส่วน แต่ไม่อยู่ใน v1.0 และไม่ถูกกำหนดโดย Portfolio Design System

## 5. Technology stack
| Area | Decision |
|---|---|
| Framework | Next.js |
| Architecture | App Router |
| Language | TypeScript |
| Styling | Existing Tailwind CSS setup |
| Structured content | JSON |
| Long-form content | MDX |
| Validation | Zod |
| Frontmatter | gray-matter |
| MDX renderer | Existing approved RSC implementation |
| Markdown extensions | remark-gfm |
| Testing | Vitest |
| Version control | GitHub |
| Hosting | Vercel |
| Database | None in v1.0 |

เลือก package versions ที่ stable และ compatible ณ เวลาพัฒนา

## 6. Design direction
Art Direction ที่อนุมัติคือ **Neo-Brutalism × Retro Anime × Swiss Technical Editorial**: original technical journal ที่ใช้ expressive typography, disciplined asymmetric editorial grids, selective hard rules, restrained retro graphic texture และ calm reading areas. `DESIGN_SYSTEM.md` เป็น Visual Source of Truth. ห้ามย้อนกลับไปใช้ generic Dark Tech Editorial หรือ charcoal/terracotta เดิม การออกแบบต้องไม่เปลี่ยน architecture

## 7. Content management
เนื้อหายังคงอยู่ใน JSON และ MDX ใน repository: Create/Edit → JSON/MDX → Commit/Push → Validation/Build → Deployment. การเพิ่มเนื้อหาปกติไม่ควรต้องแก้ UI หรือ source code

## 8. Development principles
1. Define before implementation.
2. Separate content from UI.
3. JSON สำหรับ structured data และ MDX สำหรับ long-form content.
4. Zod เป็น runtime validation source of truth.
5. Public output excludes drafts ตาม visibility rules เดิม.
6. Server-side content processing remains server-side.
7. Preserve Next.js, MDX, schema, routing and query architecture.
8. Tests/build must pass before deployment.
9. Never invent personal facts or expose confidential information.
10. Implement in reviewable phases.

## 9. Constraints and completion
Font files ต้องตรวจ Thai/Latin glyph coverage และ performance. Publication visibility ยึด schema และ content implementation ปัจจุบัน ห้ามกำหนดใหม่ใน visual task.

v1.0 เสร็จเมื่อ navigation/routes ทำงาน, Design System ใช้สม่ำเสมอและ responsive, Profile/Knowledge/Projects/Certifications แสดงผลถูกต้อง, MDX/security/search/filter/SEO ทำงาน, drafts ไม่ public, dates แสดง DD/MM/YYYY, validation/typecheck/tests ผ่าน และ production deployment ผ่านการตรวจสอบ
