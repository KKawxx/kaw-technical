import { readdir } from "node:fs/promises";
import path from "node:path";

import {
  loadJsonFile,
} from "@/lib/content/json-loader";

import {
  loadMdxFile,
} from "@/lib/content/mdx-loader";

import {
  validateJsonContent,
  validateMdxFrontmatter,
} from "@/lib/content/content-validator";

import type {
  PersonalProfile,
  ExperienceList,
  EducationList,
  CareerInterests,
} from "@/lib/schemas/profile.schema";

import type {
  CertificationList,
  TrainingList,
  CourseList,
  AchievementList,
} from "@/lib/schemas/certification.schema";

import type {
  Knowledge,
  KnowledgeType,
} from "@/lib/schemas/knowledge.schema";

import type {
  Project,
  ProjectCategory,
} from "@/lib/schemas/project.schema";

export interface ContentQueryOptions {
  contentDir?: string;
}

export interface KnowledgeQueryOptions extends ContentQueryOptions {
  type?: KnowledgeType;
  tag?: string;
  featured?: boolean;
}

export interface ProjectQueryOptions extends ContentQueryOptions {
  category?: ProjectCategory;
  featured?: boolean;
}

export interface KnowledgeEntry {
  frontmatter: Knowledge;
  content: string;
  filePath: string;
}

export interface ProjectEntry {
  frontmatter: Project;
  content: string;
  filePath: string;
}

export class ContentQueryError extends Error {
  constructor(
    message: string,
    public readonly filePath: string,
  ) {
    super(message);
    this.name = "ContentQueryError";
  }
}

function resolveContentDir(options: ContentQueryOptions = {}): string {
  return path.resolve(
    options.contentDir ?? path.join(process.cwd(), "content"),
  );
}

async function loadJsonCollection<T>(
  relativePath: string,
  collection: Parameters<typeof validateJsonContent>[0],
  options: ContentQueryOptions = {},
): Promise<T> {
  const contentDir = resolveContentDir(options);

  const data = await loadJsonFile(relativePath, {
    baseDir: contentDir,
  });

  const result = validateJsonContent(collection, data);

  if (!result.success) {
    const details = result.errors
      .map((issue) => `${issue.path}: ${issue.message}`)
      .join("; ");

    throw new ContentQueryError(
      `Invalid content in ${relativePath}: ${details}`,
      relativePath,
    );
  }

  return result.data as T;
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

async function loadMdxCollection<T>(
  directoryName: "knowledge" | "projects",
  type: "knowledge" | "project",
  options: ContentQueryOptions = {},
): Promise<{
  frontmatter: T;
  content: string;
  filePath: string;
}[]> {
  const contentDir = resolveContentDir(options);
  const directory = path.join(contentDir, directoryName);
  const files = await findMdxFiles(directory);

  const records: {
    frontmatter: T;
    content: string;
    filePath: string;
  }[] = [];

  for (const absolutePath of files) {
    const relativePath = path
      .relative(contentDir, absolutePath)
      .split(path.sep)
      .join("/");

    const document = await loadMdxFile(relativePath, {
      baseDir: contentDir,
    });

    if (!document.content.trim()) {
      throw new ContentQueryError(
        "MDX body must not be empty",
        relativePath,
      );
    }

    const result = validateMdxFrontmatter(
      type,
      document.frontmatter,
    );

    if (!result.success) {
      const details = result.errors
        .map((issue) => `${issue.path}: ${issue.message}`)
        .join("; ");

      throw new ContentQueryError(
        `Invalid MDX content in ${relativePath}: ${details}`,
        relativePath,
      );
    }

    records.push({
      frontmatter: result.data as T,
      content: document.content,
      filePath: relativePath,
    });
  }

  return records;
}

function sortByDate<T>(
  items: T[],
  getDate: (item: T) => string,
): T[] {
  return [...items].sort((a, b) =>
    getDate(b).localeCompare(getDate(a)),
  );
}

// Profile

export function getPersonalProfile(
  options: ContentQueryOptions = {},
): Promise<PersonalProfile> {
  return loadJsonCollection(
    "profile/personal.json",
    "profile/personal",
    options,
  );
}

export function getExperiences(
  options: ContentQueryOptions = {},
): Promise<ExperienceList> {
  return loadJsonCollection(
    "profile/experience.json",
    "profile/experience",
    options,
  );
}

export function getEducation(
  options: ContentQueryOptions = {},
): Promise<EducationList> {
  return loadJsonCollection(
    "profile/education.json",
    "profile/education",
    options,
  );
}

export function getCareerInterests(
  options: ContentQueryOptions = {},
): Promise<CareerInterests> {
  return loadJsonCollection(
    "profile/career-interests.json",
    "profile/career-interests",
    options,
  );
}

// Certifications

export function getCertifications(
  options: ContentQueryOptions = {},
): Promise<CertificationList> {
  return loadJsonCollection(
    "certifications/certifications.json",
    "certifications/certifications",
    options,
  );
}

export function getTrainings(
  options: ContentQueryOptions = {},
): Promise<TrainingList> {
  return loadJsonCollection(
    "certifications/training.json",
    "certifications/training",
    options,
  );
}

export function getCourses(
  options: ContentQueryOptions = {},
): Promise<CourseList> {
  return loadJsonCollection(
    "certifications/courses.json",
    "certifications/courses",
    options,
  );
}

export function getAchievements(
  options: ContentQueryOptions = {},
): Promise<AchievementList> {
  return loadJsonCollection(
    "certifications/achievements.json",
    "certifications/achievements",
    options,
  );
}

// Knowledge

export async function getPublishedKnowledge(
  options: KnowledgeQueryOptions = {},
): Promise<KnowledgeEntry[]> {
  const records = await loadMdxCollection<Knowledge>(
    "knowledge",
    "knowledge",
    options,
  );

  const filtered = records.filter(({ frontmatter }) => {
    if (frontmatter.status !== "published") return false;

    if (
      options.type &&
      frontmatter.type !== options.type
    ) {
      return false;
    }

    if (
      options.tag &&
      !frontmatter.tags.includes(options.tag)
    ) {
      return false;
    }

    if (
      options.featured !== undefined &&
      frontmatter.featured !== options.featured
    ) {
      return false;
    }

    return true;
  });

  return sortByDate(
    filtered,
    (item) => item.frontmatter.publishedAt ?? "",
  );
}

export async function getKnowledgeBySlug(
  slug: string,
  options: ContentQueryOptions = {},
): Promise<KnowledgeEntry | undefined> {
  const records = await getPublishedKnowledge(options);

  return records.find(
    (item) => item.frontmatter.slug === slug,
  );
}

export async function getRelatedKnowledge(
  slug: string,
  limit = 3,
  options: ContentQueryOptions = {},
): Promise<KnowledgeEntry[]> {
  if (limit <= 0) return [];

  const records = await getPublishedKnowledge(options);
  const current = records.find(
    (item) => item.frontmatter.slug === slug,
  );

  if (!current) return [];

  const currentTags = new Set(current.frontmatter.tags);

  return records
    .filter((item) => {
      if (item.frontmatter.slug === slug) return false;

      return item.frontmatter.tags.some((tag) =>
        currentTags.has(tag),
      );
    })
    .slice(0, limit);
}

// Projects

export async function getPublishedProjects(
  options: ProjectQueryOptions = {},
): Promise<ProjectEntry[]> {
  const records = await loadMdxCollection<Project>(
    "projects",
    "project",
    options,
  );

  const filtered = records.filter(({ frontmatter }) => {
    if (frontmatter.visibility !== "published") return false;

    if (
      options.category &&
      frontmatter.category !== options.category
    ) {
      return false;
    }

    if (
      options.featured !== undefined &&
      frontmatter.featured !== options.featured
    ) {
      return false;
    }

    return true;
  });

  return sortByDate(
    filtered,
    (item) => item.frontmatter.updatedAt,
  );
}

export async function getProjectBySlug(
  slug: string,
  options: ContentQueryOptions = {},
): Promise<ProjectEntry | undefined> {
  const records = await getPublishedProjects(options);

  return records.find(
    (item) => item.frontmatter.slug === slug,
  );
}
