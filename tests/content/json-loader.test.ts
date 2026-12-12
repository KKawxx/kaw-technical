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
  InvalidJsonPathError,
  JsonFileNotFoundError,
  JsonParseError,
  loadJsonFile,
} from "@/lib/content/json-loader";

describe("loadJsonFile", () => {
  let testDirectory: string;

  beforeEach(async () => {
    testDirectory = await mkdtemp(
      path.join(os.tmpdir(), "kaw-json-loader-"),
    );

    await mkdir(
      path.join(testDirectory, "content", "profile"),
      { recursive: true },
    );
  });

  afterEach(async () => {
    await rm(testDirectory, {
      recursive: true,
      force: true,
    });
  });

  async function createJsonFile(
    relativePath: string,
    content: string,
  ) {
    const filePath = path.join(testDirectory, relativePath);

    await mkdir(path.dirname(filePath), {
      recursive: true,
    });

    await writeFile(filePath, content, "utf-8");
  }

  it("loads a valid JSON object", async () => {
    await createJsonFile(
      "content/profile/personal.json",
      JSON.stringify({
        id: "personal-profile",
        name: "Test User",
      }),
    );

    const result = await loadJsonFile<{
      id: string;
      name: string;
    }>("content/profile/personal.json", {
      baseDir: testDirectory,
    });

    expect(result).toEqual({
      id: "personal-profile",
      name: "Test User",
    });
  });

  it("loads a valid JSON array", async () => {
    await createJsonFile(
      "content/profile/experience.json",
      JSON.stringify([
        { id: "experience-1", company: "Example Company" },
        { id: "experience-2", company: "Another Company" },
      ]),
    );

    const result = await loadJsonFile<
      { id: string; company: string }[]
    >("content/profile/experience.json", {
      baseDir: testDirectory,
    });

    expect(result).toHaveLength(2);
    expect(result[0].company).toBe("Example Company");
  });

  it("loads an empty JSON array", async () => {
    await createJsonFile(
      "content/profile/experience.json",
      "[]",
    );

    const result = await loadJsonFile<unknown[]>(
      "content/profile/experience.json",
      { baseDir: testDirectory },
    );

    expect(result).toEqual([]);
  });

  it("loads JSON null", async () => {
    await createJsonFile(
      "content/profile/empty.json",
      "null",
    );

    const result = await loadJsonFile(
      "content/profile/empty.json",
      { baseDir: testDirectory },
    );

    expect(result).toBeNull();
  });

  it("throws JsonFileNotFoundError when the file does not exist", async () => {
    await expect(
      loadJsonFile("content/profile/missing.json", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(JsonFileNotFoundError);
  });

  it("throws JsonParseError when the JSON syntax is invalid", async () => {
    await createJsonFile(
      "content/profile/invalid.json",
      '{ "name": "Test User", }',
    );

    await expect(
      loadJsonFile("content/profile/invalid.json", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(JsonParseError);
  });

  it("rejects an absolute file path", async () => {
    const absolutePath = path.join(
      testDirectory,
      "content",
      "profile",
      "personal.json",
    );

    await expect(
      loadJsonFile(absolutePath, {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidJsonPathError);
  });

  it("rejects a path outside the base directory", async () => {
    await expect(
      loadJsonFile("../outside.json", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidJsonPathError);
  });

  it("rejects files that do not use the JSON extension", async () => {
    await expect(
      loadJsonFile("content/profile/personal.txt", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidJsonPathError);
  });

  it("rejects an empty file path", async () => {
    await expect(
      loadJsonFile("", {
        baseDir: testDirectory,
      }),
    ).rejects.toBeInstanceOf(InvalidJsonPathError);
  });

  it("uses the configured base directory", async () => {
    await createJsonFile(
      "content/profile/personal.json",
      JSON.stringify({ name: "Default Directory Test" }),
    );

    const result = await loadJsonFile<{
      name: string;
    }>("content/profile/personal.json", {
      baseDir: testDirectory,
    });

    expect(result.name).toBe("Default Directory Test");
  });
});
