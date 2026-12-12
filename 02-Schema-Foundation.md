# Phase 2 Prompt — Schema Foundation

Read and follow the Master Instructions and:
- `04-Content-Schema/Content-Schema-Specification.md`
- `05-Technical-Specification/Technical-Schema-Implementation.md`

## Objective

Implement the Zod schemas and inferred TypeScript types. Do not build the UI or full content engine in this phase.

## Requirements

1. Inspect the existing project and preserve its conventions.
2. Install Zod only if it is not already installed.
3. Implement shared schemas in `lib/schemas/common.schema.ts`.
4. Implement:
   - Profile schemas
   - Experience schema and current-role relationship validation
   - Education schema
   - Career interests schema
   - Knowledge common schema
   - Four Knowledge type-specific schemas using a discriminated union
   - Project schema
   - Certification, Training, Course and Achievement schemas
5. Implement real date validation for `YYYY-MM-DD` calendar dates.
6. Keep date storage as ISO date-only strings. Display formatting is handled separately.
7. Implement separate Draft and Published validation paths for Knowledge:
   - Draft requires minimum identifying fields and validates any supplied values.
   - Published requires all fields and a non-empty MDX body; body validation may be handled by the content layer.
8. Infer TypeScript types from Zod with `z.infer`. Do not duplicate types manually.
9. Add schema unit tests for valid and invalid examples.
10. Do not invent user content. Use clearly labeled fixtures for tests only.

## Important Unresolved Items

Do not implement final publication visibility for Projects or JSON collections until the owner confirms the policy. The Project lifecycle status is not a publication status.

## Verification

Run TypeScript, lint and schema tests. Report coverage by schema group and list any specification ambiguity.

## Deliverable

Zod schemas, inferred types, test fixtures and passing schema tests.

## Stop Condition

Wait for approval before implementing the Content Engine.
