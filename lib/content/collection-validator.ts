import { readdir } from "node:fs/promises";
import path from "node:path";

import {
  loadJsonFile,
  JsonLoaderError,
} from "@/lib/content/json-loader";

import {
  loadMdxFile,
  MdxLoaderError,
} from "@/lib/content/mdx-loader";

import {
  validateJsonContent,
  validateMdxFrontmatter,
  type JsonContentCollection,
  type MdxContentType,
} from "@/lib/content/content-validator";

export interface CollectionValidationIssue {
  file: string;
  path: string;
  message: string;
}

export interface CollectionValidationReport {
  success: boolean;
  filesScanned: number;
  issues: CollectionValidationIssue[];
}

export interface CollectionValidatorOptions {
  contentDir?: string;
}

const jsonCollections: {
  path: string;
  collection: JsonContentCollection;
}[] = [
  { path: "profile/personal.json", collection: "profile/personal" },
  { path: "profile/experience.json", collection: "profile/experience" },
  { path: "profile/education.json", collection: "profile/education" },
  { path: "profile/career-interests.json", collection: "profile/career-interests" },
  { path: "certifications/certifications.json", collection: "certifications/certifications" },
  { path: "certifications/training.json", collection: "certifications/training" },
  { path: "certifications/courses.json", collection: "certifications/courses" },
  { path: "certifications/achievements.json", collection: "certifications/achievements" },
];

async function findMdxFiles(directory: string): Promise<string[]> {
  let entries;

  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }

  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await findMdxFiles(fullPath)));
    } else if (
      entry.isFile() &&
      path.extname(entry.name).toLowerCase() === ".mdx"
    ) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

function addIssues(
  issues: CollectionValidationIssue[],
  file: string,
  errors: { path: string; message: string }[],
): void {
  for (const error of errors) {
    issues.push({
      file,
      path: error.path,
      message: error.message,
    });
  }
}

function checkDuplicateMdxMetadata(
  records: {
    file: string;
    id: string;
    slug: string;
  }[],
  issues: CollectionValidationIssue[],
): void {
  const ids = new Map<string, string>();
  const slugs = new Map<string, string>();

  for (const record of records) {
    const previousIdFile = ids.get(record.id);

    if (previousIdFile) {
      issues.push({
        file: record.file,
        path: "id",
        message: `Duplicate ID "${record.id}" also used in ${previousIdFile}`,
      });
    } else {
      ids.set(record.id, record.file);
    }

    const previousSlugFile = slugs.get(record.slug);

    if (previousSlugFile) {
      issues.push({
        file: record.file,
        path: "slug",
        message: `Duplicate slug "${record.slug}" also used in ${previousSlugFile}`,
      });
    } else {
      slugs.set(record.slug, record.file);
    }
  }
}

async function validateJsonCollections(
  contentDir: string,
  issues: CollectionValidationIssue[],
): Promise<number> {
  let filesScanned = 0;

  for (const item of jsonCollections) {
    const relativePath = item.path;

    try {
      const data = await loadJsonFile(relativePath, {
        baseDir: contentDir,
      });

      filesScanned += 1;

      const result = validateJsonContent(item.collection, data);

      if (!result.success) {
        addIssues(issues, relativePath, result.errors);
      }
    } catch (error) {
      issues.push({
        file: relativePath,
        path: "",
        message:
          error instanceof JsonLoaderError
            ? error.message
            : error instanceof Error
              ? error.message
              : "Unknown JSON validation error",
      });
    }
  }

  return filesScanned;
}

async function validateMdxCollection(
  contentDir: string,
  directoryName: "knowledge" | "projects",
  type: MdxContentType,
  issues: CollectionValidationIssue[],
): Promise<number> {
  const directory = path.join(contentDir, directoryName);
  const files = await findMdxFiles(directory);
  const records: { file: string; id: string; slug: string }[] = [];

  for (const absolutePath of files) {
    const relativePath = path
      .relative(contentDir, absolutePath)
      .split(path.sep)
      .join("/");

    try {
      const document = await loadMdxFile(relativePath, {
        baseDir: contentDir,
      });

      if (!document.content.trim()) {
        issues.push({
          file: relativePath,
          path: "content",
          message: "MDX body must not be empty",
        });
      }

      const result = validateMdxFrontmatter(type, document.frontmatter);

      if (!result.success) {
        addIssues(issues, relativePath, result.errors);
        continue;
      }

      const metadata = result.data as {
        id: string;
        slug: string;
      };

      records.push({
        file: relativePath,
        id: metadata.id,
        slug: metadata.slug,
      });
    } catch (error) {
      issues.push({
        file: relativePath,
        path: "",
        message:
          error instanceof MdxLoaderError
            ? error.message
            : error instanceof Error
              ? error.message
              : "Unknown MDX validation error",
      });
    }
  }

  checkDuplicateMdxMetadata(records, issues);

  return files.length;
}

/**
 * Validates all JSON and MDX content collections.
 *
 * Missing JSON collection files are reported as errors.
 * Missing MDX directories are treated as empty collections.
 */
export async function validateContentCollections(
  options: CollectionValidatorOptions = {},
): Promise<CollectionValidationReport> {
  const contentDir = path.resolve(
    options.contentDir ?? path.join(process.cwd(), "content"),
  );

  const issues: CollectionValidationIssue[] = [];

  const jsonFilesScanned = await validateJsonCollections(
    contentDir,
    issues,
  );

  const knowledgeFilesScanned = await validateMdxCollection(
    contentDir,
    "knowledge",
    "knowledge",
    issues,
  );

  const projectFilesScanned = await validateMdxCollection(
    contentDir,
    "projects",
    "project",
    issues,
  );

  const filesScanned =
    jsonFilesScanned +
    knowledgeFilesScanned +
    projectFilesScanned;

  return {
    success: issues.length === 0,
    filesScanned,
    issues,
  };
}

