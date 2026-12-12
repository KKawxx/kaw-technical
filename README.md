# KAW. Personal Portfolio — Documentation Package

เอกสารชุดนี้รวบรวมข้อกำหนดและข้อสรุปสำหรับพัฒนาเว็บไซต์ KAW. Personal Portfolio จากการวางแผนในบทสนทนา

## โครงสร้าง

```text
KAW-Portfolio-Documentation/
├── README.md
├── 01-Project-Overview/
│   └── Master-Project-Brief.md
├── 02-Information-Architecture/
│   └── Information-Architecture.md
├── 03-Design-System/
│   ├── Design-Direction.md
│   ├── Brand-Color-System.md
│   └── Typography-Specification.md
├── 04-Content-Schema/
│   └── Content-Schema-Specification.md
├── 05-Technical-Specification/
│   └── Technical-Schema-Implementation.md
└── 06-AI-Prompts/
    ├── 00-Master-Instructions.md
    ├── 01-Project-Setup.md
    ├── 02-Schema-Foundation.md
    ├── 03-Content-Engine.md
    ├── 04-UI-Implementation.md
    └── 05-Testing-Deployment.md
```

## วิธีใช้

1. ให้ AI อ่าน `00-Master-Instructions.md` และเอกสาร Specification ทั้งหมดก่อนเริ่มงาน
2. สั่งงานทีละ Phase โดยใช้ Prompt ที่ตรงกับงาน
3. ให้ AI ตรวจสอบผลลัพธ์และรายงานไฟล์ที่เปลี่ยนแปลงก่อนอนุมัติ Phase ถัดไป
4. เมื่อเอกสารมีการแก้ไข ให้แก้ไฟล์ Specification ต้นทางก่อน แล้วจึงปรับ Prompt ที่เกี่ยวข้อง

## สถานะการตัดสินใจ

- Information Architecture: ตกลงแล้ว
- Portfolio Design Direction และ Color Palette: ตกลงแล้ว
- Gallery Direction: วางแนวทางไว้สำหรับอนาคต ไม่อยู่ใน v1.0
- Content Schema: จัดทำและตรวจทานแล้ว
- Technical Schema: กำหนดแนวทางแล้ว
- Typography: ยังไม่เลือก Font Family อย่างเป็นทางการ
- Publication Visibility สำหรับ Projects และ JSON Collections: ต้องกำหนดรายละเอียดก่อน Implement ส่วนที่เกี่ยวข้อง
- UI Mockup: มีแนวทาง Home Page แต่ยังไม่ถือเป็น Design Reference ที่ล็อกครบทุกหน้า

เอกสารนี้เป็นข้อกำหนดโครงการ ไม่ใช่ Source Code และไม่ใช่การยืนยันว่าได้สร้างหรือ Deploy เว็บไซต์แล้ว
