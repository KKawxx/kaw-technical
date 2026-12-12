import { z } from "zod";
import {
  dateSchema,
  idSchema,
  urlSchema,
} from "@/lib/schemas/common.schema";

/**
 * Shared validation
 */
const requiredText = z.string().trim().min(1);
const optionalText = z.string().trim().min(1);

/**
 * Certification Status
 */
export const certificationStatusSchema = z.enum([
  "active",
  "expired",
  "no-expiration",
]);

/**
 * Course Status
 */
export const courseStatusSchema = z.enum([
  "planned",
  "in-progress",
  "completed",
]);

/**
 * 1. Certification
 * File: content/certifications/certifications.json
 */
export const certificationSchema = z.object({
  id: idSchema,
  name: requiredText,
  issuer: requiredText,

  issueDate: dateSchema,

  expirationDate: dateSchema.nullable().optional(),

  credentialId: z.string().nullable().optional(),
  credentialUrl: urlSchema.nullable().optional(),

  image: z.string().trim().min(1).nullable().optional(),

  status: certificationStatusSchema,
});

/**
 * Certification Collection
 */
export const certificationListSchema = z
  .array(certificationSchema)
  .superRefine((certifications, ctx) => {
    const ids = certifications.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Certification IDs must be unique",
      });
    }
  });

/**
 * 2. Training
 * File: content/certifications/training.json
 */
export const trainingSchema = z.object({
  id: idSchema,
  name: requiredText,
  provider: requiredText,

  completionDate: dateSchema.nullable().optional(),

  description: optionalText.optional(),
  credentialUrl: urlSchema.nullable().optional(),
});

/**
 * Training Collection
 */
export const trainingListSchema = z
  .array(trainingSchema)
  .superRefine((trainings, ctx) => {
    const ids = trainings.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Training IDs must be unique",
      });
    }
  });

/**
 * 3. Courses
 * File: content/certifications/courses.json
 */
export const courseSchema = z.object({
  id: idSchema,
  name: requiredText,
  provider: requiredText,

  status: courseStatusSchema,

  startDate: dateSchema.nullable().optional(),
  completionDate: dateSchema.nullable().optional(),

  url: urlSchema.nullable().optional(),
});

/**
 * Course Collection
 */
export const courseListSchema = z
  .array(courseSchema)
  .superRefine((courses, ctx) => {
    const ids = courses.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Course IDs must be unique",
      });
    }
  });

/**
 * 4. Achievements
 * File: content/certifications/achievements.json
 */
export const achievementSchema = z.object({
  id: idSchema,
  title: requiredText,

  issuer: optionalText.optional(),

  date: dateSchema,

  description: optionalText.optional(),

  image: z.string().trim().min(1).nullable().optional(),

  url: urlSchema.nullable().optional(),
});

/**
 * Achievement Collection
 */
export const achievementListSchema = z
  .array(achievementSchema)
  .superRefine((achievements, ctx) => {
    const ids = achievements.map((item) => item.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Achievement IDs must be unique",
      });
    }
  });

/**
 * TypeScript Types
 */
export type CertificationStatus = z.infer<
  typeof certificationStatusSchema
>;

export type CourseStatus = z.infer<typeof courseStatusSchema>;

export type Certification = z.infer<typeof certificationSchema>;
export type CertificationList = z.infer<typeof certificationListSchema>;

export type Training = z.infer<typeof trainingSchema>;
export type TrainingList = z.infer<typeof trainingListSchema>;

export type Course = z.infer<typeof courseSchema>;
export type CourseList = z.infer<typeof courseListSchema>;

export type Achievement = z.infer<typeof achievementSchema>;
export type AchievementList = z.infer<typeof achievementListSchema>;
