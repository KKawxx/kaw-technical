# Content Schema Specification
## Personal Portfolio — Version 1.0

## 1. Purpose and Principles

กำหนดมาตรฐานข้อมูลสำหรับ Personal Portfolio เพื่อให้ข้อมูลสม่ำเสมอ ตรวจสอบได้ และรองรับการขยายระบบ

Principles:
1. Content separated from UI.
2. Content editable through GitHub.
3. Structured data uses JSON.
4. Long-form content uses MDX.
5. Every content item has a unique identifier.
6. Only published content is publicly accessible.
7. Schema should be extensible without unnecessary complexity.

## 2. Content Architecture

```text
content/
├── profile/
│   ├── personal.json
│   ├── experience.json
│   ├── education.json
│   └── career-interests.json
├── knowledge/
│   ├── technical-notes/
│   ├── labs/
│   ├── troubleshooting/
│   └── technical-guides/
├── projects/
│   ├── personal/
│   └── infrastructure/
└── certifications/
    ├── certifications.json
    ├── training.json
    ├── courses.json
    └── achievements.json
```

Content groups:
- Profile: JSON
- Knowledge: MDX
- Projects: MDX
- Certifications: JSON
- Site configuration: TypeScript / JSON

## 3. Global Data Standards

| Property | Standard |
|---|---|
| JSON / TypeScript properties | camelCase |
| File names | kebab-case |
| URL slugs | lowercase kebab-case |
| Tags | lowercase kebab-case |
| IDs | unique and stable |
| Storage dates | `YYYY-MM-DD` |
| Display dates | `DD/MM/YYYY` |
| Boolean | `true` / `false` |
| Empty value | `null` where schema permits |

Date storage and display are intentionally different:
- Store dates as ISO date strings: `2026-12-12`.
- Display dates as `12/12/2026`.
- Validate stored values as real calendar dates.
- Avoid timezone conversion that can shift date-only values.

Common rules:
- IDs must be unique.
- Slugs must be unique within their collection.
- Required fields must exist.
- Optional fields may be omitted.
- Published content must be complete.
- Draft content must not appear on the public site.
- Image paths must resolve to existing files.
- External URLs must be valid.

## 4. Profile Schema

### 4.1 Personal Information

File: `content/profile/personal.json`

| Field | Type | Required |
|---|---|---|
| id | string | Yes |
| name | string | Yes |
| displayName | string | Yes |
| headline | string | Yes |
| introduction | string | Yes |
| location | string | No |
| email | string | No |
| avatar | string | No |
| resume | string | No |
| socialLinks | array | No |
| updatedAt | date | Yes |

Each socialLinks item:
- platform
- url

Example:

```json
{
  "id": "profile-main",
  "name": "Full Name",
  "displayName": "Kaw",
  "headline": "Network Engineer",
  "introduction": "A short professional introduction.",
  "location": "Thailand",
  "email": null,
  "avatar": null,
  "resume": null,
  "socialLinks": [],
  "updatedAt": "2026-12-12"
}
```

Example values are placeholders. Do not publish them as real user data without confirmation.

### 4.2 Professional Experience

File: `content/profile/experience.json`

Fields:
- id: string, required
- company: string, required
- position: string, required
- department: string, optional
- employmentType: string, optional
- location: string, optional
- startDate: date, required
- endDate: date or null, conditional
- current: boolean, required
- summary: string, required
- responsibilities: string[], optional
- technologies: string[], optional
- achievements: string[], optional

Rules:
- Current role: `current: true`, `endDate: null`.
- Previous roles must have an endDate.
- At most one current position in v1.0.
- Sort newest to oldest.

### 4.3 Education

File: `content/profile/education.json`

Fields:
- id
- institution
- degree
- major
- gpax: number or null, optional
- startDate
- endDate
- description: optional
- achievements: optional array

### 4.4 Career Interests

File: `content/profile/career-interests.json`

Fields:
- interests: string[]
- careerGoals: string[]
- currentFocus: string[]

## 5. Knowledge Schema

Knowledge is the core section. Every article has common frontmatter plus type-specific fields.

Content types:
- `technical-notes`
- `labs`
- `troubleshooting`
- `technical-guides`

### 5.1 Common Frontmatter

| Field | Type | Required |
|---|---|---|
| id | string | Yes |
| title | string | Yes |
| slug | string | Yes |
| type | enum | Yes |
| summary | string | Yes |
| tags | string[] | Yes |
| status | draft / published | Yes |
| createdAt | date | Yes |
| updatedAt | date | Yes |
| publishedAt | date / null | Conditional |
| featured | boolean | Yes |
| coverImage | string / null | No |
| difficulty | beginner / intermediate / advanced | Yes |
| seo | object | No |

### 5.2 Technical Notes

Fields:
- concepts: string[], required
- keyPoints: string[], required
- references: object[], optional

### 5.3 Labs & Experiments

Fields:
- objective: string, required
- environment: object, required
- requirements: string[], optional
- topology: string or null, optional
- configuration: string, optional
- verification: string[], required
- results: string[], required
- lessonsLearned: string[], optional

Environment:
- platform
- devices[]
- software[]

### 5.4 Troubleshooting

Fields:
- problem: string, required
- symptoms: string[], required
- investigation: string[], required
- rootCause: string, required
- solution: string[], required
- verification: string[], required
- prevention: string[], optional

### 5.5 Technical Guides

Fields:
- objective: string, required
- prerequisites: string[], required
- procedure: string, required
- expectedResult: string, required
- notes: string[], optional
- references: object[], optional

### 5.6 Example MDX

```mdx
---
id: knowledge-001
title: Understanding VLAN
slug: understanding-vlan
type: technical-notes
summary: Introduction to VLAN concepts and segmentation.
tags:
  - networking
  - vlan
  - cisco
status: draft
createdAt: "2026-12-12"
updatedAt: "2026-12-12"
publishedAt: null
featured: false
coverImage: null
difficulty: beginner
concepts:
  - Broadcast Domain
  - Network Segmentation
keyPoints:
  - VLAN separates Layer 2 broadcast domains.
references: []
---

# Introduction

Write the article here.
```

Dates in YAML frontmatter must be quoted to ensure they parse consistently as strings.

## 6. Projects Schema

Projects are individual MDX files.

Fields:
- id
- title
- slug
- category: `personal` / `infrastructure`
- summary
- objective
- technologies[]
- role
- status: `planning` / `in-progress` / `completed` / `archived` (project lifecycle only)
- visibility: `draft` / `published` (required publication visibility)
- startDate: date or null, optional
- endDate: date or null, optional
- images[]
- featured
- createdAt
- updatedAt
- seo

Recommended body sections:
1. Overview
2. Objectives
3. Architecture / Design
4. Technologies
5. Implementation
6. Challenges & Solutions
7. Results
8. Lessons Learned

Important: Project `status` describes project lifecycle only. The required `visibility` field controls publication and must be either `draft` or `published`. Public project queries must return only records with `visibility: published`. Never infer visibility from lifecycle status. This contract is already implemented in the current Project Zod schema and query service.

Do not expose customer, employer, internal infrastructure, credentials, private IPs, sensitive diagrams or production configurations without authorization.

## 7. Certifications Schema

Four JSON collections.

### 7.1 Certifications

File: `content/certifications/certifications.json`

Fields:
- id
- name
- issuer
- issueDate
- expirationDate: date or null, optional
- credentialId: string or null, optional
- credentialUrl: URL or null, optional
- image: string or null, optional
- status: `active` / `expired` / `no-expiration`

### 7.2 Training

File: `content/certifications/training.json`

Fields:
- id
- name
- provider
- completionDate: date or null, optional
- description: optional
- credentialUrl: URL or null, optional

### 7.3 Courses

File: `content/certifications/courses.json`

Fields:
- id
- name
- provider
- status: `planned` / `in-progress` / `completed`
- startDate: date or null, optional
- completionDate: date or null, optional
- url: URL or null, optional

### 7.4 Achievements

File: `content/certifications/achievements.json`

Fields:
- id
- title
- issuer: optional
- date
- description: optional
- image: string or null, optional
- url: URL or null, optional

## 8. Tags & Categories

File: `config/tags.ts`

Tag categories:
- domain
- vendor
- technology
- platform

Example:

```ts
export const tags = [
  { id: "networking", label: "Networking", category: "domain" },
  { id: "network-security", label: "Network Security", category: "domain" },
  { id: "cisco", label: "Cisco", category: "vendor" },
  { id: "fortinet", label: "Fortinet", category: "vendor" },
  { id: "palo-alto", label: "Palo Alto", category: "vendor" },
  { id: "linux", label: "Linux", category: "technology" },
  { id: "proxmox", label: "Proxmox", category: "technology" }
];
```

Rules:
- Tag IDs must be unique.
- Content stores Tag IDs, not labels.
- Every referenced Tag ID must exist in the registry.
- A tag with no published content may be hidden from public tag navigation.
- Check the registry before adding a new tag.

## 9. SEO Metadata

Primarily used by Knowledge and Projects:

```yaml
seo:
  title: "Understanding VLAN"
  description: "Learn VLAN concepts and network segmentation."
  image: "/images/knowledge/vlan-cover.jpg"
  noIndex: false
```

Draft and preview content must not be indexed.

## 10. Validation Rules

General:
- Unique IDs
- Unique slugs within collection
- Required fields
- Valid date strings (`YYYY-MM-DD`)
- Valid enums
- Existing image paths
- Valid URLs
- Valid Tag IDs

Status and visibility:
- Knowledge draft: `status: draft`, `publishedAt: null`, no public access.
- Knowledge published: `status: published`, valid `publishedAt`, complete metadata and body.
- Project draft: `visibility: draft`, no public access.
- Project published: `visibility: published`, eligible for public access when its metadata and body are valid.
- Project lifecycle `status` is independent of publication visibility.
- Profile and certification JSON have no per-record visibility field. The owner-approved policy is that records intentionally entered into these collections are public portfolio data. Keep private fields and confidential information out; empty optional contact values remain hidden.

Relationships:
- At most one current experience.
- Knowledge type matches its collection.
- Project category matches its directory.
- Tags resolve to registry.
- Internal links resolve to valid slugs.

## 11. Rendering Requirements

- Dynamic routing
- Content type filtering
- Technology tag filtering
- Search
- Featured content
- Related articles / projects where configured
- Draft / published filtering
- SEO metadata
- Responsive images
- MDX rendering

Only published content may be publicly accessible.

## 12. Future Extensions

Possible future additions:
- Knowledge series
- Related articles
- Project case studies
- Homelab documentation
- Content revision history
- Admin Dashboard
- CMS integration
- Database integration

Not required for v1.0.

## 13. Acceptance Criteria

- Profile schema complete
- Experience supports multiple roles
- Education schema complete
- Knowledge common schema complete
- All four Knowledge templates complete
- Project schema complete
- All four certification collections complete
- Tag registry defined
- SEO metadata defined
- Validation rules defined
- JSON and MDX examples available
- Draft / published rules clear
