import { z } from "zod";
import {
  dateSchema,
  idSchema,
  urlSchema,
} from "@/lib/schemas/common.schema";

/**
 * Shared text validation
 */
const requiredText = z.string().trim().min(1);
const optionalText = z.string().trim().min(1).optional();

/**
 * Social Link
 */
export const socialLinkSchema = z.object({
  platform: requiredText,
  url: urlSchema,
});

/**
 * 1. Personal Profile
 * File: content/profile/personal.json
 */
export const personalProfileSchema = z.object({
  id: idSchema,
  name: requiredText,
  displayName: requiredText,
  headline: requiredText,
  introduction: requiredText,

  location: optionalText,
  email: z.email().nullable().optional(),
  avatar: z.string().trim().min(1).nullable().optional(),
  resume: z.string().trim().min(1).nullable().optional(),

  socialLinks: z.array(socialLinkSchema).optional(),

  updatedAt: dateSchema,
});

/**
 * 2. Experience
 * File: content/profile/experience.json
 */
export const experienceSchema = z
  .object({
    id: idSchema,
    company: requiredText,
    position: requiredText,

    department: optionalText,
    employmentType: optionalText,
    location: optionalText,

    startDate: dateSchema,
    endDate: dateSchema.nullable(),
    current: z.boolean(),

    summary: requiredText,

    responsibilities: z.array(requiredText).optional(),
    technologies: z.array(requiredText).optional(),
    achievements: z.array(requiredText).optional(),
  })
  .superRefine((experience, ctx) => {
    if (experience.current && experience.endDate !== null) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Current experience must have endDate set to null",
      });
    }

    if (!experience.current && experience.endDate === null) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Previous experience must have an endDate",
      });
    }

    if (
      experience.endDate !== null &&
      experience.endDate < experience.startDate
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "endDate must not be earlier than startDate",
      });
    }
  });

/**
 * Experience Collection
 * Only one current experience is allowed.
 */
export const experienceListSchema = z
  .array(experienceSchema)
  .superRefine((experiences, ctx) => {
    const currentExperiences = experiences.filter(
      (experience) => experience.current,
    );

    if (currentExperiences.length > 1) {
      ctx.addIssue({
        code: "custom",
        message: "Only one current experience is allowed",
      });
    }

    const ids = experiences.map((experience) => experience.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Experience IDs must be unique",
      });
    }
  });

/**
 * 3. Education
 * File: content/profile/education.json
 */
export const educationSchema = z.object({
  id: idSchema,
  institution: requiredText,
  degree: requiredText,
  major: requiredText,

  startDate: dateSchema,
  endDate: dateSchema,

  gpax: z.number().nullable().optional(),

  description: optionalText,
  achievements: z.array(requiredText).optional(),
});

/**
 * Education Collection
 */
export const educationListSchema = z
  .array(educationSchema)
  .superRefine((educations, ctx) => {
    const ids = educations.map((education) => education.id);

    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: "custom",
        message: "Education IDs must be unique",
      });
    }
  });

/**
 * 4. Career Interests
 * File: content/profile/career-interests.json
 */
export const careerInterestsSchema = z.object({
  interests: z.array(requiredText),
  careerGoals: z.array(requiredText),
  currentFocus: z.array(requiredText),
});

/**
 * TypeScript Types
 */
export type SocialLink = z.infer<typeof socialLinkSchema>;

export type PersonalProfile = z.infer<typeof personalProfileSchema>;

export type Experience = z.infer<typeof experienceSchema>;
export type ExperienceList = z.infer<typeof experienceListSchema>;

export type Education = z.infer<typeof educationSchema>;
export type EducationList = z.infer<typeof educationListSchema>;

export type CareerInterests = z.infer<typeof careerInterestsSchema>;