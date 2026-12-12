import path from "node:path";
import { readdir } from "node:fs/promises";

import { loadJsonFile } from "@/lib/content/json-loader";
import { loadMdxFile } from "@/lib/content/mdx-loader";
import {
  validateJsonContent,
  validateMdxFrontmatter,
  type JsonContentCollection,
  type MdxContentType,
} from "@/lib/content/content-validator";

import type {
  PersonalProfile,
  Experience,
  Education,
  CareerInterests,
} from "@/lib/schemas/profile.schema";

import type {
  Certification,
  Training,
  Course,
  Achievement,
} from "@/lib/schemas/certification.schema";

import type { Knowledge, KnowledgeType } from "@/lib/schemas/knowledge.schema";
import type { Project, ProjectCategory } from "@/lib/schemas/project.schema";

export interface ContentQueryOptions {
  contentDir?: string;
}

export interface ContentDocument<T> {
  frontmatter: T;
  content: string;
  filePath: string;
}

export interface KnowledgeFilters {
  type?: KnowledgeType;
  tag?: string;
  featured?: boolean;
}

export interface ProjectFilters {
  category?: ProjectCategory;
  featured?: boolean;
}

export class ContentQueryError extends Error {
  constructor(
    message: string,
    public readonly filePath?: string,
  ) {
    super(message);
    this.name = "ContentQueryError";
  }
}

function resolveContentDir(options: ContentQueryOptions = {}) {
  return path.resolve(options.contentDir ?? path.join(process.cwd(), "content"));
}

function assertValid<T>(
  result: { success: boolean; data?: unknown; errors: { path: string; message: string }[] },
  filePath: string,
): T {
  if (!result.success || result.data === undefined) {
    const details = result.errors
      .map((error) => `${error.path}: ${error.message}`)
      .join("; ");

    throw new ContentQueryError(
      `Content validation failed: ${details || "Unknown validation error"}`,
      filePath,
    );
  }

  return result.data as T;
}

async function readJsonCollection<T>(
  collection: JsonContentCollection,
  options: ContentQueryOptions = {},
): Promise<T> {
  const contentDir = resolveContentDir(options);
  const filePath = path.join(contentDir, `${collection}.json`);

  try {
    const raw = await loadJsonFile<unknown>(`${collection}.json`, {
      baseDir: contentDir,
    });

    const validation = validateJsonContent(collection, raw);
    return assertValid<T>(validation, filePath);
  } catch (error) {
    if (error instanceof ContentQueryError) throw error;

    throw new ContentQueryError(
      error instanceof Error ? error.message : String(error),
      filePath,
    );
  }
}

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

  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return findMdxFiles(fullPath);
      }

      if (entry.isFile() && entry.name.endsWith(".mdx")) {
        return [fullPath];
      }

      return [];
    }),
  );

  return files.flat().sort();
}

async function readMdxCollection<T extends Knowledge | Project>(
  type: MdxContentType,
  options: ContentQueryOptions = {},
): Promise<ContentDocument<T>[]> {
  const contentDir = resolveContentDir(options);
  const directory = path.join(contentDir, type === "project" ? "projects" : "knowledge");
  const files = await findMdxFiles(directory);

  const documents = await Promise.all(
    files.map(async (absolutePath) => {
      const relativePath = path.relative(contentDir, absolutePath);
      const normalizedPath = relativePath.split(path.sep).join("/");

      try {
        const document = await loadMdxFile<Record<string, unknown>>(
          normalizedPath,
          { baseDir: contentDir },
        );

        const validation = validateMdxFrontmatter(
          type,
          document.frontmatter,
        );

        const frontmatter = assertValid<T>(
          validation,
          absolutePath,
        );

        return {
          frontmatter,
          content: document.content,
          filePath: absolutePath,
        };
      } catch (error) {
        if (error instanceof ContentQueryError) throw error;

        throw new ContentQueryError(
          error instanceof Error ? error.message : String(error),
          absolutePath,
        );
      }
    }),
  );

  return documents;
}

function sortByDateDescending<T>(
  items: T[],
  getDate: (item: T) => string,
): T[] {
  return [...items].sort((a, b) =>
    getDate(b).localeCompare(getDate(a)),
  );
}

/* Profile */

export function getPersonalProfile(options?: ContentQueryOptions) {
  return readJsonCollection<PersonalProfile>("profile/personal", options);
}

export function getExperience(options?: ContentQueryOptions) {
  return readJsonCollection<Experience[]>("profile/experience", options);
}

export function getEducation(options?: ContentQueryOptions) {
  return readJsonCollection<Education[]>("profile/education", options);
}

export function getCareerInterests(options?: ContentQueryOptions) {
  return readJsonCollection<CareerInterests>(
    "profile/career-interests",
    options,
  );
}

/* Certifications */

export function getCertifications(options?: ContentQueryOptions) {
  return readJsonCollection<Certification[]>(
    "certifications/certifications",
    options,
  );
}

export function getTraining(options?: ContentQueryOptions) {
  return readJsonCollection<Training[]>(
    "certifications/training",
    options,
  );
}

export function getCourses(options?: ContentQueryOptions) {
  return readJsonCollection<Course[]>(
    "certifications/courses",
    options,
  );
}

export function getAchievements(options?: ContentQueryOptions) {
  return readJsonCollection<Achievement[]>(
    "certifications/achievements",
    options,
  );
}

/* Knowledge */

export async function getAllKnowledge(options?: ContentQueryOptions) {
  const documents = await readMdxCollection<Knowledge>("knowledge", options);

  return sortByDateDescending(
    documents,
    (document) => document.frontmatter.updatedAt,
  );
}

export async function getPublishedKnowledge(options?: ContentQueryOptions) {
  const documents = await getAllKnowledge(options);

  return documents.filter(
    (document) => document.frontmatter.status === "published",
  );
}

export async function getKnowledgeBySlug(
  slug: string,
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedKnowledge(options);

  return documents.find(
    (document) => document.frontmatter.slug === slug,
  ) ?? null;
}

export async function getKnowledgeById(
  id: string,
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedKnowledge(options);

  return documents.find(
    (document) => document.frontmatter.id === id,
  ) ?? null;
}

export async function getFeaturedKnowledge(options?: ContentQueryOptions) {
  const documents = await getPublishedKnowledge(options);

  return documents.filter(
    (document) => document.frontmatter.featured,
  );
}

export async function queryKnowledge(
  filters: KnowledgeFilters = {},
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedKnowledge(options);

  return documents.filter((document) => {
    const item = document.frontmatter;

    if (filters.type && item.type !== filters.type) return false;
    if (filters.featured !== undefined && item.featured !== filters.featured) {
      return false;
    }
    if (filters.tag && !item.tags.includes(filters.tag)) return false;

    return true;
  });
}

/* Projects */

export async function getAllProjects(options?: ContentQueryOptions) {
  const documents = await readMdxCollection<Project>("project", options);

  return sortByDateDescending(
    documents,
    (document) => document.frontmatter.updatedAt,
  );
}

export async function getPublishedProjects(options?: ContentQueryOptions) {
  const documents = await getAllProjects(options);

  return documents.filter(
    (document) => document.frontmatter.visibility === "published",
  );
}

export async function getProjectBySlug(
  slug: string,
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedProjects(options);

  return documents.find(
    (document) => document.frontmatter.slug === slug,
  ) ?? null;
}

export async function getProjectById(
  id: string,
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedProjects(options);

  return documents.find(
    (document) => document.frontmatter.id === id,
  ) ?? null;
}

export async function getFeaturedProjects(options?: ContentQueryOptions) {
  const documents = await getPublishedProjects(options);

  return documents.filter(
    (document) => document.frontmatter.featured,
  );
}

export async function queryProjects(
  filters: ProjectFilters = {},
  options?: ContentQueryOptions,
) {
  const documents = await getPublishedProjects(options);

  return documents.filter((document) => {
    const item = document.frontmatter;

    if (filters.category && item.category !== filters.category) {
      return false;
    }

    if (filters.featured !== undefined && item.featured !== filters.featured) {
      return false;
    }

    return true;
  });
}
