
import { describe, expect, it } from "vitest";
import {
  createTagIdsSchema,
  tagCategorySchema,
  tagRegistrySchema,
  tagSchema,
} from "@/lib/schemas/tag.schema";
import { tagRegistry } from "@/config/tags";

describe("tagCategorySchema", () => {
  it.each(["domain", "vendor", "technology", "platform"])(
    "accepts category %s",
    (category) => {
      expect(tagCategorySchema.safeParse(category).success).toBe(true);
    },
  );

  it("rejects an invalid category", () => {
    expect(tagCategorySchema.safeParse("other").success).toBe(false);
  });
});

describe("tagSchema", () => {
  const validTag = {
    id: "networking",
    label: "Networking",
    category: "domain",
  };

  it("accepts a valid tag", () => {
    expect(tagSchema.safeParse(validTag).success).toBe(true);
  });

  it("rejects an invalid ID", () => {
    expect(
      tagSchema.safeParse({ ...validTag, id: "Network Security" }).success,
    ).toBe(false);
  });

  it("rejects an empty label", () => {
    expect(
      tagSchema.safeParse({ ...validTag, label: " " }).success,
    ).toBe(false);
  });

  it("rejects a missing category", () => {
    const { category: _category, ...tag } = validTag;
    expect(tagSchema.safeParse(tag).success).toBe(false);
  });
});

describe("tagRegistrySchema", () => {
  const validTags = [
    { id: "networking", label: "Networking", category: "domain" },
    { id: "cisco", label: "Cisco", category: "vendor" },
  ];

  it("accepts a valid registry", () => {
    expect(tagRegistrySchema.safeParse(validTags).success).toBe(true);
  });

  it("accepts an empty registry", () => {
    expect(tagRegistrySchema.safeParse([]).success).toBe(true);
  });

  it("rejects duplicate IDs", () => {
    const duplicateTags = [
      ...validTags,
      { id: "cisco", label: "Cisco Systems", category: "vendor" },
    ];

    expect(tagRegistrySchema.safeParse(duplicateTags).success).toBe(false);
  });

  it("rejects invalid tags in the registry", () => {
    expect(
      tagRegistrySchema.safeParse([
        { id: "invalid id", label: "Invalid", category: "domain" },
      ]).success,
    ).toBe(false);
  });
});

describe("createTagIdsSchema", () => {
  const schema = createTagIdsSchema(tagRegistry);

  it("accepts IDs that exist in the registry", () => {
    expect(
      schema.safeParse(["networking", "fortinet", "firewall"]).success,
    ).toBe(true);
  });

  it("accepts an empty tag list", () => {
    expect(schema.safeParse([]).success).toBe(true);
  });

  it("rejects an unknown tag ID", () => {
    expect(schema.safeParse(["unknown-tag"]).success).toBe(false);
  });

  it("rejects a malformed tag ID", () => {
    expect(schema.safeParse(["Network Security"]).success).toBe(false);
  });
});

describe("tagRegistry", () => {
  it("contains unique tag IDs", () => {
    const ids = tagRegistry.map((tag) => tag.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contains tags from all four categories", () => {
    const categories = new Set(tagRegistry.map((tag) => tag.category));

    expect(categories).toEqual(
      new Set(["domain", "vendor", "technology", "platform"]),
    );
  });
});
