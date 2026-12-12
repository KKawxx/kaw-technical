import { describe, expect, it } from "vitest";

import {
  knowledgeTypeSchema,
  knowledgeStatusSchema,
  knowledgeDifficultySchema,
  knowledgeBaseSchema,
  labEnvironmentSchema,
  technicalNotesSchema,
  labsSchema,
  troubleshootingSchema,
  technicalGuidesSchema,
  knowledgeSchema,
} from "@/lib/schemas/knowledge.schema";

/**
 * Shared test fixture
 */
const validMetadata = {
  id: "knowledge-vlan",
  title: "Understanding VLAN",
  slug: "understanding-vlan",
  summary: "Introduction to VLAN concepts and configuration.",
  tags: ["networking", "cisco"],
  status: "published" as const,
  createdAt: "2026-12-01",
  updatedAt: "2026-12-12",
  publishedAt: "2026-12-12",
  featured: false,
  difficulty: "beginner" as const,
};

const validDraftMetadata = {
  ...validMetadata,
  status: "draft" as const,
  publishedAt: null,
};

const validTechnicalNotes = {
  ...validMetadata,
  type: "technical-notes" as const,
  concepts: ["VLAN separates broadcast domains"],
  keyPoints: ["Each VLAN creates a separate broadcast domain"],
  references: [
    {
      title: "Cisco VLAN Documentation",
      url: "https://example.com/vlan",
    },
  ],
};

const validLabs = {
  ...validMetadata,
  type: "labs" as const,
  objective: "Configure VLANs in a lab environment.",
  environment: {
    platform: "Cisco Packet Tracer",
    devices: ["Cisco Switch 2960"],
    software: ["Cisco Packet Tracer"],
  },
  requirements: ["Basic networking knowledge"],
  topology: "/images/labs/vlan-topology.png",
  configuration: "Configure VLAN 10 and VLAN 20.",
  verification: ["Verify VLAN assignments"],
  results: ["Devices in separate VLANs are isolated"],
  lessonsLearned: ["Understand VLAN segmentation"],
};

const validTroubleshooting = {
  ...validMetadata,
  type: "troubleshooting" as const,
  problem: "Devices cannot communicate across VLANs.",
  rootCause: "Inter-VLAN routing is not configured.",
  symptoms: ["Devices in different VLANs cannot communicate"],
  investigation: ["Check VLAN assignments", "Check routing configuration"],
  solution: ["Configure router-on-a-stick"],
  verification: ["Verify connectivity using ping"],
  prevention: ["Document VLAN and routing configurations"],
};

const validTechnicalGuides = {
  ...validMetadata,
  type: "technical-guides" as const,
  objective: "Learn how to configure VLANs.",
  prerequisites: ["Basic networking knowledge"],
  procedure: "Create VLANs and assign switch ports.",
  expectedResult: "Devices are assigned to their respective VLANs.",
  notes: ["Verify port assignments after configuration"],
  references: [
    {
      title: "VLAN Configuration Guide",
      url: "https://example.com/guide",
    },
  ],
};

/**
 * 1. Knowledge Enums
 */
describe("Knowledge Enums", () => {
  it("accepts valid knowledge types", () => {
    expect(knowledgeTypeSchema.safeParse("technical-notes").success).toBe(true);
    expect(knowledgeTypeSchema.safeParse("labs").success).toBe(true);
    expect(knowledgeTypeSchema.safeParse("troubleshooting").success).toBe(true);
    expect(knowledgeTypeSchema.safeParse("technical-guides").success).toBe(true);
  });

  it("rejects an unsupported knowledge type", () => {
    expect(knowledgeTypeSchema.safeParse("articles").success).toBe(false);
  });

  it("accepts valid publication statuses", () => {
    expect(knowledgeStatusSchema.safeParse("draft").success).toBe(true);
    expect(knowledgeStatusSchema.safeParse("published").success).toBe(true);
  });

  it("rejects an unsupported publication status", () => {
    expect(knowledgeStatusSchema.safeParse("archived").success).toBe(false);
  });

  it("accepts valid difficulty levels", () => {
    expect(knowledgeDifficultySchema.safeParse("beginner").success).toBe(true);
    expect(knowledgeDifficultySchema.safeParse("intermediate").success).toBe(true);
    expect(knowledgeDifficultySchema.safeParse("advanced").success).toBe(true);
  });

  it("rejects an unsupported difficulty level", () => {
    expect(knowledgeDifficultySchema.safeParse("expert").success).toBe(false);
  });
});

/**
 * 2. Common Metadata
 */
describe("knowledgeBaseSchema", () => {
  it("accepts valid knowledge metadata", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
    }).success).toBe(true);
  });

  it("accepts null coverImage", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
      coverImage: null,
    }).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
    }).success).toBe(true);
  });

  it("accepts valid SEO metadata", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
      seo: {
        title: "VLAN Guide",
        description: "Learn VLAN concepts",
      },
    }).success).toBe(true);
  });

  it("rejects missing required metadata", () => {
    const { title, ...metadata } = validMetadata;

    expect(knowledgeBaseSchema.safeParse({
      ...metadata,
      type: "technical-notes",
    }).success).toBe(false);
  });

  it("rejects an invalid slug", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
      slug: "Understanding VLAN",
    }).success).toBe(false);
  });

  it("rejects an invalid date", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
      createdAt: "2026-02-30",
    }).success).toBe(false);
  });

  it("rejects an empty tag", () => {
    expect(knowledgeBaseSchema.safeParse({
      ...validMetadata,
      type: "technical-notes",
      tags: ["networking", ""],
    }).success).toBe(false);
  });
});

/**
 * 3. Publication Status
 */
describe("Knowledge Publication Status", () => {
  it("accepts a draft with publishedAt set to null", () => {
    expect(technicalNotesSchema.safeParse({
      ...validDraftMetadata,
      type: "technical-notes",
      concepts: ["VLAN"],
      keyPoints: ["Broadcast domain separation"],
    }).success).toBe(true);
  });

  it("rejects a draft with a publishedAt date", () => {
    expect(technicalNotesSchema.safeParse({
      ...validTechnicalNotes,
      status: "draft",
      publishedAt: "2026-12-12",
    }).success).toBe(false);
  });

  it("accepts published content with a valid publishedAt", () => {
    expect(technicalNotesSchema.safeParse(validTechnicalNotes).success).toBe(true);
  });

  it("rejects published content with publishedAt set to null", () => {
    expect(technicalNotesSchema.safeParse({
      ...validTechnicalNotes,
      publishedAt: null,
    }).success).toBe(false);
  });
});

/**
 * 4. Technical Notes
 */
describe("technicalNotesSchema", () => {
  it("accepts valid technical notes", () => {
    expect(technicalNotesSchema.safeParse(validTechnicalNotes).success).toBe(true);
  });

  it("accepts technical notes without optional references", () => {
    const { references, ...notes } = validTechnicalNotes;

    expect(technicalNotesSchema.safeParse(notes).success).toBe(true);
  });

  it("rejects missing concepts", () => {
    const { concepts, ...notes } = validTechnicalNotes;

    expect(technicalNotesSchema.safeParse(notes).success).toBe(false);
  });

  it("rejects missing keyPoints", () => {
    const { keyPoints, ...notes } = validTechnicalNotes;

    expect(technicalNotesSchema.safeParse(notes).success).toBe(false);
  });
});

/**
 * 5. Lab Environment and Labs
 */
describe("labEnvironmentSchema", () => {
  it("accepts a valid lab environment", () => {
    expect(labEnvironmentSchema.safeParse({
      platform: "Cisco Packet Tracer",
      devices: ["Cisco Switch"],
      software: ["Packet Tracer"],
    }).success).toBe(true);
  });

  it("rejects missing platform", () => {
    expect(labEnvironmentSchema.safeParse({
      devices: ["Cisco Switch"],
      software: ["Packet Tracer"],
    }).success).toBe(false);
  });
});

describe("labsSchema", () => {
  it("accepts valid lab content", () => {
    expect(labsSchema.safeParse(validLabs).success).toBe(true);
  });

  it("accepts labs without optional fields", () => {
    const {
      requirements,
      topology,
      configuration,
      lessonsLearned,
      ...labs
    } = validLabs;

    expect(labsSchema.safeParse(labs).success).toBe(true);
  });

  it("rejects missing environment", () => {
    const { environment, ...labs } = validLabs;

    expect(labsSchema.safeParse(labs).success).toBe(false);
  });

  it("rejects missing verification", () => {
    const { verification, ...labs } = validLabs;

    expect(labsSchema.safeParse(labs).success).toBe(false);
  });

  it("rejects missing results", () => {
    const { results, ...labs } = validLabs;

    expect(labsSchema.safeParse(labs).success).toBe(false);
  });
});

/**
 * 6. Troubleshooting
 */
describe("troubleshootingSchema", () => {
  it("accepts valid troubleshooting content", () => {
    expect(
      troubleshootingSchema.safeParse(validTroubleshooting).success,
    ).toBe(true);
  });

  it("accepts troubleshooting without optional prevention", () => {
    const { prevention, ...troubleshooting } = validTroubleshooting;

    expect(
      troubleshootingSchema.safeParse(troubleshooting).success,
    ).toBe(true);
  });

  it("rejects missing problem", () => {
    const { problem, ...troubleshooting } = validTroubleshooting;

    expect(
      troubleshootingSchema.safeParse(troubleshooting).success,
    ).toBe(false);
  });

  it("rejects missing rootCause", () => {
    const { rootCause, ...troubleshooting } = validTroubleshooting;

    expect(
      troubleshootingSchema.safeParse(troubleshooting).success,
    ).toBe(false);
  });

  it("rejects missing investigation", () => {
    const { investigation, ...troubleshooting } = validTroubleshooting;

    expect(
      troubleshootingSchema.safeParse(troubleshooting).success,
    ).toBe(false);
  });
});

/**
 * 7. Technical Guides
 */
describe("technicalGuidesSchema", () => {
  it("accepts valid technical guides", () => {
    expect(
      technicalGuidesSchema.safeParse(validTechnicalGuides).success,
    ).toBe(true);
  });

  it("accepts guides without optional notes and references", () => {
    const { notes, references, ...guides } = validTechnicalGuides;

    expect(technicalGuidesSchema.safeParse(guides).success).toBe(true);
  });

  it("rejects missing prerequisites", () => {
    const { prerequisites, ...guides } = validTechnicalGuides;

    expect(technicalGuidesSchema.safeParse(guides).success).toBe(false);
  });

  it("rejects missing procedure", () => {
    const { procedure, ...guides } = validTechnicalGuides;

    expect(technicalGuidesSchema.safeParse(guides).success).toBe(false);
  });

  it("rejects missing expectedResult", () => {
    const { expectedResult, ...guides } = validTechnicalGuides;

    expect(technicalGuidesSchema.safeParse(guides).success).toBe(false);
  });
});

/**
 * 8. Knowledge Union
 */
describe("knowledgeSchema", () => {
  it("accepts technical notes", () => {
    expect(knowledgeSchema.safeParse(validTechnicalNotes).success).toBe(true);
  });

  it("accepts labs", () => {
    expect(knowledgeSchema.safeParse(validLabs).success).toBe(true);
  });

  it("accepts troubleshooting content", () => {
    expect(knowledgeSchema.safeParse(validTroubleshooting).success).toBe(true);
  });

  it("accepts technical guides", () => {
    expect(knowledgeSchema.safeParse(validTechnicalGuides).success).toBe(true);
  });

  it("rejects a mismatched content type", () => {
    expect(knowledgeSchema.safeParse({
      ...validTechnicalNotes,
      type: "labs",
    }).success).toBe(false);
  });
});