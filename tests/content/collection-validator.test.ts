import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  validateContentCollections,
} from "@/lib/content/collection-validator";

describe("validateContentCollections", () => {
  let temporaryDirectory: string;
  let contentDirectory: string;

  const personalProfile = {
    id: "profile-001",
    name: "Example User",
    displayName: "Example",
    headline: "Network Engineer",
    introduction: "Interested in infrastructure.",
    updatedAt: "2026-12-12",
  };

  const knowledgeMdx = `---
id: knowledge-001
title: Understanding VLAN
slug: understanding-vlan
type: technical-notes
summary: Introduction to VLAN concepts.
tags:
  - networking
  - vlan
status: published
createdAt: "2026-12-01"
updatedAt: "2026-12-12"
publishedAt: "2026-12-12"
featured: false
difficulty: beginner
concepts:
  - VLAN segmentation
keyPoints:
  - VLAN separates broadcast domains
---

# Understanding VLAN

This is the content body.
`;

  const projectMdx = `---
id: project-001
title: Personal Homelab
slug: personal-homelab
category: personal
summary: A personal infrastructure lab.
objective: Learn infrastructure technologies.
technologies:
  - Linux
  - Virtualization
role: Developer
status: in-progress
visibility: draft
images: []
featured: false
createdAt: "2026-12-01"
updatedAt: "2026-12-12"
seo:
  title: Personal Homelab
  description: Infrastructure learning project.
---

# Personal Homelab

Project details.
`;

  async function writeJson(
    relativePath: string,
    data: unknown,
  ): Promise<void> {
    const filePath = path.join(contentDirectory, relativePath);

    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  }

  async function writeMdx(
    relativePath: string,
    content: string,
  ): Promise<void> {
    const filePath = path.join(contentDirectory, relativePath);

    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, content, "utf-8");
  }

  async function createValidContent(): Promise<void> {
    await writeJson("profile/personal.json", personalProfile);
    await writeJson("profile/experience.json", []);
    await writeJson("profile/education.json", []);
    await writeJson("profile/career-interests.json", {
      interests: ["Networking"],
      careerGoals: ["Network Engineer"],
      currentFocus: ["Firewall"],
    });

    await writeJson("certifications/certifications.json", []);
    await writeJson("certifications/training.json", []);
    await writeJson("certifications/courses.json", []);
    await writeJson("certifications/achievements.json", []);

    await writeMdx("knowledge/networking/vlan.mdx", knowledgeMdx);
    await writeMdx("projects/homelab.mdx", projectMdx);
  }

  beforeEach(async () => {
    temporaryDirectory = await mkdtemp(
      path.join(os.tmpdir(), "kaw-collection-validator-"),
    );

    contentDirectory = path.join(temporaryDirectory, "content");

    await mkdir(contentDirectory, { recursive: true });
    await createValidContent();
  });

  afterEach(async () => {
    await rm(temporaryDirectory, {
      recursive: true,
      force: true,
    });
  });

  it("validates all valid JSON and MDX collections", async () => {
    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(true);
    expect(result.filesScanned).toBe(10);
    expect(result.issues).toHaveLength(0);
  });

  it("reports missing JSON collection files", async () => {
    await rm(
      path.join(contentDirectory, "profile/education.json"),
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.file === "profile/education.json",
    )).toBe(true);
  });

  it("reports invalid JSON collection data", async () => {
    await writeJson("profile/personal.json", {
      id: "",
    });

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.file === "profile/personal.json",
    )).toBe(true);
  });

  it("reports unknown Knowledge tag references", async () => {
    const invalidKnowledge = knowledgeMdx.replace(
      "  - vlan",
      "  - unknown-tag",
    );

    await writeMdx(
      "knowledge/networking/vlan.mdx",
      invalidKnowledge,
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.message.includes("Unknown tag ID"),
    )).toBe(true);
  });

  it("reports duplicate Knowledge IDs", async () => {
    await writeMdx(
      "knowledge/networking/duplicate.mdx",
      knowledgeMdx.replace(
        "slug: understanding-vlan",
        "slug: another-vlan-note",
      ),
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.message.includes('Duplicate ID "knowledge-001"'),
    )).toBe(true);
  });

  it("reports duplicate Knowledge slugs", async () => {
    await writeMdx(
      "knowledge/networking/duplicate.mdx",
      knowledgeMdx.replace(
        "id: knowledge-001",
        "id: knowledge-002",
      ),
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.message.includes('Duplicate slug "understanding-vlan"'),
    )).toBe(true);
  });

  it("reports duplicate Project IDs", async () => {
    await writeMdx(
      "projects/another-project.mdx",
      projectMdx.replace(
        "slug: personal-homelab",
        "slug: another-homelab",
      ),
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.message.includes('Duplicate ID "project-001"'),
    )).toBe(true);
  });

  it("reports empty MDX bodies", async () => {
    const emptyBody = knowledgeMdx.slice(
      0,
      knowledgeMdx.indexOf("# Understanding VLAN"),
    );

    await writeMdx(
      "knowledge/networking/vlan.mdx",
      emptyBody,
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.file === "knowledge/networking/vlan.mdx" &&
      issue.path === "content",
    )).toBe(true);
  });

  it("reports malformed MDX frontmatter", async () => {
    await writeMdx(
      "knowledge/networking/vlan.mdx",
      `---
title: "unfinished
---
# Body
`,
    );

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(false);
    expect(result.issues.some((issue) =>
      issue.file === "knowledge/networking/vlan.mdx",
    )).toBe(true);
  });

  it("allows empty Knowledge and Project directories", async () => {
    await rm(path.join(contentDirectory, "knowledge"), {
      recursive: true,
      force: true,
    });

    await rm(path.join(contentDirectory, "projects"), {
      recursive: true,
      force: true,
    });

    const result = await validateContentCollections({
      contentDir: contentDirectory,
    });

    expect(result.success).toBe(true);
    expect(result.filesScanned).toBe(8);
  });
});
