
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
 * Project Enums
 */
export const projectCategorySchema = z.enum([
  "personal",
  "infrastructure",
]);

export const projectStatusSchema = z.enum([
  "planning",
  "in-progress",
  "completed",
  "archived",
]);

export const projectVisibilitySchema = z.enum([
  "draft",
  "published",
]);

/**
 * Project Image
 */
export const projectImageSchema = z.string().trim().min(1);

/**
 * Project Schema
 *
 * Lifecycle status is separate from publication visibility.
 * Do not use status to determine public access.
 */
export const projectSchema = z
  .object({
    id: idSchema,
    title: requiredText,
    slug: slugSchema,

    category: projectCategorySchema,

    summary: requiredText,
    objective: requiredText,

    technologies: textArray,
    role: requiredText,

    status: projectStatusSchema,
    visibility: projectVisibilitySchema,

    images: z.array(projectImageSchema),

    featured: z.boolean(),

    startDate: dateSchema.nullable().optional(),
    endDate: dateSchema.nullable().optional(),

    createdAt: dateSchema,
    updatedAt: dateSchema,

    seo: seoSchema,
  })
  .superRefine((project, ctx) => {
    if (
      project.startDate &&
      project.endDate &&
      project.endDate < project.startDate
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "endDate must not be earlier than startDate",
      });
    }
  });

/**
 * Project Collection Schema
 */
export const projectListSchema = z
  .array(projectSchema)
  .superRefine((projects, ctx) => {
    const ids = projects.map((project) => project.id);
    const slugs = projects.map((project) => project.slug);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Project IDs must be unique",
      });
    }

    if (new Set(slugs).size !== slugs.length) {
      ctx.addIssue({
        code: "custom",
        message: "Project slugs must be unique",
      });
    }
  });

/**
 * TypeScript Types
 */
export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type ProjectVisibility = z.infer<typeof projectVisibilitySchema>;
export type ProjectImage = z.infer<typeof projectImageSchema>;

export type Project = z.infer<typeof projectSchema>;
export type ProjectList = z.infer<typeof projectListSchema>;
