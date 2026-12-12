# Typography Specification
## KAW. Personal Portfolio — Role System

**Status:** Role system and initial scale defined; exact font family pending browser verification.  
**Source of truth:** DESIGN_SYSTEM.md

## 1. Roles

| Role | Usage | Requirements |
|---|---|---|
| Display | Hero, page titles, major section headings | Strong character and clear hierarchy; avoid sacrificing readability |
| Reading | Paragraphs, descriptions, Knowledge articles, forms | Highly legible at normal and small sizes, comfortable line height |
| Technical | Code, IDs, dates, indices, compact metadata | Monospaced, stable numerals, legible punctuation |

## 2. Font candidates and current setup

Candidate pairing:
- IBM Plex Sans or IBM Plex Sans Thai for Display and Reading evaluation
- IBM Plex Mono for Technical evaluation

These are candidates, not locked decisions. The current app/layout.tsx loads Geist and Geist Mono from next/font/google using the Latin subset. Keep the current setup as a provisional fallback until a replacement has passed visual, glyph, and performance checks.

Do not assume that a Latin subset provides Thai glyphs. Check how Thai characters, tone marks, combining marks, punctuation, numerals, English text, and mixed-language lines render. Verify fallback fonts on Windows, macOS, iOS, and Android where practical.

## 3. Initial responsive scale

Use this as the first implementation reference. Tune after reviewing actual page content and screenshots.

| Style | Initial size | Line height | Weight guidance |
|---|---|---|---|
| Display | clamp(3rem, 7vw, 6.25rem) | 0.98–1.08 | 650–800 |
| H1 | clamp(2.5rem, 5vw, 4.5rem) | 1.05–1.15 | 650–750 |
| H2 | clamp(1.75rem, 3vw, 2.75rem) | 1.15–1.25 | 600–700 |
| H3 | 1.25–1.5rem | 1.25–1.4 | 600–700 |
| Lead | 1.125–1.25rem | 1.6–1.8 | 400–500 |
| Body | 1rem | 1.65–1.85 | 400 |
| Small | 0.875rem | 1.5–1.7 | 400–500 |
| Caption | 0.8125rem | 1.4–1.5 | 400–500 |
| Technical | 0.75–0.9rem | 1.45–1.7 | 400–500 |

These are design tokens to evaluate, not a requirement to use every style on every page. Avoid extremely tight tracking on Thai text. Apply uppercase and letter spacing only to short Latin technical labels where legible.

## 4. Reading measure

- Body text should remain around 60–80 characters per line where practical.
- Knowledge article prose should use a narrower measure than listing pages.
- Keep paragraphs comfortably separated.
- Maintain readable line-height for mixed Thai and English.
- Long code and tables may scroll horizontally within their own container; the full page must not overflow.

## 5. Technical typography

- Use monospace for code and short machine-oriented metadata.
- Keep code font size comfortable and allow horizontal scrolling rather than clipping.
- Use tabular numerals for dates, IDs, and technical measurements when supported.
- Do not use monospace for long reading paragraphs.
- Do not make metadata so small that it becomes inaccessible.

## 6. Verification checklist

Before approving the font family:
1. Verify Thai and Latin glyph coverage.
2. Check Thai tone marks and vowel placement at 14–18px.
3. Check mixed Thai/English titles and long paragraphs.
4. Compare heading character and article readability.
5. Verify required weights and numerals.
6. Measure font loading behavior and avoid unnecessary weights.
7. Confirm next/font integration with the installed Next.js version.
8. Review screenshots at mobile, tablet, and desktop widths.
9. Test fallback behavior when the web font is unavailable.

Do not install a new font dependency or change app/layout.tsx until this review is complete.
