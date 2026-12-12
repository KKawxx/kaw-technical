
import { z } from "zod";
import { idSchema, slugSchema } from "@/lib/schemas/common.schema";

export const tagCategorySchema = z.enum([
  "domain",
  "vendor",
  "technology",
  "platform",
]);

export const tagSchema = z.object({
  id: slugSchema,
  label: z.string().trim().min(1),
  category: tagCategorySchema,
});

export const tagRegistrySchema = z
  .array(tagSchema)
  .superRefine((tags, ctx) => {
    const seen = new Set<string>();

    tags.forEach((tag, index) => {
      if (seen.has(tag.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate tag ID: ${tag.id}`,
          path: [index, "id"],
        });
      }

      seen.add(tag.id);
    });
  });

/**
 * Creates a schema that validates tag IDs against a registry.
 * Use this when validating content that references tags.
 */
export const createTagIdsSchema = (registry: readonly Tag[]) => {
  const validIds = new Set(registry.map((tag) => tag.id));

  return z.array(idSchema).superRefine((ids, ctx) => {
    ids.forEach((id, index) => {
      if (!validIds.has(id)) {
        ctx.addIssue({
          code: "custom",
          message: `Unknown tag ID: ${id}`,
          path: [index],
        });
      }
    });
  });
};

export type TagCategory = z.infer<typeof tagCategorySchema>;
export type Tag = z.infer<typeof tagSchema>;
