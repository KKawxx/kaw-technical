import { z } from "zod";

import {
  personalProfileSchema,
  experienceListSchema,
  educationListSchema,
  careerInterestsSchema,
} from "@/lib/schemas/profile.schema";

import {
  technicalNotesSchema,
  labsSchema,
  troubleshootingSchema,
  technicalGuidesSchema,
} from "@/lib/schemas/knowledge.schema";

import { projectSchema } from "@/lib/schemas/project.schema";

import {
  certificationListSchema,
  trainingListSchema,
  courseListSchema,
  achievementListSchema,
} from "@/lib/schemas/certification.schema";

import { createTagIdsSchema } from "@/lib/schemas/tag.schema";
import { tagRegistry } from "@/config/tags";

export type JsonContentCollection =
  | "profile/personal"
  | "profile/experience"
  | "profile/education"
  | "profile/career-interests"
  | "certifications/certifications"
  | "certifications/training"
  | "certifications/courses"
  | "certifications/achievements";

export type MdxContentType =
  | "knowledge"
  | "project";

export interface ContentValidationIssue {
  path: string;
  message: string;
}

export interface ContentValidationResult<T = unknown> {
  success: boolean;
  data?: T;
  errors: ContentValidationIssue[];
}

function formatIssues(
  issues: z.ZodIssue[],
): ContentValidationIssue[] {
  return issues.map((issue) => ({
    path: issue.path.map(String).join("."),
    message: issue.message,
  }));
}

function validateWithSchema<T>(
  schema: z.ZodType<T>,
  input: unknown,
): ContentValidationResult<T> {
  const result = schema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      errors: formatIssues(result.error.issues),
    };
  }

  return {
    success: true,
    data: result.data,
    errors: [],
  };
}

/**
 * Validate JSON content using the existing collection schemas.
 */
export function validateJsonContent(
  collection: JsonContentCollection,
  input: unknown,
): ContentValidationResult {
  switch (collection) {
    case "profile/personal":
      return validateWithSchema(personalProfileSchema, input);

    case "profile/experience":
      return validateWithSchema(experienceListSchema, input);

    case "profile/education":
      return validateWithSchema(educationListSchema, input);

    case "profile/career-interests":
      return validateWithSchema(careerInterestsSchema, input);

    case "certifications/certifications":
      return validateWithSchema(certificationListSchema, input);

    case "certifications/training":
      return validateWithSchema(trainingListSchema, input);

    case "certifications/courses":
      return validateWithSchema(courseListSchema, input);

    case "certifications/achievements":
      return validateWithSchema(achievementListSchema, input);

    default: {
      const exhaustiveCheck: never = collection;
      return {
        success: false,
        errors: [
          {
            path: "",
            message: `Unsupported JSON collection: ${exhaustiveCheck}`,
          },
        ],
      };
    }
  }
}

/**
 * Validate Knowledge frontmatter against its specific content type.
 */
function validateKnowledgeFrontmatter(
  input: unknown,
): ContentValidationResult {
  if (
    typeof input !== "object" ||
    input === null ||
    !("type" in input)
  ) {
    return {
      success: false,
      errors: [
        {
          path: "type",
          message: "Knowledge frontmatter must include a content type",
        },
      ],
    };
  }

  const contentType = input.type;

  let schema: z.ZodType;

  switch (contentType) {
    case "technical-notes":
      schema = technicalNotesSchema;
      break;

    case "labs":
      schema = labsSchema;
      break;

    case "troubleshooting":
      schema = troubleshootingSchema;
      break;

    case "technical-guides":
      schema = technicalGuidesSchema;
      break;

    default:
      return {
        success: false,
        errors: [
          {
            path: "type",
            message: `Unsupported Knowledge type: ${String(contentType)}`,
          },
        ],
      };
  }

  const result = validateWithSchema(schema, input);

  if (!result.success) {
    return result;
  }

  const frontmatter = result.data as { tags: string[] };
  const tagResult = createTagIdsSchema(tagRegistry).safeParse(
    frontmatter.tags,
  );

  if (!tagResult.success) {
    return {
      success: false,
      errors: formatIssues(tagResult.error.issues).map((issue) => ({
        ...issue,
        path: issue.path ? `tags.${issue.path}` : "tags",
      })),
    };
  }

  return result;
}

/**
 * Validate MDX frontmatter.
 *
 * Knowledge:
 * - Validates the matching Knowledge schema.
 * - Validates tag references against the tag registry.
 * - Enforces Draft / Published rules.
 *
 * Project:
 * - Validates project metadata.
 * - Keeps lifecycle status separate from publication visibility.
 */
export function validateMdxFrontmatter(
  type: MdxContentType,
  frontmatter: unknown,
): ContentValidationResult {
  switch (type) {
    case "knowledge":
      return validateKnowledgeFrontmatter(frontmatter);

    case "project":
      return validateWithSchema(projectSchema, frontmatter);

    default: {
      const exhaustiveCheck: never = type;
      return {
        success: false,
        errors: [
          {
            path: "",
            message: `Unsupported MDX content type: ${exhaustiveCheck}`,
          },
        ],
      };
    }
  }
}
