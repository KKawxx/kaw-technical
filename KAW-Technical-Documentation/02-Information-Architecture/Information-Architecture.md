# Information Architecture
## KAW. Personal Portfolio — Version 1.0

## 1. Main Navigation

1. Home
2. About
3. Expertise
4. Knowledge
5. Projects
6. Certifications
7. Contact

## 2. Sitemap and Page Structure

### 2.1 Home

Purpose: แนะนำ Professional Identity และสรุปเนื้อหาสำคัญ

Sections:
- Name / Brand
- Current Position
- Introduction
- Current Focus
- Featured Knowledge
- Featured Projects

Hero direction: Typography-driven

### 2.2 About

Sections:
- About Me
- Education
- Professional Experience
- Career Interests

### 2.3 Expertise

Expertise categories:
- Networking
- Network Security
- System & Virtualization
- Infrastructure

### 2.4 Knowledge — Core Section

Knowledge is the central content area.

Content types:
- **Technical Notes:** concepts, principles and technical explanations
- **Labs & Experiments:** hands-on experiments and lab records
- **Troubleshooting:** problem investigation and resolution
- **Technical Guides:** step-by-step instructions

Knowledge organization is based on content type, not vendor or technology. Technology/vendor tags provide cross-cutting classification.

Example tags:
- Networking
- Cisco
- Fortinet
- Palo Alto
- WatchGuard
- Linux
- Windows Server
- VMware
- Proxmox
- Sangfor HCI

Each article has one primary content type and may have multiple tags.

### 2.5 Projects

Categories:
- Personal Projects
- Infrastructure Projects

Potential future content:
- Homelab
- Case Studies

### 2.6 Certifications

Subsections:
- Certifications
- Training
- Courses
- Achievements

### 2.7 Contact

Contact methods:
- Email
- LinkedIn
- GitHub
- Resume

Actual addresses and URLs must be supplied by the site owner. Do not invent them.

## 3. Content Relationships

- Knowledge articles can be filtered by content type and tags.
- Projects can be grouped by category.
- Featured Knowledge and Featured Projects can appear on Home.
- Related articles/projects are future-capable; implementation must only link to valid content identifiers or slugs.
- Tags are centrally managed through a registry.

## 4. Routing Proposal

```text
/
 /about
 /expertise
 /knowledge
 /knowledge/[slug]
 /projects
 /projects/[slug]
 /certifications
 /contact
```

Routes may be adjusted only if necessary for framework conventions, without changing the agreed information architecture.

## 5. Navigation Principles

- Keep primary navigation concise.
- Make the active section clear.
- Maintain consistent navigation across pages.
- Keep Knowledge easy to discover because it is a core section.
- Gallery is not part of the v1.0 main navigation; a future cross-link may be added when the separate Gallery site exists.
