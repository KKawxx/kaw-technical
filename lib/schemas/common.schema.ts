import { z } from "zod";

/**
 * Unique content identifier
 */
export const idSchema = z.string().trim().min(1);

/**
 * URL slug: lowercase kebab-case
 * Example: understanding-vlan
 */
export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must use lowercase kebab-case",
  );

/**
 * Date value with honest precision:
 * YYYY, YYYY-MM, or YYYY-MM-DD.
 * Use the shortest form supported by the source information.
 */
export const dateSchema = z
  .string()
  .regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/, "Date must use YYYY, YYYY-MM, or YYYY-MM-DD format")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    if (month !== undefined && (month < 1 || month > 12)) return false;
    if (day === undefined) return true;
    if (month === undefined) return false;

    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Invalid calendar date");

/**
 * External URL
 */
export const urlSchema = z.string().url();

/**
 * Shared SEO metadata
 */
export const seoSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  image: z.string().trim().min(1).optional(),
  noIndex: z.boolean().default(false),
});

// Infer TypeScript types directly from Zod schemas
export type ID = z.infer<typeof idSchema>;
export type Slug = z.infer<typeof slugSchema>;
export type DateString = z.infer<typeof dateSchema>;
export type URLString = z.infer<typeof urlSchema>;
export type SEO = z.infer<typeof seoSchema>;
