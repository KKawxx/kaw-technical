import { readFile } from "node:fs/promises";
import path from "node:path";

export class JsonLoaderError extends Error {
  constructor(
    message: string,
    public readonly filePath: string,
  ) {
    super(message);
    this.name = "JsonLoaderError";
  }
}

export class JsonFileNotFoundError extends JsonLoaderError {
  constructor(filePath: string) {
    super(`JSON file not found: ${filePath}`, filePath);
    this.name = "JsonFileNotFoundError";
  }
}

export class JsonParseError extends JsonLoaderError {
  constructor(filePath: string) {
    super(`Invalid JSON syntax in file: ${filePath}`, filePath);
    this.name = "JsonParseError";
  }
}

export class JsonFileReadError extends JsonLoaderError {
  constructor(filePath: string) {
    super(`Unable to read JSON file: ${filePath}`, filePath);
    this.name = "JsonFileReadError";
  }
}

export class InvalidJsonPathError extends JsonLoaderError {
  constructor(filePath: string) {
    super(`Invalid JSON file path: ${filePath}`, filePath);
    this.name = "InvalidJsonPathError";
  }
}

export interface JsonLoaderOptions {
  baseDir?: string;
}

function resolveJsonPath(
  relativePath: string,
  baseDir: string,
): string {
  if (!relativePath.trim() || path.isAbsolute(relativePath)) {
    throw new InvalidJsonPathError(relativePath);
  }

  const resolvedBaseDir = path.resolve(baseDir);
  const resolvedFilePath = path.resolve(
    resolvedBaseDir,
    relativePath,
  );

  const relativeToBase = path.relative(
    resolvedBaseDir,
    resolvedFilePath,
  );

  const isOutsideBaseDirectory =
    relativeToBase === ".." ||
    relativeToBase.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeToBase);

  if (
    isOutsideBaseDirectory ||
    path.extname(resolvedFilePath).toLowerCase() !== ".json"
  ) {
    throw new InvalidJsonPathError(relativePath);
  }

  return resolvedFilePath;
}

export async function loadJsonFile<T = unknown>(
  relativePath: string,
  options: JsonLoaderOptions = {},
): Promise<T> {
  const baseDir = options.baseDir ?? process.cwd();

  const resolvedFilePath = resolveJsonPath(
    relativePath,
    baseDir,
  );

  let fileContent: string;

  try {
    fileContent = await readFile(resolvedFilePath, "utf-8");
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      throw new JsonFileNotFoundError(relativePath);
    }

    throw new JsonFileReadError(relativePath);
  }

  try {
    return JSON.parse(fileContent) as T;
  } catch {
    throw new JsonParseError(relativePath);
  }
}
