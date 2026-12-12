import { z } from "zod";
import {
  dateSchema,
  idSchema,
  seoSchema,
  slugSchema,
} from "@/lib/schemas/common.schema";

/**
 * Shared validation
 */
const requiredText = z.string().trim().min(1);
const textArray = z.array(requiredText);

/**
 * Knowledge Enums
 */
export const knowledgeTypeSchema = z.enum([
  "technical-notes",
  "labs",
  "troubleshooting",
  "technical-guides",
]);

export const knowledgeStatusSchema = z.enum([
  "draft",
  "published",
]);

export const knowledgeDifficultySchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);

/**
 * References
 *
 * Flexible object structure because the specification does not
 * define mandatory fields for reference objects.
 */
export const knowledgeReferenceSchema = z.record(
  z.string(),
  z.unknown(),
);

/**
 * Common Knowledge Metadata
 *
 * Shared frontmatter fields for all Knowledge content.
 */
export const knowledgeBaseSchema = z.object({
  id: idSchema,
  title: requiredText,
  slug: slugSchema,

  type: knowledgeTypeSchema,
  summary: requiredText,
  tags: textArray,

  status: knowledgeStatusSchema,

  createdAt: dateSchema,
  updatedAt: dateSchema,
  publishedAt: dateSchema.nullable(),

  featured: z.boolean(),
  difficulty: knowledgeDifficultySchema,

  coverImage: z.string().trim().min(1).nullable().optional(),
  seo: seoSchema.optional(),
});

/**
 * Publication validation
 *
 * Draft     => publishedAt must be null
 * Published => publishedAt must contain a valid date
 */
function validatePublicationStatus(
  data: z.infer<typeof knowledgeBaseSchema>,
  ctx: z.RefinementCtx,
) {
  if (data.status === "draft" && data.publishedAt !== null) {
    ctx.addIssue({
      code: "custom",
      path: ["publishedAt"],
      message: "Draft content must have publishedAt set to null",
    });
  }

  if (data.status === "published" && data.publishedAt === null) {
    ctx.addIssue({
      code: "custom",
      path: ["publishedAt"],
      message: "Published content must have a valid publishedAt date",
    });
  }
}

/**
 * 1. Technical Notes
 */
export const technicalNotesSchema = knowledgeBaseSchema
  .extend({
    type: z.literal("technical-notes"),

    concepts: textArray,
    keyPoints: textArray,

    references: z.array(knowledgeReferenceSchema).optional(),
  })
  .superRefine(validatePublicationStatus);

/**
 * 2. Labs
 */
export const labEnvironmentSchema = z.object({
  platform: requiredText,
  devices: textArray,
  software: textArray,
});

export const labsSchema = knowledgeBaseSchema
  .extend({
    type: z.literal("labs"),

    objective: requiredText,

    environment: labEnvironmentSchema,

    requirements: textArray.optional(),

    topology: z.string().trim().min(1).nullable().optional(),
    configuration: requiredText.optional(),

    verification: textArray,
    results: textArray,

    lessonsLearned: textArray.optional(),
  })
  .superRefine(validatePublicationStatus);

/**
 * 3. Troubleshooting
 */
export const troubleshootingSchema = knowledgeBaseSchema
  .extend({
    type: z.literal("troubleshooting"),

    problem: requiredText,
    rootCause: requiredText,

    symptoms: textArray,
    investigation: textArray,
    solution: textArray,
    verification: textArray,

    prevention: textArray.optional(),
  })
  .superRefine(validatePublicationStatus);

/**
 * 4. Technical Guides
 */
export const technicalGuidesSchema = knowledgeBaseSchema
  .extend({
    type: z.literal("technical-guides"),

    objective: requiredText,
    prerequisites: textArray,

    procedure: requiredText,
    expectedResult: requiredText,

    notes: textArray.optional(),
    references: z.array(knowledgeReferenceSchema).optional(),
  })
  .superRefine(validatePublicationStatus);

/**
 * Knowledge Content Union
 *
 * Selects the appropriate schema based on the "type" field.
 */
export const knowledgeSchema = z.union([
  technicalNotesSchema,
  labsSchema,
  troubleshootingSchema,
  technicalGuidesSchema,
]);

/**
 * TypeScript Types
 */
export type KnowledgeType = z.infer<typeof knowledgeTypeSchema>;
export type KnowledgeStatus = z.infer<typeof knowledgeStatusSchema>;
export type KnowledgeDifficulty = z.infer<
  typeof knowledgeDifficultySchema
>;

export type KnowledgeReference = z.infer<
  typeof knowledgeReferenceSchema
>;

export type KnowledgeBase = z.infer<typeof knowledgeBaseSchema>;
export type LabEnvironment = z.infer<typeof labEnvironmentSchema>;

export type TechnicalNotes = z.infer<typeof technicalNotesSchema>;
export type Labs = z.infer<typeof labsSchema>;
export type Troubleshooting = z.infer<typeof troubleshootingSchema>;
export type TechnicalGuides = z.infer<typeof technicalGuidesSchema>;

export type Knowledge = z.infer<typeof knowledgeSchema>;