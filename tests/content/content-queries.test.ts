import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  ContentQueryError,
  getPersonalProfile,
  getExperience,
  getEducation,
  getCareerInterests,
  getCertifications,
  getTraining,
  getCourses,
  getAchievements,
  getAllKnowledge,
  getPublishedKnowledge,
  getKnowledgeBySlug,
  getFeaturedKnowledge,
  getPublishedProjects,
  getProjectBySlug,
  getFeaturedProjects,
  queryProjects,
} from "@/lib/content/content-queries";

const temporaryDirectories: string[] = [];

async function createContentDir() {
  const root = await mkdtemp(path.join(os.tmpdir(), "kaw-content-"));
  temporaryDirectories.push(root);

  const directories = [
    "profile",
    "certifications",
    "knowledge",
    "projects",
  ];

  await Promise.all(
    directories.map((directory) =>
      mkdir(path.join(root, directory), { recursive: true }),
    ),
  );

  return root;
}

async function writeJson(
  root: string,
  relativePath: string,
  data: unknown,
) {
  const filePath = path.join(root, `${relativePath}.json`);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

async function writeMdx(
  root: string,
  relativePath: string,
  frontmatter: Record<string, unknown>,
) {
  const filePath = path.join(root, `${relativePath}.mdx`);
  await mkdir(path.dirname(filePath), { recursive: true });

  const yaml = Object.entries(frontmatter)
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        if (value.length === 0) return `${key}: []`;
        return `${key}:\n${value.map((item) => `  - ${JSON.stringify(item)}`).join("\n")}`;
      }

      return `${key}: ${JSON.stringify(value)}`;
    })
    .join("\n");

  await writeFile(filePath, `---\n${yaml}\n---\n\nTest content.`, "utf8");
}

async function writeEmptyCollections(root: string) {
  const collections = [
    "profile/experience",
    "profile/education",
    "certifications/certifications",
    "certifications/training",
    "certifications/courses",
    "certifications/achievements",
  ];

  await Promise.all(
    collections.map((collection) => writeJson(root, collection, [])),
  );

  await writeJson(root, "profile/career-interests", {
    interests: ["Networking"],
    careerGoals: ["Become a Network Engineer"],
    currentFocus: ["Cisco"],
  });
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
});

describe("Content Query Service - JSON", () => {
  it("loads and validates personal profile", async () => {
    const root = await createContentDir();

    const profile = {
      id: "kaw-profile",
      name: "Saharat Yaikamuk",
      displayName: "Kaw",
      headline: "Network Engineer",
      introduction: "Computer Engineering graduate.",
      location: "Bangkok, Thailand",
      socialLinks: [],
      updatedAt: "2026-12-12",
    };

    await writeJson(root, "profile/personal", profile);

    const result = await getPersonalProfile({ contentDir: root });

    expect(result.name).toBe("Saharat Yaikamuk");
    expect(result.displayName).toBe("Kaw");
  });

  it("loads profile and certification collections", async () => {
    const root = await createContentDir();
    await writeEmptyCollections(root);

    expect(await getExperience({ contentDir: root })).toEqual([]);
    expect(await getEducation({ contentDir: root })).toEqual([]);
    expect((await getCareerInterests({ contentDir: root })).interests).toEqual([
      "Networking",
    ]);

    expect(await getCertifications({ contentDir: root })).toEqual([]);
    expect(await getTraining({ contentDir: root })).toEqual([]);
    expect(await getCourses({ contentDir: root })).toEqual([]);
    expect(await getAchievements({ contentDir: root })).toEqual([]);
  });

  it("throws ContentQueryError for invalid JSON content", async () => {
    const root = await createContentDir();
    await writeJson(root, "profile/experience", [
      { id: "invalid-entry" },
    ]);

    await expect(
      getExperience({ contentDir: root }),
    ).rejects.toBeInstanceOf(ContentQueryError);
  });

  it("throws ContentQueryError when a JSON file is missing", async () => {
    const root = await createContentDir();

    await expect(
      getPersonalProfile({ contentDir: root }),
    ).rejects.toBeInstanceOf(ContentQueryError);
  });
});

describe("Content Query Service - Knowledge", () => {
  it("returns an empty collection when the MDX directory is empty", async () => {
    const root = await createContentDir();

    expect(await getAllKnowledge({ contentDir: root })).toEqual([]);
    expect(await getPublishedKnowledge({ contentDir: root })).toEqual([]);
  });

  it("returns null when a published knowledge slug does not exist", async () => {
    const root = await createContentDir();

    expect(
      await getKnowledgeBySlug("not-found", { contentDir: root }),
    ).toBeNull();
  });

  it("returns an empty featured knowledge list when there are no documents", async () => {
    const root = await createContentDir();

    expect(await getFeaturedKnowledge({ contentDir: root })).toEqual([]);
  });
});

describe("Content Query Service - Projects", () => {
  const projectFixture = (
    overrides: Record<string, unknown> = {},
  ) => ({
    id: "project-network-lab",
    title: "Network Lab",
    slug: "network-lab",
    category: "infrastructure",
    summary: "A network infrastructure lab.",
    objective: "Build a practical network lab.",
    technologies: ["Cisco", "VLAN"],
    role: "Network Engineer",
    status: "completed",
    visibility: "published",
    images: [],
    featured: true,
    createdAt: "2026-12-01",
    updatedAt: "2026-12-12",
    seo: {
      title: "Network Lab",
      description: "A network infrastructure lab.",
    },
    ...overrides,
  });

  it("filters projects by publication visibility, not lifecycle status", async () => {
    const root = await createContentDir();

    await writeMdx(root, "projects/published", projectFixture());
    await writeMdx(
      root,
      "projects/draft",
      projectFixture({
        id: "project-draft",
        title: "Draft Project",
        slug: "draft-project",
        visibility: "draft",
      }),
    );

    const result = await getPublishedProjects({ contentDir: root });

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("network-lab");
    expect(result[0].frontmatter.status).toBe("completed");
  });

  it("finds a published project by slug", async () => {
    const root = await createContentDir();

    await writeMdx(root, "projects/network-lab", projectFixture());

    const result = await getProjectBySlug("network-lab", {
      contentDir: root,
    });

    expect(result?.frontmatter.title).toBe("Network Lab");
    expect(result?.content).toContain("Test content.");
  });

  it("does not return draft projects by slug", async () => {
    const root = await createContentDir();

    await writeMdx(
      root,
      "projects/draft",
      projectFixture({
        visibility: "draft",
        slug: "draft-project",
      }),
    );

    expect(
      await getProjectBySlug("draft-project", { contentDir: root }),
    ).toBeNull();
  });

  it("filters featured projects", async () => {
    const root = await createContentDir();

    await writeMdx(root, "projects/featured", projectFixture());
    await writeMdx(
      root,
      "projects/ordinary",
      projectFixture({
        id: "project-ordinary",
        title: "Ordinary Project",
        slug: "ordinary-project",
        featured: false,
      }),
    );

    const result = await getFeaturedProjects({ contentDir: root });

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.slug).toBe("network-lab");
  });

  it("filters projects by category", async () => {
    const root = await createContentDir();

    await writeMdx(root, "projects/infrastructure", projectFixture());
    await writeMdx(
      root,
      "projects/personal",
      projectFixture({
        id: "project-personal",
        title: "Personal Project",
        slug: "personal-project",
        category: "personal",
        featured: false,
      }),
    );

    const result = await queryProjects(
      { category: "personal" },
      { contentDir: root },
    );

    expect(result).toHaveLength(1);
    expect(result[0].frontmatter.category).toBe("personal");
  });

  it("returns an empty list when there are no project documents", async () => {
    const root = await createContentDir();

    expect(await getPublishedProjects({ contentDir: root })).toEqual([]);
  });
});
