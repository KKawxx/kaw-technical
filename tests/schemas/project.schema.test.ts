
import { describe, expect, it } from "vitest";

import {
  projectCategorySchema,
  projectStatusSchema,
  projectVisibilitySchema,
  projectImageSchema,
  projectSchema,
  projectListSchema,
} from "@/lib/schemas/project.schema";

/**
 * Test fixture
 */
const validProject = {
  id: "project-network-lab",
  title: "Network Infrastructure Lab",
  slug: "network-infrastructure-lab",
  category: "personal" as const,
  summary: "A personal network infrastructure lab.",
  objective: "Build and test a network environment.",
  technologies: ["Cisco", "Fortinet", "VMware"],
  role: "Designer and Implementer",
  status: "in-progress" as const,
  visibility: "draft" as const,
  images: [
    "/images/projects/network-lab/topology.png",
    "/images/projects/network-lab/dashboard.webp",
  ],
  featured: true,
  startDate: "2026-12-01",
  endDate: null,
  createdAt: "2026-12-01",
  updatedAt: "2026-12-12",
  seo: {
    title: "Network Infrastructure Lab",
    description: "A personal network infrastructure project.",
  },
};

/**
 * 1. Project Category
 */
describe("projectCategorySchema", () => {
  it("accepts personal category", () => {
    expect(projectCategorySchema.safeParse("personal").success).toBe(true);
  });

  it("accepts infrastructure category", () => {
    expect(projectCategorySchema.safeParse("infrastructure").success).toBe(true);
  });

  it("rejects an unsupported category", () => {
    expect(projectCategorySchema.safeParse("commercial").success).toBe(false);
  });
});

/**
 * 2. Project Status
 */
describe("projectStatusSchema", () => {
  it("accepts all valid lifecycle statuses", () => {
    const statuses = [
      "planning",
      "in-progress",
      "completed",
      "archived",
    ];

    for (const status of statuses) {
      expect(projectStatusSchema.safeParse(status).success).toBe(true);
    }
  });

  it("rejects an unsupported status", () => {
    expect(projectStatusSchema.safeParse("published").success).toBe(false);
  });

  it("rejects an empty status", () => {
    expect(projectStatusSchema.safeParse("").success).toBe(false);
  });
});

/**
 * 3. Project Visibility
 */
describe("projectVisibilitySchema", () => {
  it("accepts draft visibility", () => {
    expect(projectVisibilitySchema.safeParse("draft").success).toBe(true);
  });

  it("accepts published visibility", () => {
    expect(projectVisibilitySchema.safeParse("published").success).toBe(true);
  });

  it("rejects unsupported visibility", () => {
    expect(projectVisibilitySchema.safeParse("private").success).toBe(false);
  });

  it("rejects an empty visibility", () => {
    expect(projectVisibilitySchema.safeParse("").success).toBe(false);
  });
});

/**
 * 4. Project Image
 */
describe("projectImageSchema", () => {
  it("accepts a valid image path", () => {
    expect(
      projectImageSchema.safeParse("/images/projects/project.png").success,
    ).toBe(true);
  });

  it("rejects an empty image path", () => {
    expect(projectImageSchema.safeParse("").success).toBe(false);
  });
});

/**
 * 5. Project Schema
 */
describe("projectSchema", () => {
  it("accepts a complete valid project", () => {
    expect(projectSchema.safeParse(validProject).success).toBe(true);
  });

  it("accepts a project without optional dates", () => {
    const {
      startDate,
      endDate,
      ...project
    } = validProject;

    expect(projectSchema.safeParse(project).success).toBe(true);
  });

  it("accepts null startDate and endDate", () => {
    const project = {
      ...validProject,
      startDate: null,
      endDate: null,
    };

    expect(projectSchema.safeParse(project).success).toBe(true);
  });

  it("accepts an infrastructure project", () => {
    const project = {
      ...validProject,
      category: "infrastructure",
    };

    expect(projectSchema.safeParse(project).success).toBe(true);
  });

  it("accepts all lifecycle statuses", () => {
    const statuses = [
      "planning",
      "in-progress",
      "completed",
      "archived",
    ] as const;

    for (const status of statuses) {
      expect(
        projectSchema.safeParse({
          ...validProject,
          status,
        }).success,
      ).toBe(true);
    }
  });

  it("accepts draft visibility", () => {
    expect(
      projectSchema.safeParse({
        ...validProject,
        visibility: "draft",
      }).success,
    ).toBe(true);
  });

  it("accepts published visibility", () => {
    expect(
      projectSchema.safeParse({
        ...validProject,
        visibility: "published",
      }).success,
    ).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { title, ...project } = validProject;

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects missing visibility", () => {
    const { visibility, ...project } = validProject;

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects unsupported visibility", () => {
    const project = {
      ...validProject,
      visibility: "private",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an invalid slug", () => {
    const project = {
      ...validProject,
      slug: "Network Infrastructure Lab",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an unsupported category", () => {
    const project = {
      ...validProject,
      category: "commercial",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an unsupported lifecycle status", () => {
    const project = {
      ...validProject,
      status: "published",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an empty technology entry", () => {
    const project = {
      ...validProject,
      technologies: ["Cisco", ""],
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an empty image path", () => {
    const project = {
      ...validProject,
      images: ["/images/project.png", ""],
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an invalid startDate", () => {
    const project = {
      ...validProject,
      startDate: "2026-02-30",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects an invalid endDate", () => {
    const project = {
      ...validProject,
      endDate: "2026-02-30",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects endDate earlier than startDate", () => {
    const project = {
      ...validProject,
      startDate: "2026-12-10",
      endDate: "2026-12-01",
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("accepts a project without an endDate", () => {
    const {
      endDate,
      ...project
    } = validProject;

    expect(projectSchema.safeParse(project).success).toBe(true);
  });

  it("rejects missing SEO metadata", () => {
    const { seo, ...project } = validProject;

    expect(projectSchema.safeParse(project).success).toBe(false);
  });

  it("rejects invalid SEO metadata", () => {
    const project = {
      ...validProject,
      seo: {
        title: "Network Lab",
      },
    };

    expect(projectSchema.safeParse(project).success).toBe(false);
  });
});

/**
 * 6. Project Collection
 */
describe("projectListSchema", () => {
  it("accepts a list of valid projects", () => {
    const secondProject = {
      ...validProject,
      id: "project-firewall-lab",
      slug: "firewall-lab",
      title: "Firewall Lab",
      visibility: "published" as const,
    };

    expect(
      projectListSchema.safeParse([
        validProject,
        secondProject,
      ]).success,
    ).toBe(true);
  });

  it("accepts an empty project list", () => {
    expect(projectListSchema.safeParse([]).success).toBe(true);
  });

  it("rejects duplicate project IDs", () => {
    const secondProject = {
      ...validProject,
      slug: "another-project",
    };

    expect(
      projectListSchema.safeParse([
        validProject,
        secondProject,
      ]).success,
    ).toBe(false);
  });

  it("rejects duplicate project slugs", () => {
    const secondProject = {
      ...validProject,
      id: "project-another",
    };

    expect(
      projectListSchema.safeParse([
        validProject,
        secondProject,
      ]).success,
    ).toBe(false);
  });

  it("rejects a project with missing visibility in the collection", () => {
    const { visibility, ...projectWithoutVisibility } = validProject;

    expect(
      projectListSchema.safeParse([
        projectWithoutVisibility,
      ]).success,
    ).toBe(false);
  });
});
