# KAW. Design System
## Professional Editorial × Neo-Brutalist Identity
**Version:** 1.1 · **Status:** Approved direction · **Scope:** Portfolio v1

This is the single source of truth for KAW. visual decisions. Supporting design documents must agree with this file.

## 1. Design thesis
KAW. is a professional portfolio and technical knowledge base for networking, security and infrastructure. It must communicate competence, clarity and trust before expressing visual experimentation. Its identity comes from a disciplined editorial system with a distinctive Neo-Brutalist edge and restrained retro-Japanese graphic references.

The intended balance is:
- **Professional Editorial (foundation):** clear hierarchy, readable content, deliberate spacing, consistent navigation and credible presentation.
- **Neo-Brutalist Identity (signature):** confident typography, visible structural rules, sharp geometry, selective hard shadows and purposeful contrast.
- **Retro Anime / Japanese Technical Print (atmosphere):** subtle frame language, limited-color graphic treatments, grain or halftone used sparingly—not anime decoration on every page.
- **Swiss Technical Editorial (discipline):** grid, alignment, numbering, captions, metadata and intentional asymmetry.

The site should feel like a carefully art-directed technical publication that happens to be a personal portfolio—not a generic developer template, SaaS dashboard, cybersecurity landing page or experimental art project.

## 2. Priority order
When design goals compete, follow this order:
1. Professional credibility and factual accuracy.
2. Readability, accessibility and usability.
3. Clear information hierarchy and navigation.
4. Distinctive KAW. visual identity.
5. Decorative experimentation.

Never sacrifice the first three to intensify the last two.

## 3. Brand character
Engineered · credible · independent · editorial · precise · quietly distinctive.

Use expressive moments as punctuation, not as a constant visual volume. Give technical content calm, predictable reading environments. Let layout, typography, contrast and composition create identity before adding textures or effects.

## 4. Color system
Use semantic CSS variables. These values supersede the previous charcoal/terracotta palette.

| Token | Hex | Role |
|---|---|---|
| Carbon Black | `#111315` | Primary page background |
| Deep Graphite | `#20252B` | Secondary dark surfaces |
| Warm Paper | `#D8D3C8` | Selective editorial panels |
| Primary Text | `#E5E0D6` | Main text on dark surfaces |
| Secondary Text | `#A6A49E` | Supporting text |
| Muted Text | `#777B80` | Low-priority metadata; verify contrast |
| Border Black | `#050607` | Strong borders on light surfaces |
| Light Border | `#B8B1A5` | Dividers on Warm Paper |
| Signal Red | `#A83238` | Primary accent, CTA and active state |
| Industrial Blue | `#41677E` | Technical/infrastructure accent |
| Muted Mustard | `#B18A3B` | Rare secondary signal |
| Dusty Magenta | `#96566B` | Rare retro detail |

```css
:root {
  color-scheme: dark;
  --color-bg: #111315;
  --color-surface: #20252B;
  --color-paper: #D8D3C8;
  --color-text: #E5E0D6;
  --color-text-secondary: #A6A49E;
  --color-text-muted: #777B80;
  --color-border: #050607;
  --color-border-light: #B8B1A5;
  --color-accent: #A83238;
  --color-technical: #41677E;
  --color-signal-secondary: #B18A3B;
  --color-retro-detail: #96566B;
}
```

Carbon Black and Deep Graphite dominate. Warm Paper is a deliberate contrast panel, not a site-wide light mode. Signal Red is the primary accent; Industrial Blue identifies technical context. Mustard and Dusty Magenta are rare. Most pages should use a restrained subset rather than displaying every accent at once. Avoid neon, glow, gradients, glassmorphism and large saturated blocks. Meet WCAG AA contrast.

## 5. Typography
Use three roles:
- **Display:** expressive sans-serif for identity, hero and page titles. Strong but controlled; avoid oversized type that pushes useful content below the fold.
- **Reading:** highly legible sans-serif for paragraphs, descriptions and articles.
- **Technical:** monospace for metadata, indices, dates, labels, tags and code.

IBM Plex Sans + IBM Plex Mono are preferred candidates, not locked assets. Verify Thai and Latin glyph coverage, weights, punctuation, loading cost and Next.js font optimization. If Thai coverage is inadequate, choose a Thai-capable alternative while preserving the roles. Do not silently add font dependencies. Long-form reading remains comfortable; uppercase and small labels are used sparingly.

## 6. Layout and composition
Use a consistent grid and alignment system. Prefer clear page structure, readable content widths and deliberate spacing. Asymmetry is welcome when it improves hierarchy; it is not a requirement for every section.

Use a mix of:
- open editorial sections without card containers;
- restrained split layouts and image/text pairings;
- occasional full-width typographic moments;
- compact metadata rails and technical annotations;
- occasional Bento clusters when content relationships justify them.

**Bento is optional, not the default.** Do not put every section in a card. Avoid repetitive equal-card grids, arbitrary offsets and asymmetry that makes scanning harder. Build hierarchy through scale, spacing, alignment, rules and contrast before decoration.

## 7. Shape, borders and depth
Prefer sharp or minimally softened corners. Use confident 1–2px rules for selected structural boundaries, not every element. Use Border Black on Warm Paper and restrained light rules on dark surfaces. Hard offset shadows may emphasize one or two focal elements; do not apply identical shadows to all cards. Controls need clear hover, focus, active and disabled states.

## 8. Graphic language
Use restrained frame-like panels, fine grain, halftone, cropped geometry, limited-color image treatments, editorial stamps and technical annotations. These are supporting devices, not mandatory decoration. Do not use anime motifs, scanlines, texture or graphic overlays merely to make a page look retro. Never obscure text or reduce contrast. Do not copy copyrighted anime characters, logos, screenshots or artwork; use original abstract graphics, licensed assets or user-owned photography.

## 9. Page direction
- **Home:** professional editorial cover. Establish identity and role quickly, with one memorable typographic or compositional focal point. Follow with clear profile, expertise and selected work. Avoid a dashboard-like collection of widgets.
- **About / Expertise:** credible and direct. Use concise sections, clear labels and evidence-backed skills. Do not over-style factual information.
- **Knowledge index:** technical archive optimized for scanning. Prioritize title, summary, category, tags and date. Use editorial emphasis selectively; filters remain obvious and usable.
- **Knowledge detail:** reading-first article with calm measure, strong hierarchy, legible code, tables and callouts. Decoration must not compete with learning.
- **Projects index:** engineering case files. Make scope, role, stack, status and outcomes scannable without inventing information.
- **Project detail:** technical clarity. Use problem/approach/implementation/result only when source content supports it.
- **Certifications / Courses:** structured and easy to verify; avoid decorative card overload.
- **Navigation / Footer:** restrained, consistent and predictable. Use typography, rules and active markers over oversized decoration.

## 10. Gallery is a deliberate future exception
The Gallery may later receive a much more expressive art direction, including experimental composition, artbook-inspired presentation, irregular image scales, visual storytelling and stronger graphic treatments. Do not force that level of experimentation onto Home, Knowledge, Projects or other professional pages.

For the current Portfolio v1, do not invent new Gallery routes, content models or architecture. Treat any separate Photography Gallery as a future design phase with its own brief. The Gallery's stronger visual language should be designed intentionally when that phase begins, while retaining a recognizable relationship to KAW.

## 11. Motion, responsive and accessibility
Motion is purposeful and short; respect `prefers-reduced-motion`. Avoid scroll-jacking, autoplay and heavy parallax. Preserve clear hierarchy on desktop, tablet and mobile; recompose asymmetric layouts intentionally rather than merely shrinking them. Keep navigation, metadata, code and tables usable on narrow screens. Use semantic HTML, logical headings, keyboard access, visible focus, meaningful alt text, WCAG AA contrast and comfortable touch targets. Never communicate state by color alone.

## 12. Component guidance
Components inherit semantic tokens and page composition. Create reusable primitives where repetition exists. Components may be borderless, open or editorial; do not force every component into a card. Keep content, schema, query and routing responsibilities separate from presentation.

## 13. Architecture boundary — non-negotiable
This system governs presentation only. It does not authorize changes to Next.js App Router/framework configuration/routes, TypeScript architecture, JSON/MDX responsibilities, Zod schemas/types/validation, content loaders/query services, MDX parsing/rendering/security, slugs/IDs/frontmatter/SEO contracts, tests or deployment behavior. Do not add a CMS, database, authentication, admin dashboard or content API. If a visual request appears to require architectural change, propose a presentation-layer alternative and ask first.

## 14. AI checklist
Before coding, read this file and relevant source; inspect existing tokens/components/responsive behavior; identify whether the task is visual, content or architectural; preserve existing behavior and data contracts. After coding, check desktop/tablet/mobile, contrast/focus/keyboard/reduced motion, professional hierarchy and article/code readability; run relevant tests, typecheck, lint, content validation and build. Report only checks actually run. When documents conflict, follow this file for visual decisions and update stale documents.
