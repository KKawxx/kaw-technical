# Brand Color System
## KAW. Personal Portfolio — Approved

**Source of truth:** `DESIGN_SYSTEM.md`  
The former charcoal/terracotta palette is superseded.

| Token | Hex | Intended use |
|---|---|---|
| Carbon Black | `#111315` | Primary page background |
| Deep Graphite | `#20252B` | Secondary dark surfaces |
| Warm Paper | `#D8D3C8` | Selective light editorial panels |
| Primary Text | `#E5E0D6` | Main text on dark surfaces |
| Secondary Text | `#A6A49E` | Supporting text |
| Muted Text | `#777B80` | Low-emphasis metadata; verify contrast |
| Border Black | `#050607` | Strong borders on light surfaces |
| Light Border | `#B8B1A5` | Dividers on Warm Paper |
| Signal Red | `#A83238` | Primary accent, CTA and active state |
| Industrial Blue | `#41677E` | Technical/infrastructure accent |
| Muted Mustard | `#B18A3B` | Secondary metadata and numbering |
| Dusty Magenta | `#96566B` | Rare retro graphic detail |

Use semantic CSS variables or mapped theme tokens; do not scatter raw hex values through components. Carbon Black and Deep Graphite dominate large surfaces. Warm Paper is a selective contrast panel, not a default light theme. Signal Red is the primary accent; Industrial Blue is for technical context; Mustard and Dusty Magenta remain rare. Do not assign a saturated color to every card/tag/content type. Avoid neon, glow, gradients, glassmorphism and large saturated blocks. Verify WCAG AA contrast.

The separate future Gallery may establish its own palette. It does not override this Portfolio system.
