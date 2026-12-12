# KAW. Design System
## Neo-Brutalism × Retro Anime × Swiss Technical Editorial
**Version:** 1.0 · **Status:** Approved art direction · **Scope:** Personal Portfolio v1

This is the single source of truth for KAW. visual decisions. If a supporting design document conflicts with this file, this file wins; update the stale document rather than blending systems.

## 1. Design thesis
KAW. is a personal portfolio and technical knowledge archive for networking, security and infrastructure. The visual identity should feel like an original late-1990s Japanese technical journal: precise, tactile, editorial and quietly cinematic.

- **Neo-Brutalism:** assertive typography, visible structure, confident rules, sharp geometry and selective hard-edged shadows.
- **Retro Anime:** 1990s title-sequence atmosphere, frame-like compositions, limited-color graphic treatments, grain and halftone used selectively.
- **Swiss Technical Editorial:** disciplined grids, deliberate asymmetry, whitespace, precise alignment, captions, numbering and clear information hierarchy.

This is an original KAW. interpretation—not a reproduction of another website, magazine, anime, character, logo or artwork.

## 2. Brand character
Engineered · editorial · independent · analog-digital · restrained · cinematic · precise.

The site should feel like an engineer's field journal curated as a publication—not a generic developer portfolio, SaaS dashboard, cybersecurity landing page or gallery template. Create tension through expressive display typography against calm reading areas, dense technical metadata against open whitespace, and strong rules against paper-like surfaces.

## 3. Color system
Use semantic CSS variables. These values supersede the previous charcoal/terracotta palette.

| Token | Hex | Role |
|---|---|---|
| Carbon Black | `#111315` | Primary page background |
| Deep Graphite | `#20252B` | Secondary dark surfaces |
| Warm Paper | `#D8D3C8` | Selective light editorial panels |
| Primary Text | `#E5E0D6` | Main text on dark surfaces |
| Secondary Text | `#A6A49E` | Supporting text |
| Muted Text | `#777B80` | Low-priority metadata; verify contrast |
| Border Black | `#050607` | Strong borders on light surfaces |
| Light Border | `#B8B1A5` | Dividers on Warm Paper |
| Signal Red | `#A83238` | Primary accent, CTA and active state |
| Industrial Blue | `#41677E` | Technical/infrastructure accent |
| Muted Mustard | `#B18A3B` | Secondary metadata and numbering |
| Dusty Magenta | `#96566B` | Rare retro graphic detail |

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

Carbon Black and Deep Graphite carry most of the site. Warm Paper is a deliberate editorial interruption, not a site-wide light mode. Signal Red is the primary accent; Industrial Blue identifies technical context; Mustard and Dusty Magenta are rare supporting signals. Never assign a different saturated color to every card or content type. Avoid neon, glow, gradients, glassmorphism and large bright color blocks. Meet WCAG AA contrast; muted text must not carry essential small text when contrast is insufficient.

## 4. Typography
Use three roles:
- **Display:** bold, expressive sans-serif; compact/condensed where it strengthens hierarchy.
- **Reading:** highly legible sans-serif with comfortable line length and line-height.
- **Technical:** monospace for metadata, indices, dates, tags, labels and code.

IBM Plex Sans + IBM Plex Mono are preferred candidates, not locked assets. Verify Thai and Latin glyph coverage, weights, punctuation, loading cost and Next.js font optimization. If Thai coverage is inadequate, choose a Thai-capable alternative while preserving the roles. Do not silently add font dependencies. Use uppercase selectively; keep long-form reading comfortable; avoid tiny decorative labels.

## 5. Layout and composition
Use a consistent page grid, strong alignment and deliberate asymmetry. Combine open editorial sections, full-width typographic moments, split layouts, image/text compositions and occasional Bento clusters. **Bento is a tool, not the universal layout.** Do not put every section in a card. Build hierarchy through scale, spacing, alignment, rules and contrast before decoration. Use generous reading widths for articles and denser layouts for index/metadata views. Avoid generic centered hero + three equal cards + repeated feature grid unless the content calls for it.

## 6. Shape, borders and depth
Prefer sharp or minimally softened corners. Use confident 2px rules for selected structural boundaries, not every element. Use Border Black on Warm Paper and restrained light rules on dark surfaces. Hard offset shadows may emphasize a few focal elements; do not apply identical shadows to all cards. Use spacing and surface contrast instead of boxing every item. All controls need clear hover, focus, active and disabled states.

## 7. Retro graphic language
Use halftone, screenprint texture, fine grain, cropped geometry, frame-like panels, limited-color/duotone image treatments, editorial stamps and technical annotations selectively. Effects must support hierarchy or atmosphere, never obscure content. Do not copy copyrighted anime characters, logos, screenshots or artwork; use original abstract graphics, licensed assets or user-owned photography.

## 8. Page direction
- **Home:** distinctive editorial cover; one strong typographic focal point with a deliberate secondary rail/counterpoint. Curated featured content, not dashboard widgets.
- **Knowledge index:** technical publication/archive optimized for scanning, content type, title, summary, tags and date. Editorial lists or asymmetric feature placement; filters stay usable.
- **Knowledge detail:** reading-first article with calm measure, strong hierarchy, legible code, tables and callouts.
- **Projects index:** engineering case files; make scope, role, stack, status and outcomes scannable without inventing information.
- **Project detail:** technical clarity; use problem/approach/implementation/result only when source content supports it.
- **Navigation/footer:** restrained and consistent; typography, rules and active markers over oversized decoration.

## 9. Motion, responsive and accessibility
Motion is purposeful and short; respect `prefers-reduced-motion`. Avoid scroll-jacking, autoplay and heavy parallax. Preserve editorial hierarchy on desktop, tablet and mobile; recompose asymmetric grids intentionally rather than merely shrinking them. Keep navigation, metadata, code and tables usable on narrow screens. Use semantic HTML, logical headings, keyboard access, visible focus, meaningful alt text, WCAG AA contrast and comfortable touch targets. Never communicate state by color alone.

## 10. Component guidance
Components inherit semantic tokens and page composition. Create reusable primitives where repetition exists. Components may be borderless, open or editorial; do not force every component into a card. Keep content, schema, query and routing responsibilities separate from presentation.

## 11. Architecture boundary — non-negotiable
This system governs presentation only. It does not authorize changes to Next.js App Router/framework configuration/routes, TypeScript architecture, JSON/MDX responsibilities, Zod schemas/types/validation, content loaders/query services, MDX parsing/rendering/security, slugs/IDs/frontmatter/SEO contracts, tests or deployment behavior. Do not add a CMS, database, authentication, admin dashboard or content API. If a visual request appears to require architectural change, propose a presentation-layer alternative and ask first.

## 12. AI checklist
Before coding, read this file and relevant source; inspect existing tokens/components/responsive behavior; identify whether the task is visual, content or architectural; preserve existing behavior and data contracts. After coding, check desktop/tablet/mobile, contrast/focus/keyboard/reduced motion, editorial hierarchy and code/article readability; run relevant tests, typecheck, lint, content validation and build. Report only checks actually run. When documents conflict, follow this file for visual decisions and update stale documents.
