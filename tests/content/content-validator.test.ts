import { describe, expect, it } from "vitest";

import {
  validateJsonContent,
  validateMdxFrontmatter,
} from "@/lib/content/content-validator";

const validPersonalProfile = {
  id: "profile-001",
  name: "Saharat Yaikamuk",
  displayName: "Kaw",
  headline: "Network Engineer",
  introduction: "Interested in network infrastructure.",
  updatedAt: "2026-12-12",
};

const validTechnicalNotes = {
  id: "knowledge-001",
  title: "Understanding VLAN",
  slug: "understanding-vlan",
  type: "technical-notes",
  summary: "Introduction to VLAN concepts.",
  tags: ["networking", "vlan"],
  status: "published",
  createdAt: "2026-12-01",
  updatedAt: "2026-12-12",
  publishedAt: "2026-12-12",
  featured: false,
  difficulty: "beginner",
  concepts: ["VLAN segmentation"],
  keyPoints: ["VLAN separates broadcast domains"],
};

const validProject = {
  id: "project-001",
  title: "Personal Homelab",
  slug: "personal-homelab",
  category: "personal",
  summary: "A personal infrastructure lab.",
  objective: "Learn infrastructure technologies.",
  technologies: ["Linux", "Virtualization"],
  role: "Developer",
  status: "in-progress",
  visibility: "draft",
  images: [],
  featured: false,
  createdAt: "2026-12-01",
  updatedAt: "2026-12-12",
  seo: {
    title: "Personal Homelab",
    description: "Infrastructure learning project.",
  },
};

describe("validateJsonContent", () => {
  it("validates a valid personal profile", () => {
    const result = validateJsonContent(
      "profile/personal",
      validPersonalProfile,
    );

    expect(result.success).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects an invalid personal profile", () => {
    const result = validateJsonContent("profile/personal", {
      id: "",
    });

    expect(result.success).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("validates an empty experience collection", () => {
    const result = validateJsonContent("profile/experience", []);

    expect(result.success).toBe(true);
  });

  it("rejects duplicate experience IDs", () => {
    const experience = {
      id: "experience-001",
      company: "Example Company",
      position: "Network Engineer",
      startDate: "2026-01-01",
      endDate: null,
      current: true,
      summary: "Network engineering work.",
    };

    const result = validateJsonContent("profile/experience", [
      experience,
      experience,
    ]);

    expect(result.success).toBe(false);
    expect(result.errors.some((error) =>
      error.message.includes("unique"),
    )).toBe(true);
  });

  it("validates an empty education collection", () => {
    const result = validateJsonContent("profile/education", []);

    expect(result.success).toBe(true);
  });

  it("validates career interests", () => {
    const result = validateJsonContent("profile/career-interests", {
      interests: ["Networking"],
      careerGoals: ["Network Engineer"],
      currentFocus: ["Firewall"],
    });

    expect(result.success).toBe(true);
  });

  it("validates an empty certification collection", () => {
    const result = validateJsonContent(
      "certifications/certifications",
      [],
    );

    expect(result.success).toBe(true);
  });

  it("validates an empty training collection", () => {
    const result = validateJsonContent(
      "certifications/training",
      [],
    );

    expect(result.success).toBe(true);
  });

  it("validates an empty course collection", () => {
    const result = validateJsonContent(
      "certifications/courses",
      [],
    );

    expect(result.success).toBe(true);
  });

  it("validates an empty achievement collection", () => {
    const result = validateJsonContent(
      "certifications/achievements",
      [],
    );

    expect(result.success).toBe(true);
  });

  it("returns readable paths for validation errors", () => {
    const result = validateJsonContent("profile/personal", {
      ...validPersonalProfile,
      updatedAt: "2026-02-30",
    });

    expect(result.success).toBe(false);
    expect(result.errors.some((error) =>
      error.path === "updatedAt",
    )).toBe(true);
  });
});

describe("validateMdxFrontmatter - Knowledge", () => {
  it("validates valid technical notes", () => {
    const result = validateMdxFrontmatter(
      "knowledge",
      validTechnicalNotes,
    );

    expect(result.success).toBe(true);
  });

  it("validates valid labs frontmatter", () => {
    const result = validateMdxFrontmatter("knowledge", {
      ...validTechnicalNotes,
      id: "knowledge-lab-001",
      title: "VLAN Lab",
      slug: "vlan-lab",
      type: "labs",
      objective: "Configure VLANs in a lab.",
      environment: {
        platform: "Virtual Lab",
        devices: ["Virtual Switch"],
        software: ["Packet Tracer"],
      },
      verification: ["Verify VLAN membership"],
      results: ["VLANs were configured successfully"],
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unknown Knowledge type", () => {
    const result = validateMdxFrontmatter("knowledge", {
      ...validTechnicalNotes,
      type: "unknown",
    });

    expect(result.success).toBe(false);
    expect(result.errors[0].path).toBe("type");
  });

  it("rejects unknown tag IDs", () => {
    const result = validateMdxFrontmatter("knowledge", {
      ...validTechnicalNotes,
      tags: ["networking", "unknown-tag"],
    });

    expect(result.success).toBe(false);
    expect(result.errors.some((error) =>
      error.message.includes("Unknown tag ID"),
    )).toBe(true);
  });

  it("rejects published content without publishedAt", () => {
    const result = validateMdxFrontmatter("knowledge", {
      ...validTechnicalNotes,
      publishedAt: null,
    });

    expect(result.success).toBe(false);
    expect(result.errors.some((error) =>
      error.path === "publishedAt",
    )).toBe(true);
  });

  it("rejects draft content with a publishedAt date", () => {
    const result = validateMdxFrontmatter("knowledge", {
      ...validTechnicalNotes,
      status: "draft",
      publishedAt: "2026-12-12",
    });

    expect(result.success).toBe(false);
  });

  it("rejects missing Knowledge type", () => {
    const result = validateMdxFrontmatter("knowledge", {
      id: "knowledge-001",
    });

    expect(result.success).toBe(false);
    expect(result.errors[0].path).toBe("type");
  });
});

describe("validateMdxFrontmatter - Project", () => {
  it("validates a draft project", () => {
    const result = validateMdxFrontmatter("project", validProject);

    expect(result.success).toBe(true);
  });

  it("validates a published project", () => {
    const result = validateMdxFrontmatter("project", {
      ...validProject,
      visibility: "published",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid project visibility", () => {
    const result = validateMdxFrontmatter("project", {
      ...validProject,
      visibility: "private",
    });

    expect(result.success).toBe(false);
    expect(result.errors.some((error) =>
      error.path === "visibility",
    )).toBe(true);
  });

  it("keeps lifecycle status independent from visibility", () => {
    const result = validateMdxFrontmatter("project", {
      ...validProject,
      status: "completed",
      visibility: "draft",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid project dates", () => {
    const result = validateMdxFrontmatter("project", {
      ...validProject,
      startDate: "2026-12-20",
      endDate: "2026-12-01",
    });

    expect(result.success).toBe(false);
  });
});
