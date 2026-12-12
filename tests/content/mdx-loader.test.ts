import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  mkdtemp,
  mkdir,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  InvalidMdxPathError,
  MdxFileNotFoundError,
  MdxFrontmatterError,
  MdxParseError,
  loadMdxFile,
} from "@/lib/content/mdx-loader";

describe("loadMdxFile", () => {
  let testDirectory: string;

  beforeEach(async () => {
    testDirectory = await mkdtemp(
      path.join(os.tmpdir(), "kaw-mdx-loader-"),
    );

    await mkdir(
      path.join(testDirectory, "content", "knowledge"),
      { recursive: true },
    );
  });

  afterEach(async () => {
    await rm(testDirectory, {
      recursive: true,
      force: true,
    });
  });

  async function createMdxFile(
    relativePath: string,
    content: string,
  ) {
    const filePath = path.join(testDirectory, relativePath);

    await mkdir(path.dirname(filePath), {
      recursive: true,
    });

    await writeFile(filePath, content, "utf-8");
  }

  it("loads valid Frontmatter", async () => {
    await createMdxFile(
      "content/knowledge/vlan-basics.mdx",
      [
        "---",
        'title: "VLAN Basics"',
        'slug: "vlan-basics"',
        'status: "published"',
        "---",
        "",
        "# VLAN Basics",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/vlan-basics.mdx",
      { baseDir: testDirectory },
    );

    expect(result.frontmatter).toMatchObject({
      title: "VLAN Basics",
      slug: "vlan-basics",
      status: "published",
    });
  });

  it("loads Markdown body separately from Frontmatter", async () => {
    await createMdxFile(
      "content/knowledge/markdown.mdx",
      [
        "---",
        'title: "Markdown Test"',
        "---",
        "",
        "# Introduction",
        "",
        "This is a Markdown paragraph.",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/markdown.mdx",
      { baseDir: testDirectory },
    );

    expect(result.content).toContain("# Introduction");
    expect(result.content).toContain("This is a Markdown paragraph.");
    expect(result.content).not.toContain("title: ");
  });

  it("preserves MDX components in the content", async () => {
    await createMdxFile(
      "content/knowledge/components.mdx",
      [
        "---",
        'title: "MDX Components"',
        "---",
        "",
        "<Callout type=\"info\">",
        "  This is an informational callout.",
        "</Callout>",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/components.mdx",
      { baseDir: testDirectory },
    );

    expect(result.content).toContain("<Callout");
    expect(result.content).toContain("This is an informational callout.");
  });

  it("supports Thai and English content", async () => {
    await createMdxFile(
      "content/knowledge/thai-content.mdx",
      [
        "---",
        'title: "พื้นฐาน VLAN"',
        "---",
        "",
        "# พื้นฐาน VLAN",
        "",
        "VLAN ใช้สำหรับแบ่งเครือข่ายออกเป็น Logical Network",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/thai-content.mdx",
      { baseDir: testDirectory },
    );

    expect(result.frontmatter.title).toBe("พื้นฐาน VLAN");
    expect(result.content).toContain("พื้นฐาน VLAN");
    expect(result.content).toContain("Logical Network");
  });

  it("loads a document without a content body", async () => {
    await createMdxFile(
      "content/knowledge/empty-body.mdx",
      [
        "---",
        'title: "Empty Body"',
        "---",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/empty-body.mdx",
      { baseDir: testDirectory },
    );

    expect(result.frontmatter.title).toBe("Empty Body");
    expect(result.content.trim()).toBe("");
  });

  it("accepts empty Frontmatter", async () => {
    await createMdxFile(
      "content/knowledge/empty-frontmatter.mdx",
      [
        "---",
        "---",
        "",
        "# Content",
      ].join("\n"),
    );

    const result = await loadMdxFile(
      "content/knowledge/empty-frontmatter.mdx",
      { baseDir: testDirectory },
    );

    expect(result.frontmatter).toEqual({});
    expect(result.content).toContain("# Content");
  });

  it("throws MdxFileNotFoundError when the file does not exist", async () => {
    await expect(
      loadMdxFile("content/knowledge/missing.mdx", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(MdxFileNotFoundError);
  });

  it("throws MdxParseError when YAML Frontmatter is invalid", async () => {
    await createMdxFile(
      "content/knowledge/invalid-yaml.mdx",
      [
        "---",
        "title: [unterminated",
        "---",
        "",
        "# Content",
      ].join("\n"),
    );

    await expect(
      loadMdxFile("content/knowledge/invalid-yaml.mdx", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(MdxParseError);
  });

  it("throws MdxFrontmatterError when Frontmatter is not an object", async () => {
    await createMdxFile(
      "content/knowledge/invalid-frontmatter.mdx",
      [
        "---",
        "just a string",
        "---",
        "",
        "# Content",
      ].join("\n"),
    );

    await expect(
      loadMdxFile("content/knowledge/invalid-frontmatter.mdx", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(MdxFrontmatterError);
  });

  it("rejects absolute file paths", async () => {
    const absolutePath = path.join(
      testDirectory,
      "content",
      "knowledge",
      "test.mdx",
    );

    await expect(
      loadMdxFile(absolutePath, {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidMdxPathError);
  });

  it("rejects paths outside the base directory", async () => {
    await expect(
      loadMdxFile("../outside.mdx", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidMdxPathError);
  });

  it("rejects files without the MDX extension", async () => {
    await expect(
      loadMdxFile("content/knowledge/test.md", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidMdxPathError);
  });

  it("rejects an empty file path", async () => {
    await expect(
      loadMdxFile("", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidMdxPathError);
  });
});
