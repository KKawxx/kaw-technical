# Typography Specification
## KAW. Personal Portfolio — Approved Role System

**Status:** Roles approved; exact font files require glyph/performance verification.  
**Source of truth:** `DESIGN_SYSTEM.md`

| Role | Use | Character |
|---|---|---|
| Display | Hero, page titles, major headings | Bold, expressive sans-serif; condensed where useful |
| Reading | Paragraphs and Knowledge articles | Highly legible sans-serif, comfortable line-height |
| Technical | Metadata, dates, tags, indices and code | Monospace |

Preferred starting candidates: IBM Plex Sans for Display/Reading and IBM Plex Mono for Technical. These are candidates, not a mandate to sacrifice Thai support. Verify Thai and Latin glyph coverage, weights, punctuation, numerals, loading cost and Next.js font optimization. If coverage is insufficient, choose a Thai-capable alternative while retaining the three-role system.

Define responsive Display/H1/H2/H3, Body, Caption, Navigation, Eyebrow/Metadata and Code styles with deliberate sizes, line heights, weights, tracking and measure. Avoid tiny uppercase labels and decorative type that reduces legibility.

AI must inspect the existing font setup, verify Thai/Latin rendering in browser screenshots, preserve readable long-form content and report font/package/configuration changes. Do not silently add dependencies.
