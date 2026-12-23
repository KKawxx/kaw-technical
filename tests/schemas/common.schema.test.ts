import { describe, expect, it } from "vitest";
import {
  idSchema,
  slugSchema,
  dateSchema,
  urlSchema,
  seoSchema,
} from "@/lib/schemas/common.schema";

describe("Common Schemas", () => {
  describe("idSchema", () => {
    it("accepts a valid ID", () => {
      expect(idSchema.safeParse("profile-main").success).toBe(true);
    });

    it("rejects an empty ID", () => {
      expect(idSchema.safeParse("").success).toBe(false);
    });
  });

  describe("slugSchema", () => {
    it("accepts lowercase kebab-case", () => {
      expect(slugSchema.safeParse("understanding-vlan").success).toBe(true);
    });

    it("rejects uppercase and spaces", () => {
      expect(slugSchema.safeParse("Understanding VLAN").success).toBe(false);
    });
  });

  describe("dateSchema", () => {
    it("accepts year, month, and full date precision", () => {
      expect(dateSchema.safeParse("2022").success).toBe(true);
      expect(dateSchema.safeParse("2026-01").success).toBe(true);
      expect(dateSchema.safeParse("2026-12-12").success).toBe(true);
    });

    it("rejects invalid calendar dates and months", () => {
      expect(dateSchema.safeParse("2026-02-30").success).toBe(false);
      expect(dateSchema.safeParse("2026-13").success).toBe(false);
    });

    it("rejects an incorrect date format", () => {
      expect(dateSchema.safeParse("12/12/2026").success).toBe(false);
      expect(dateSchema.safeParse("2026-1").success).toBe(false);
    });
  });

  describe("urlSchema", () => {
    it("accepts a valid URL", () => {
      expect(urlSchema.safeParse("https://example.com").success).toBe(true);
    });

    it("rejects an invalid URL", () => {
      expect(urlSchema.safeParse("not-a-url").success).toBe(false);
    });
  });

  describe("seoSchema", () => {
    it("accepts valid SEO metadata", () => {
      const result = seoSchema.safeParse({
        title: "Understanding VLAN",
        description: "Introduction to VLAN concepts",
      });

      expect(result.success).toBe(true);

      if (result.success) {
        expect(result.data.noIndex).toBe(false);
      }
    });

    it("rejects missing required fields", () => {
      expect(seoSchema.safeParse({ title: "VLAN" }).success).toBe(false);
    });
  });
});
