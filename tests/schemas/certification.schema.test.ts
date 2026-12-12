import { describe, expect, it } from "vitest";

import {
  certificationStatusSchema,
  courseStatusSchema,
  certificationSchema,
  certificationListSchema,
  trainingSchema,
  trainingListSchema,
  courseSchema,
  courseListSchema,
  achievementSchema,
  achievementListSchema,
} from "@/lib/schemas/certification.schema";

/**
 * Test fixtures
 */
const validCertification = {
  id: "cert-network-fundamentals",
  name: "Network Fundamentals",
  issuer: "Example Organization",
  issueDate: "2026-01-15",
  expirationDate: "2029-01-15",
  credentialId: "CERT-001",
  credentialUrl: "https://example.com/credential",
  image: "/images/certifications/network-fundamentals.png",
  status: "active" as const,
};

const validTraining = {
  id: "training-network-security",
  name: "Network Security Training",
  provider: "Example Academy",
  completionDate: "2026-03-20",
  description: "Introduction to network security.",
  credentialUrl: "https://example.com/training",
};

const validCourse = {
  id: "course-ccna",
  name: "CCNA",
  provider: "Cisco",
  status: "in-progress" as const,
  startDate: "2026-12-01",
  completionDate: null,
  url: "https://example.com/course",
};

const validAchievement = {
  id: "achievement-network-project",
  title: "Network Project Completion",
  issuer: "Example Organization",
  date: "2026-06-15",
  description: "Completed a network infrastructure project.",
  image: "/images/achievements/network-project.png",
  url: "https://example.com/achievement",
};

/**
 * 1. Certification Status
 */
describe("certificationStatusSchema", () => {
  it("accepts all valid certification statuses", () => {
    const statuses = ["active", "expired", "no-expiration"];

    for (const status of statuses) {
      expect(certificationStatusSchema.safeParse(status).success).toBe(true);
    }
  });

  it("rejects an unsupported status", () => {
    expect(certificationStatusSchema.safeParse("pending").success).toBe(false);
  });
});

/**
 * 2. Course Status
 */
describe("courseStatusSchema", () => {
  it("accepts all valid course statuses", () => {
    const statuses = ["planned", "in-progress", "completed"];

    for (const status of statuses) {
      expect(courseStatusSchema.safeParse(status).success).toBe(true);
    }
  });

  it("rejects an unsupported status", () => {
    expect(courseStatusSchema.safeParse("cancelled").success).toBe(false);
  });
});

/**
 * 3. Certification Schema
 */
describe("certificationSchema", () => {
  it("accepts a complete valid certification", () => {
    expect(certificationSchema.safeParse(validCertification).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    const certification = {
      id: "cert-network-fundamentals",
      name: "Network Fundamentals",
      issuer: "Example Organization",
      issueDate: "2026-01-15",
      status: "no-expiration",
    };

    expect(certificationSchema.safeParse(certification).success).toBe(true);
  });

  it("accepts null for nullable fields", () => {
    const certification = {
      ...validCertification,
      expirationDate: null,
      credentialId: null,
      credentialUrl: null,
      image: null,
    };

    expect(certificationSchema.safeParse(certification).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { issuer, ...certification } = validCertification;

    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });

  it("rejects an invalid issueDate", () => {
    const certification = {
      ...validCertification,
      issueDate: "2026-02-30",
    };

    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });

  it("rejects an invalid expirationDate", () => {
    const certification = {
      ...validCertification,
      expirationDate: "2026-02-30",
    };

    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });

  it("rejects an invalid credential URL", () => {
    const certification = {
      ...validCertification,
      credentialUrl: "not-a-url",
    };

    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });

  it("rejects an unsupported certification status", () => {
    const certification = {
      ...validCertification,
      status: "pending",
    };

    expect(certificationSchema.safeParse(certification).success).toBe(false);
  });
});

/**
 * 4. Certification Collection
 */
describe("certificationListSchema", () => {
  it("accepts a list with unique IDs", () => {
    expect(
      certificationListSchema.safeParse([validCertification]).success,
    ).toBe(true);
  });

  it("accepts an empty collection", () => {
    expect(certificationListSchema.safeParse([]).success).toBe(true);
  });

  it("rejects duplicate certification IDs", () => {
    const duplicate = {
      ...validCertification,
      name: "Another Certification",
    };

    expect(
      certificationListSchema.safeParse([
        validCertification,
        duplicate,
      ]).success,
    ).toBe(false);
  });
});

/**
 * 5. Training Schema
 */
describe("trainingSchema", () => {
  it("accepts a complete valid training record", () => {
    expect(trainingSchema.safeParse(validTraining).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    const training = {
      id: "training-network-security",
      name: "Network Security Training",
      provider: "Example Academy",
    };

    expect(trainingSchema.safeParse(training).success).toBe(true);
  });

  it("accepts null completionDate and credentialUrl", () => {
    const training = {
      ...validTraining,
      completionDate: null,
      credentialUrl: null,
    };

    expect(trainingSchema.safeParse(training).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { provider, ...training } = validTraining;

    expect(trainingSchema.safeParse(training).success).toBe(false);
  });

  it("rejects an invalid completionDate", () => {
    const training = {
      ...validTraining,
      completionDate: "2026-02-30",
    };

    expect(trainingSchema.safeParse(training).success).toBe(false);
  });

  it("rejects an invalid credentialUrl", () => {
    const training = {
      ...validTraining,
      credentialUrl: "not-a-url",
    };

    expect(trainingSchema.safeParse(training).success).toBe(false);
  });
});

/**
 * 6. Training Collection
 */
describe("trainingListSchema", () => {
  it("accepts a list with unique IDs", () => {
    expect(trainingListSchema.safeParse([validTraining]).success).toBe(true);
  });

  it("rejects duplicate training IDs", () => {
    const duplicate = {
      ...validTraining,
      name: "Another Training",
    };

    expect(
      trainingListSchema.safeParse([validTraining, duplicate]).success,
    ).toBe(false);
  });
});

/**
 * 7. Course Schema
 */
describe("courseSchema", () => {
  it("accepts a complete valid course", () => {
    expect(courseSchema.safeParse(validCourse).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    const course = {
      id: "course-ccna",
      name: "CCNA",
      provider: "Cisco",
      status: "planned",
    };

    expect(courseSchema.safeParse(course).success).toBe(true);
  });

  it("accepts null dates and URL", () => {
    const course = {
      ...validCourse,
      startDate: null,
      completionDate: null,
      url: null,
    };

    expect(courseSchema.safeParse(course).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { name, ...course } = validCourse;

    expect(courseSchema.safeParse(course).success).toBe(false);
  });

  it("rejects an unsupported course status", () => {
    const course = {
      ...validCourse,
      status: "cancelled",
    };

    expect(courseSchema.safeParse(course).success).toBe(false);
  });

  it("rejects an invalid startDate", () => {
    const course = {
      ...validCourse,
      startDate: "2026-02-30",
    };

    expect(courseSchema.safeParse(course).success).toBe(false);
  });

  it("rejects an invalid URL", () => {
    const course = {
      ...validCourse,
      url: "not-a-url",
    };

    expect(courseSchema.safeParse(course).success).toBe(false);
  });
});

/**
 * 8. Course Collection
 */
describe("courseListSchema", () => {
  it("accepts a list with unique IDs", () => {
    expect(courseListSchema.safeParse([validCourse]).success).toBe(true);
  });

  it("rejects duplicate course IDs", () => {
    const duplicate = {
      ...validCourse,
      name: "Another Course",
    };

    expect(
      courseListSchema.safeParse([validCourse, duplicate]).success,
    ).toBe(false);
  });
});

/**
 * 9. Achievement Schema
 */
describe("achievementSchema", () => {
  it("accepts a complete valid achievement", () => {
    expect(achievementSchema.safeParse(validAchievement).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    const achievement = {
      id: "achievement-network-project",
      title: "Network Project Completion",
      date: "2026-06-15",
    };

    expect(achievementSchema.safeParse(achievement).success).toBe(true);
  });

  it("accepts null for nullable fields", () => {
    const achievement = {
      ...validAchievement,
      image: null,
      url: null,
    };

    expect(achievementSchema.safeParse(achievement).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { date, ...achievement } = validAchievement;

    expect(achievementSchema.safeParse(achievement).success).toBe(false);
  });

  it("rejects an invalid date", () => {
    const achievement = {
      ...validAchievement,
      date: "2026-02-30",
    };

    expect(achievementSchema.safeParse(achievement).success).toBe(false);
  });

  it("rejects an invalid URL", () => {
    const achievement = {
      ...validAchievement,
      url: "not-a-url",
    };

    expect(achievementSchema.safeParse(achievement).success).toBe(false);
  });
});

/**
 * 10. Achievement Collection
 */
describe("achievementListSchema", () => {
  it("accepts a list with unique IDs", () => {
    expect(achievementListSchema.safeParse([validAchievement]).success).toBe(
      true,
    );
  });

  it("rejects duplicate achievement IDs", () => {
    const duplicate = {
      ...validAchievement,
      title: "Another Achievement",
    };

    expect(
      achievementListSchema.safeParse([
        validAchievement,
        duplicate,
      ]).success,
    ).toBe(false);
  });
});