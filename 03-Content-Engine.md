# Phase 3 Prompt — Content Engine and Validation

Read 00-Master-Instructions.md, Content-Schema-Specification.md, Technical-Schema-Implementation.md, docs/CONTENT-INTEGRATION.md, and docs/MDX-GUIDE.md.

## Context

The repository already has JSON/MDX loaders, validation, query services, cached wrappers, and MDX rendering/security controls. Inspect before changing them.

## Objective

Maintain reliable server-side content loading, publication filtering, validation, and MDX rendering without creating a competing architecture.

## Requirements

1. Inspect lib/content/, lib/mdx/, lib/schemas/, scripts/, tests/, and all application consumers.
2. Preserve JSON for structured profile/certification records and MDX for Knowledge/Project long-form records.
3. Keep filesystem access and content-loading internals server-only.
4. Preserve trusted repository-controlled MDX restrictions and the current server-side renderer.
5. Enforce Knowledge status draft/published at query and route-data boundaries.
6. Enforce Project visibility draft/published independently of lifecycle status.
7. Do not expose profile or certification JSON collections publicly until the owner-approved data policy is clear.
8. Preserve tag validation, IDs, slugs, date-only storage, URL and image-path validation, and useful error reporting.
9. Use the existing content validation CLI: npm run content:validate.
10. App pages currently import cached wrappers in lib/content/cached-queries.ts, which wrap lib/content/query-service.ts. content-queries.ts is a separate existing module; inspect its consumers and tests before deciding whether either module needs changes.
11. Do not create another query service or change cache semantics without tests and a specific reason.
12. Add tests for parsing, loading, publication filtering, slug lookups, tags, and validation when behavior changes.

## Verification

Run typecheck, lint, all tests, content validation, and production build. Report exact results and any visibility-policy blockers. Do not begin broad UI work until the Content Engine is reviewed and approved.
