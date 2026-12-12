import { describe, expect, it } from "vitest";

import {
  validateMdx,
} from "@/lib/mdx/mdx-renderer";

import {
  MdxSecurityError,
} from "@/lib/mdx/mdx-errors";

describe("MDX Renderer", () => {
  it("accepts valid Markdown source", () => {
    expect(() => validateMdx("# Network Engineering")).not.toThrow();
  });

  it("throws a typed error for unsafe source", () => {
    expect(() => validateMdx("{process.env.SECRET}"))
      .toThrow(MdxSecurityError);
  });

  it("accepts fenced Cisco configuration", () => {
    expect(() =>
      validateMdx(
        "```text\nshow vlan brief\n```",
      ),
    ).not.toThrow();
  });
});
