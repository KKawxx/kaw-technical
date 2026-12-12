# KAW. Content Editing Guide

คู่มือนี้อธิบายการเพิ่มและแก้ไขข้อมูล Portfolio ผ่าน GitHub โดยไม่ต้องแก้หน้า React หรือระบบ query ในงานปกติ ข้อมูลในโฟลเดอร์ \`content/\` ถูกอ่านด้วยระบบเดิมและตรวจด้วย Zod ก่อน build

> **ข้อมูลที่ใส่ในไฟล์ Profile และ Certifications เป็นข้อมูลที่ตั้งใจเผยแพร่สู่สาธารณะ** อย่าใส่เบอร์โทรศัพท์ ที่อยู่ละเอียด ข้อมูลระบุตัวตน เลขประจำตัว credential ที่ไม่ควรเปิดเผย หรือข้อมูลบริษัท/ลูกค้าที่เป็นความลับ

## 1. แก้ไขผ่าน GitHub

1. เปิด repository \`KKawxx/kaw-technical\` แล้วเลือกไฟล์ที่ต้องการแก้ใน \`content/\`
2. กดปุ่มแก้ไขไฟล์ (รูปดินสอ) แล้วแก้เฉพาะข้อมูลที่ต้องการ
3. บันทึกด้วยการสร้าง branch และ Pull Request แทนการ commit ตรงเข้า \`main\`
4. รอ GitHub Actions ตรวจ TypeScript, lint, tests, content validation และ production build
5. ตรวจ Preview และรายละเอียดที่เปลี่ยน ก่อน merge PR

ข้อมูลที่แก้จะปรากฏบนเว็บไซต์หลัง deploy commit ที่ผ่านการตรวจแล้ว หากข้อมูลไม่แสดง ให้ตรวจว่าไฟล์อยู่ในตำแหน่งถูกต้อง สถานะเป็น published ตามกติกา และ JSON/MDX ผ่าน validation

## 2. รูปแบบวันที่

วันที่เก็บใน JSON และ MDX ใช้ \`YYYY-MM-DD\` เช่น \`2026-12-13\` ส่วนหน้าเว็บแสดงเป็น \`DD/MM/YYYY\` เช่น \`13/12/2026\`

ใช้วันที่จริงตามเอกสาร ห้ามใช้วันที่ประมาณการกับประวัติหรือ credential

## 3. Profile

### Personal profile

แก้ที่ \`content/profile/personal.json\`

ฟิลด์หลัก:
- \`name\`: ชื่อที่ใช้ในข้อมูลทางการ
- \`displayName\`: ชื่อแสดงบนหน้า Home
- \`headline\`: ตำแหน่งหรือ professional headline
- \`introduction\`: คำแนะนำตัวสั้น ๆ ที่เป็นข้อเท็จจริง
- \`location\`: เมือง/ประเทศ (ไม่จำเป็นต้องระบุที่อยู่)
- \`email\`: อีเมลที่ยินดีเผยแพร่ หรือ \`null\`
- \`avatar\`: path รูปใน \`public/\` หรือ URL ที่อนุมัติ หรือ \`null\`
- \`resume\`: path ไฟล์ใน \`public/\` หรือ URL ที่อนุมัติ หรือ \`null\`
- \`socialLinks\`: ลิงก์ที่ยืนยันแล้ว
- \`updatedAt\`: วันที่แก้ข้อมูลล่าสุด

ตัวอย่างโครงสร้าง:

\`\`\`json
{
  "id": "kaw-profile",
  "name": "Your Public Name",
  "displayName": "Kaw",
  "headline": "Network Engineer",
  "introduction": "A factual professional introduction.",
  "location": "Bangkok, Thailand",
  "email": null,
  "avatar": null,
  "resume": null,
  "socialLinks": [
    {
      "platform": "GitHub",
      "url": "https://github.com/your-account"
    }
  ],
  "updatedAt": "2026-12-13"
}
\`\`\`

ตัวอย่างนี้เป็น template เท่านั้น ให้แทนด้วยข้อมูลและ URL จริงก่อน commit ค่า \`null\` และ array ว่างจะไม่แสดงช่องทางติดต่อที่ไม่มีข้อมูล

### Experience

แก้ที่ \`content/profile/experience.json\` ซึ่งเป็น JSON array เพิ่ม object หนึ่งรายการต่อหนึ่งตำแหน่งงาน

ฟิลด์: \`id\`, \`company\`, \`position\`, \`department\` (optional), \`employmentType\` (optional), \`location\` (optional), \`startDate\`, \`endDate\`, \`current\`, \`summary\`, \`responsibilities[]\` (optional), \`technologies[]\` (optional), \`achievements[]\` (optional)

กติกา:
- งานปัจจุบันใช้ \`"current": true\` และ \`"endDate": null\`
- งานที่ผ่านมาใช้ \`"current": false\` และต้องใส่ endDate
- มีประสบการณ์ปัจจุบันได้ไม่เกินหนึ่งรายการ
- เขียนหน้าที่และผลงานตามที่ทำจริง แยกสิ่งที่รับผิดชอบออกจากผลลัพธ์ที่วัดได้

### Education

แก้ที่ \`content/profile/education.json\` เป็น JSON array

ฟิลด์: \`id\`, \`institution\`, \`degree\`, \`major\`, \`startDate\`, \`endDate\`, \`gpax\` (number หรือ null), \`description\` (optional), \`achievements[]\` (optional)

เพิ่มรายการใหม่ใน array โดยไม่ลบรายการเก่า หากยังมีข้อมูลไม่ครบ ให้เก็บไว้จนกว่าจะยืนยันรายละเอียดได้ อย่าสร้างข้อมูลคาดเดา

### Career interests

แก้ที่ \`content/profile/career-interests.json\`

มี 3 arrays:
- \`interests\`: สาขาที่สนใจ
- \`careerGoals\`: เป้าหมายอาชีพ
- \`currentFocus\`: เทคโนโลยีที่กำลังเรียนรู้หรือทำงานด้วย

รายการเหล่านี้สื่อถึงความสนใจและทิศทาง ไม่ใช่ระดับความชำนาญหรือใบรับรอง

## 4. Certifications, Training, Courses และ Achievements

ข้อมูลอยู่ใน \`content/certifications/\` ทั้งหมดเป็น JSON arrays:

| File | ใช้เก็บ | ฟิลด์สำคัญ |
|---|---|---|
| \`certifications.json\` | ใบรับรอง | \`id\`, \`name\`, \`issuer\`, \`issueDate\`, \`expirationDate\`, \`credentialId\`, \`credentialUrl\`, \`status\` |
| \`training.json\` | การอบรม | \`id\`, \`name\`, \`provider\`, \`completionDate\`, \`description\`, \`credentialUrl\` |
| \`courses.json\` | คอร์สเรียน | \`id\`, \`name\`, \`provider\`, \`status\`, \`startDate\`, \`completionDate\`, \`url\` |
| \`achievements.json\` | ผลงาน/รางวัล | \`id\`, \`title\`, \`issuer\`, \`date\`, \`description\`, \`image\`, \`url\` |

Enum ที่ต้องใช้ตรงตาม schema:
- Certification status: \`active\`, \`expired\`, \`no-expiration\`
- Course status: \`planned\`, \`in-progress\`, \`completed\`

เก็บ credential ID หรือ URL เฉพาะกรณีที่เจ้าของยินยอมให้เผยแพร่และไม่กระทบความปลอดภัย หากไม่มีค่า optional ให้ละ field หรือใช้ \`null\` ตาม schema

## 5. Knowledge articles (MDX)

สร้างไฟล์ \`.mdx\` ใหม่ใต้ \`content/knowledge/\` ระบบค้นหาไฟล์ใน subfolder แบบ recursive จึงจัดหมวดโฟลเดอร์ได้ตามต้องการ เช่น \`content/knowledge/networking/vlan-basics.mdx\`

ทุกบทความต้องมี frontmatter:
- \`id\`: unique ID
- \`title\`, \`slug\`, \`summary\`
- \`type\`: \`technical-notes\`, \`labs\`, \`troubleshooting\`, \`technical-guides\`
- \`tags[]\`: ใช้ tag ID ใน \`config/tags.ts\`
- \`status\`: \`draft\` หรือ \`published\`
- \`createdAt\`, \`updatedAt\`, \`publishedAt\`
- \`featured\`: true/false
- \`difficulty\`: \`beginner\`, \`intermediate\`, \`advanced\`
- \`coverImage\` (optional), \`seo\` (optional)

กติกาการเผยแพร่:
- ระหว่างเขียนให้ใช้ \`status: draft\` และ \`publishedAt: null\`
- เมื่อพร้อมเผยแพร่ให้เปลี่ยนเป็น \`status: published\` และใส่ \`publishedAt\` ที่ถูกต้อง
- Draft จะไม่ปรากฏในรายการ, หน้ารายละเอียด, search, metadata หรือ sitemap

ฟิลด์เพิ่มเติมตาม type:
- \`technical-notes\`: \`concepts[]\`, \`keyPoints[]\`, \`references[]\` (optional)
- \`labs\`: \`objective\`, \`environment.platform\`, \`environment.devices[]\`, \`environment.software[]\`, \`verification[]\`, \`results[]\`; มี \`requirements[]\`, \`topology\`, \`configuration\`, \`lessonsLearned[]\` ได้
- \`troubleshooting\`: \`problem\`, \`rootCause\`, \`symptoms[]\`, \`investigation[]\`, \`solution[]\`, \`verification[]\`; มี \`prevention[]\` ได้
- \`technical-guides\`: \`objective\`, \`prerequisites[]\`, \`procedure\`, \`expectedResult\`; มี \`notes[]\`, \`references[]\` ได้

ตัวอย่าง draft สำหรับ Technical Notes:

\`\`\`mdx
---
id: vlan-basics
title: Understanding VLAN
slug: understanding-vlan
type: technical-notes
summary: An introduction to VLANs and Layer 2 segmentation.
tags:
  - networking
  - vlan
  - cisco
status: draft
createdAt: "2026-12-13"
updatedAt: "2026-12-13"
publishedAt: null
featured: false
difficulty: beginner
concepts:
  - Broadcast domain
  - Network segmentation
keyPoints:
  - A VLAN creates a separate Layer 2 broadcast domain.
references: []
---

# Overview

Write the explanation, examples, and verified references here.
\`\`\`

### Tags

Tag IDs ต้องมีอยู่ใน \`config/tags.ts\` ก่อนนำไปใช้ ตัวอย่าง ID ที่มีอยู่: \`networking\`, \`network-security\`, \`infrastructure\`, \`cisco\`, \`fortinet\`, \`palo-alto-networks\`, \`sangfor\`, \`watchguard\`, \`firewall\`, \`vlan\`, \`routing\`, \`switching\`, \`linux\`, \`virtualization\`

ถ้าต้องเพิ่ม tag ใหม่ ให้เพิ่มใน registry และตรวจ schema/validation ก่อนใช้ ห้ามใส่ label แทน ID

## 6. Projects (MDX)

สร้างไฟล์ \`.mdx\` ใต้ \`content/projects/\` เช่น \`content/projects/homelab-platform.mdx\`

Frontmatter ที่จำเป็น:
- \`id\`, \`title\`, \`slug\`
- \`category\`: \`personal\` หรือ \`infrastructure\`
- \`summary\`, \`objective\`, \`technologies[]\`, \`role\`
- \`status\`: \`planning\`, \`in-progress\`, \`completed\`, \`archived\`
- \`visibility\`: \`draft\` หรือ \`published\`
- \`images[]\`, \`featured\`
- \`createdAt\`, \`updatedAt\`
- \`seo.title\`, \`seo.description\`, \`seo.noIndex\`; \`seo.image\` optional

**สำคัญ:** \`status\` คือสถานะวงจรงาน ส่วน \`visibility\` คือการเผยแพร่เท่านั้น การตั้ง status เป็น completed ไม่ได้ทำให้เผยแพร่ ต้องใช้ \`visibility: published\` อย่างชัดเจน

ตัวอย่าง draft:

\`\`\`mdx
---
id: homelab-platform
title: Homelab Platform
slug: homelab-platform
category: personal
summary: A personal lab for learning infrastructure concepts.
objective: Evaluate and document a reproducible virtual lab.
technologies:
  - Linux
  - VMware
role: Design and implementation
status: in-progress
visibility: draft
images: []
featured: false
createdAt: "2026-12-13"
updatedAt: "2026-12-13"
seo:
  title: Homelab Platform
  description: Notes about a personal infrastructure lab.
  noIndex: false
---

# Overview

Describe the actual goal, design, steps, validation, and lessons learned.
\`\`\`

ก่อนเผยแพร่ ให้ตรวจว่าเนื้อหาไม่เปิดเผยข้อมูลบริษัท/ลูกค้า private IP, credentials, topology ภายใน หรือ production configuration ที่ไม่ได้รับอนุญาต

## 7. MDX และความปลอดภัย

อ่าน \`docs/MDX-GUIDE.md\` ก่อนเขียนบทความ:
- ใช้ Markdown และ fenced code blocks
- ห้าม JavaScript expressions, JSX, imports, exports และ script tags
- Configuration ที่มีวงเล็บปีกกาให้ใส่ใน fenced code block
- ลิงก์ภายนอกใช้ HTTPS
- ใช้เฉพาะภาพที่ได้รับอนุญาตและ path/URL ที่เชื่อถือได้

## 8. ตรวจสอบก่อนเผยแพร่

รันคำสั่งเหล่านี้ในเครื่องหรือให้ Pull Request รันผ่าน GitHub Actions:

\`\`\`powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run test:run
npm.cmd run content:validate
npm.cmd run build
\`\`\`

การแก้ข้อมูลทั่วไปไม่ควรต้องแก้ TypeScript หรือ schema ถ้า validation แจ้ง error ให้อ่านชื่อไฟล์, field และเหตุผล แล้วแก้ข้อมูลให้ตรง contract อย่าปิด validation เพื่อให้ build ผ่าน

## 9. สิ่งที่ต้องไม่ใส่ใน repository

- Passwords, API keys, tokens หรือ credential secrets
- Private IP addresses, internal network diagrams, customer/employer topology
- ข้อมูลผู้ใช้หรือข้อมูลลูกค้าที่ไม่ได้รับอนุญาต
- ผลงาน ใบรับรอง และประสบการณ์ที่ยังยืนยันไม่ได้
- Email, social links หรือ resume URL ที่ไม่ต้องการเผยแพร่

เนื้อหาใน Portfolio นี้เป็น public website เมื่อ deploy แล้ว การใส่ข้อมูลลงใน \`content/\` จึงถือว่าอนุญาตให้แสดงต่อสาธารณะ
