import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  ContentQueryError,
  getPersonalProfile,
  getExperiences,
  getEducation,
  getCareerInterests,
  getCertifications,
  getTrainings,
  getCourses,
  getAchievements,
  getPublishedKnowledge,
  getKnowledgeBySlug,
  getRelatedKnowledge,
  getPublishedProjects,
  getProjectBySlug,
} from "@/lib/content/query-service";

let contentDir: string;

const options = () => ({ contentDir });

async function writeJson(
  relativePath: string,
  data: unknown,
): Promise<void> {
  const fullPath = path.join(contentDir, relativePath);

  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, JSON.stringify(data, null, 2));
}

async function writeMdx(
  directory: "knowledge" | "projects",
  filename: string,
  frontmatter: Record<string, unknown>,
): Promise<void> {
  const fullPath = path.join(contentDir, directory, filename);

  await mkdir(path.dirname(fullPath), { recursive: true });

  await writeFile(
    fullPath,
    `---\n${JSON.stringify(frontmatter, null, 2)}\n---\n\nTest content body.\n`,
  );
}

function knowledgeFixture(
  overrides: Record<string, unknown> = {},
) {
  return {
    id: "knowledge-one",
    title: "VLAN Fundamentals",
    slug: "vlan-fundamentals",
    type: "technical-notes",
    summary: "Introduction to VLAN concepts",
    tags: ["networking", "vlan"],
    status: "published",
    createdAt: "2026-01-01",
    updatedAt: "2026-01-02",
    publishedAt: "2026-01-02",
    featured: true,
    difficulty: "beginner",
    concepts: ["VLAN segmentation"],
    keyPoints: ["Separate broadcast domains"],
    ...overrides,
  };
}

function projectFixture(
  overrides: Record<string, unknown> = {},
) {
  return {
    id: "project-one",
    title: "Home Lab",
    slug: "home-lab",
    category: "personal",
    summary: "A personal infrastructure lab",
    objective: "Learn infrastructure technologies",
    technologies: ["Linux", "VMware"],
    role: "Designer and implementer",
    status: "completed",
    visibility: "published",
    images: [],
    featured: true,
    createdAt: "2026-01-01",
    updatedAt: "2026-01-02",
    seo: {
      title: "Home Lab",
      description: "Personal infrastructure lab",
      noIndex: false,
    },
    ...overrides,
  };
}

beforeEach(async () => {
  contentDir = await mkdtemp(
    path.join(os.tmpdir(), "kaw-query-test-"),
  );
});

afterEach(async () => {
  await rm(contentDir, { recursive: true, force: true });
});

describe("Profile queries", () => {
  it("loads and validates the personal profile", async () => {
    await writeJson("profile/personal.json", {
      id: "kaw-profile",
      name: "Saharat Yaikamuk",
      displayName: "Kaw",
      headline: "Network Engineer",
      introduction: "Network engineering enthusiast",
      updatedAt: "2026-12-12",
    });

    const result = await getPersonalProfile(options());

    expect(result.displayName).toBe("Kaw");
  });

  it("rejects invalid profile content", async () => {
    await writeJson("profile/personal.json", {
      id: "kaw-profile",
    });

    await expect(
      getPersonalProfile(options()),
    ).rejects.toBeInstanceOf(ContentQueryError);
  });

  it("loads experience and education collections", async () => {
    await writeJson("profile/experience.json", []);
    await writeJson("profile/education.json", []);

    expect(await getExperiences(options())).toEqual([]);
    expect(await getEducation(options())).toEqual([]);
  });

  it("loads career interests", async () => {
    await writeJson("profile/career-interests.json", {
      interests: ["Networking"],
      careerGoals: ["Network Engineer"],
      currentFocus: ["Cisco"],
    });

    const result = await getCareerInterests(options());

    expect(result.interests).toContain("Networking");
  });
});

describe("Certification queries", () => {
  it("loads all certification collections", async () => {
    await writeJson("certifications/certifications.json", []);
    await writeJson("certifications/training.json", []);
    await writeJson("certifications/courses.json", []);
    await writeJson("certifications/achievements.json", []);

    expect(await getCertifications(options())).toEqual([]);
    expect(await getTrainings(options())).toEqual([]);
    expect(await getCourses(options())).toEqual([]);
    expect(await getAchievements(options())).toEqual([]);
  });
});

describe("Knowledge queries", () => {
  it("returns only published knowledge sorted by published date", async () => {
    await writeMdx("knowledge", "older.mdx", knowledgeFixture({
      id: "older",
      slug: "older",
      publishedAt: "2026-01-01",
    }));

    await writeMdx("knowledge", "newer.mdx", knowledgeFixture({
      id: "newer",
      slug: "newer",
      publishedAt: "2026-02-01",
    }));

    await writeMdx("knowledge", "draft.mdx", knowledgeFixture({
      id: "draft",
      slug: "draft",
      status: "draft",
      publishedAt: null,
    }));

    const result = await getPublishedKnowledge(options());

    expect(result).toHaveLength(2);
    expect(result[0].frontmatter.slug).toBe("newer");
    expect(result.every((item) =>
      item.frontmatter.status === "published",
    )).toBe(true);
  });

  it("filters knowledge by type, tag and featured", async () => {
    await writeMdx("knowledge", "vlan.mdx", knowledgeFixture());

    await writeMdx("knowledge", "routing.mdx", knowledgeFixture({
      id: "routing",
      slug: "routing",
      type: "technical-notes",
      tags: ["networking", "routing"],
      featured: false,
    }));

    const result = await getPublishedKnowledge({
      ...options(),
      tag: "vlan",
      featured: true,
    });

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("vlan-fundamentals");
  });

  it("finds published knowledge by slug", async () => {
    await writeMdx("knowledge", "vlan.mdx", knowledgeFixture());

    const result = await getKnowledgeBySlug(
      "vlan-fundamentals",
      options(),
    );

    expect(result?.frontmatter.title).toBe("VLAN Fundamentals");
  });

  it("does not expose draft knowledge by slug", async () => {
    await writeMdx("knowledge", "draft.mdx", knowledgeFixture({
      status: "draft",
      publishedAt: null,
    }));

    const result = await getKnowledgeBySlug("vlan-fundamentals", options());

    expect(result).toBeUndefined();
  });

  it("returns related knowledge based on shared tags", async () => {
    await writeMdx("knowledge", "vlan.mdx", knowledgeFixture());

    await writeMdx("knowledge", "switching.mdx", knowledgeFixture({
      id: "switching",
      slug: "switching",
      tags: ["networking", "switching"],
    }));

    await writeMdx("knowledge", "linux.mdx", knowledgeFixture({
      id: "linux",
      slug: "linux",
      tags: ["linux"],
    }));

    const result = await getRelatedKnowledge(
      "vlan-fundamentals",
      3,
      options(),
    );

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("switching");
  });

  it("returns an empty array when no knowledge directory exists", async () => {
    expect(await getPublishedKnowledge(options())).toEqual([]);
  });
});

describe("Project queries", () => {
  it("returns only published projects", async () => {
    await writeMdx("projects", "published.mdx", projectFixture());

    await writeMdx("projects", "draft.mdx", projectFixture({
      id: "draft-project",
      slug: "draft-project",
      visibility: "draft",
    }));

    const result = await getPublishedProjects(options());

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("home-lab");
  });

  it("filters projects by category and featured", async () => {
    await writeMdx("projects", "personal.mdx", projectFixture());

    await writeMdx("projects", "infrastructure.mdx", projectFixture({
      id: "infrastructure",
      slug: "infrastructure",
      category: "infrastructure",
      featured: false,
    }));

    const result = await getPublishedProjects({
      ...options(),
      category: "personal",
      featured: true,
    });

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("home-lab");
  });

  it("finds published projects by slug", async () => {
    await writeMdx("projects", "home-lab.mdx", projectFixture());

    const result = await getProjectBySlug("home-lab", options());

    expect(result?.frontmatter.title).toBe("Home Lab");
  });

  it("does not expose draft projects by slug", async () => {
    await writeMdx("projects", "draft.mdx", projectFixture({
      visibility: "draft",
    }));

    const result = await getProjectBySlug("home-lab", options());

    expect(result).toBeUndefined();
  });

  it("returns an empty array when no projects directory exists", async () => {
    expect(await getPublishedProjects(options())).toEqual([]);
  });
});
