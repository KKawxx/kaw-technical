import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

/**
 * Base error for MDX loading operations.
 */
export class MdxLoaderError extends Error {
  constructor(
    message: string,
    public readonly filePath: string,
  ) {
    super(message);
    this.name = "MdxLoaderError";
  }
}

/**
 * Thrown when the requested MDX file does not exist.
 */
export class MdxFileNotFoundError extends MdxLoaderError {
  constructor(filePath: string) {
    super(`MDX file not found: ${filePath}`, filePath);
    this.name = "MdxFileNotFoundError";
  }
}

/**
 * Thrown when the file cannot be read.
 */
export class MdxFileReadError extends MdxLoaderError {
  constructor(filePath: string) {
    super(`Unable to read MDX file: ${filePath}`, filePath);
    this.name = "MdxFileReadError";
  }
}

/**
 * Thrown when the MDX Frontmatter cannot be parsed.
 */
export class MdxParseError extends MdxLoaderError {
  constructor(filePath: string) {
    super(`Invalid MDX Frontmatter in file: ${filePath}`, filePath);
    this.name = "MdxParseError";
  }
}

/**
 * Thrown when Frontmatter is not a valid object.
 */
export class MdxFrontmatterError extends MdxLoaderError {
  constructor(filePath: string) {
    super(`MDX Frontmatter must be an object: ${filePath}`, filePath);
    this.name = "MdxFrontmatterError";
  }
}

/**
 * Thrown when the requested path is invalid or outside the base directory.
 */
export class InvalidMdxPathError extends MdxLoaderError {
  constructor(filePath: string) {
    super(`Invalid MDX file path: ${filePath}`, filePath);
    this.name = "InvalidMdxPathError";
  }
}

export interface MdxLoaderOptions {
  /**
   * Base directory used to resolve the relative file path.
   * Defaults to the current working directory.
   */
  baseDir?: string;
}

/**
 * Represents an MDX document after Frontmatter extraction.
 */
export interface MdxDocument<
  TFrontmatter extends Record<string, unknown> = Record<string, unknown>,
> {
  frontmatter: TFrontmatter;
  content: string;
}

/**
 * Resolves and validates a relative MDX file path.
 *
 * Absolute paths and paths outside the base directory are rejected.
 */
function resolveMdxPath(
  relativePath: string,
  baseDir: string,
): string {
  if (!relativePath.trim() || path.isAbsolute(relativePath)) {
    throw new InvalidMdxPathError(relativePath);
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
    path.extname(resolvedFilePath).toLowerCase() !== ".mdx"
  ) {
    throw new InvalidMdxPathError(relativePath);
  }

  return resolvedFilePath;
}

/**
 * Loads an MDX file and extracts its Frontmatter and body.
 *
 * This function does not validate Frontmatter against a Zod schema
 * and does not render MDX components.
 *
 * @example
 * const document = await loadMdxFile(
 *   "content/knowledge/vlan-basics.mdx",
 * );
 *
 * console.log(document.frontmatter.title);
 * console.log(document.content);
 */
export async function loadMdxFile<
  TFrontmatter extends Record<string, unknown> = Record<string, unknown>,
>(
  relativePath: string,
  options: MdxLoaderOptions = {},
): Promise<MdxDocument<TFrontmatter>> {
  const baseDir = options.baseDir ?? process.cwd();

  const resolvedFilePath = resolveMdxPath(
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
      throw new MdxFileNotFoundError(relativePath);
    }

    throw new MdxFileReadError(relativePath);
  }

  let parsed: ReturnType<typeof matter>;

  try {
    parsed = matter(fileContent);
  } catch {
    throw new MdxParseError(relativePath);
  }

  const frontmatter: unknown = parsed.data;

  if (
    typeof frontmatter !== "object" ||
    frontmatter === null ||
    Array.isArray(frontmatter)
  ) {
    throw new MdxFrontmatterError(relativePath);
  }

  return {
    frontmatter: frontmatter as TFrontmatter,
    content: parsed.content,
  };
}
