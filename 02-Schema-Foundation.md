# Phase 2 Prompt — Schema Foundation

Read 00-Master-Instructions.md, Content-Schema-Specification.md, and Technical-Schema-Implementation.md. Inspect existing schemas and tests before editing.

## Context

Zod schemas and inferred TypeScript types already exist in lib/schemas/. This phase is an audit or targeted extension—not permission to recreate the schema layer.

## Objective

Keep the data contracts complete, consistent, tested, and aligned with existing JSON/MDX content.

## Requirements

1. Inspect common, profile, knowledge, project, certification, and tag schemas plus their tests.
2. Use Zod as the runtime source of truth and z.infer for TypeScript types.
3. Validate actual calendar dates in YYYY-MM-DD format; preserve date-only storage.
4. Preserve Knowledge's type-specific discriminated union and Draft/Published validation behavior.
5. Preserve Project's separate lifecycle status and publication visibility. visibility must be draft or published; status must never control public access.
6. Do not add fields, enum values, or alter frontmatter contracts to make UI implementation easier.
7. Profile and certification collections currently have no per-record visibility field. Do not add one or invent publication semantics without owner approval.
8. Use fixtures for tests only; never add invented user data as real content.
9. Add or update focused valid/invalid tests for any approved schema change.

## Verification

Run:
- npm run typecheck
- npm run lint
- npm run test:run
- npm run content:validate

Report schema groups reviewed, test coverage, and unresolved data-policy decisions. Do not start unrelated Content Engine or UI work in this phase.
