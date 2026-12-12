# Phase 5 Prompt — Testing and Deployment

Read `00-Master-Instructions.md`, project specifications and `DESIGN_SYSTEM.md`.

## Objective
Verify the approved application and visual implementation for production. Do not use QA as an opportunity for unrelated redesign or architecture changes.

## Requirements
1. Inspect existing scripts, routes, tests and deployment configuration.
2. Run TypeScript, lint, unit/integration tests, content validation and production build.
3. Verify routes and public content visibility rules.
4. Review desktop/tablet/mobile compositions.
5. Review Design System consistency: palette, typography roles, editorial hierarchy, asymmetry, selective borders/shadows and restrained retro graphics.
6. Check semantic structure, keyboard navigation, visible focus, alt text, reduced motion and WCAG AA contrast.
7. Check Knowledge reading comfort, code blocks, tables and mobile overflow.
8. Check SEO metadata, sitemap, robots and canonical URLs where applicable.
9. Check secrets, private IPs, credentials and confidential company/customer information.
10. Review environment variables; never commit secrets.
11. Use current supported GitHub/Vercel practices.
12. Do not deploy publicly without explicit user approval.

## Architecture guardrails
Do not alter Next.js routing, MDX/JSON architecture, schemas, loaders, validation or publication behavior during visual QA. Report defects separately rather than silently changing contracts.

## Deployment workflow
Local checks → commit/push → Vercel Preview → owner review → explicit approval → production deployment.

## Completion / stop
Report exact checks/results, routes, responsive/accessibility review, security findings, deployment status, environment variables and rollback notes. Never claim deployment success without verifying provider result and deployed site.
