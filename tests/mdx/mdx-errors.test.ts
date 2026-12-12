import { describe, expect, it } from "vitest";

import {
  MdxRenderingError,
  MdxSecurityError,
} from "@/lib/mdx/mdx-errors";

describe("MDX Rendering Errors", () => {
  it("creates a rendering error", () => {
    const error = new MdxRenderingError("Rendering failed");

    expect(error.name).toBe("MdxRenderingError");
    expect(error.message).toBe("Rendering failed");
  });

  it("creates a security error with violations", () => {
    const error = new MdxSecurityError([
      "JSX is not allowed.",
      "Expressions are not allowed.",
    ]);

    expect(error.name).toBe("MdxSecurityError");
    expect(error.violations).toHaveLength(2);
    expect(error.message).toContain("JSX is not allowed.");
  });
});
