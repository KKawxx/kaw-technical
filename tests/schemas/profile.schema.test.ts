import { describe, expect, it } from "vitest";

import {
  socialLinkSchema,
  personalProfileSchema,
  experienceSchema,
  experienceListSchema,
  educationSchema,
  educationListSchema,
  careerInterestsSchema,
} from "@/lib/schemas/profile.schema";

/**
 * Test fixtures
 */
const validPersonalProfile = {
  id: "profile-main",
  name: "Saharat Yaikamuk",
  displayName: "Kaw",
  headline: "Network Engineer",
  introduction: "Interested in network engineering and infrastructure.",
  location: "Bangkok, Thailand",
  email: "kaw@example.com",
  avatar: "/images/profile/avatar.webp",
  resume: "/files/resume.pdf",
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/example",
    },
  ],
  updatedAt: "2026-12-12",
};

const validCurrentExperience = {
  id: "experience-current",
  company: "Example Company",
  position: "Network Engineer",
  department: "System Integration",
  employmentType: "Full-time",
  location: "Bangkok, Thailand",
  startDate: "2026-12-01",
  endDate: null,
  current: true,
  summary: "Working on network infrastructure projects.",
  responsibilities: ["Configure network devices"],
  technologies: ["Cisco", "Fortinet"],
  achievements: ["Completed network deployment"],
};

const validPreviousExperience = {
  ...validCurrentExperience,
  id: "experience-previous",
  company: "Previous Company",
  startDate: "2025-01-01",
  endDate: "2025-12-31",
  current: false,
};

const validEducation = {
  id: "education-mfu",
  institution: "Mae Fah Luang University",
  degree: "Bachelor's Degree",
  major: "Computer Engineering",
  startDate: "2022-08-01",
  endDate: "2026-05-31",
  gpax: 3.42,
  description: "Computer Engineering program.",
  achievements: ["Graduated"],
};

const validCareerInterests = {
  interests: ["Network Engineering", "Network Security"],
  careerGoals: ["Become a System Integration Engineer"],
  currentFocus: ["Cisco Networking", "Firewall"],
};

/**
 * 1. Social Link Schema
 */
describe("socialLinkSchema", () => {
  it("accepts a valid social link", () => {
    expect(socialLinkSchema.safeParse({
      platform: "GitHub",
      url: "https://github.com/example",
    }).success).toBe(true);
  });

  it("rejects an empty platform", () => {
    expect(socialLinkSchema.safeParse({
      platform: "",
      url: "https://github.com/example",
    }).success).toBe(false);
  });

  it("rejects an invalid URL", () => {
    expect(socialLinkSchema.safeParse({
      platform: "GitHub",
      url: "not-a-url",
    }).success).toBe(false);
  });
});

/**
 * 2. Personal Profile Schema
 */
describe("personalProfileSchema", () => {
  it("accepts a complete valid profile", () => {
    expect(personalProfileSchema.safeParse(validPersonalProfile).success).toBe(
      true,
    );
  });

  it("accepts optional fields when omitted", () => {
    const profile = {
      id: "profile-main",
      name: "Saharat Yaikamuk",
      displayName: "Kaw",
      headline: "Network Engineer",
      introduction: "Interested in network engineering.",
      updatedAt: "2026-12-12",
    };

    expect(personalProfileSchema.safeParse(profile).success).toBe(true);
  });

  it("accepts null for nullable fields", () => {
    const profile = {
      ...validPersonalProfile,
      email: null,
      avatar: null,
      resume: null,
    };

    expect(personalProfileSchema.safeParse(profile).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { name, ...profile } = validPersonalProfile;

    expect(personalProfileSchema.safeParse(profile).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const profile = {
      ...validPersonalProfile,
      email: "invalid-email",
    };

    expect(personalProfileSchema.safeParse(profile).success).toBe(false);
  });

  it("rejects an invalid updatedAt date", () => {
    const profile = {
      ...validPersonalProfile,
      updatedAt: "2026-02-30",
    };

    expect(personalProfileSchema.safeParse(profile).success).toBe(false);
  });
});

/**
 * 3. Experience Schema
 */
describe("experienceSchema", () => {
  it("accepts a valid current experience", () => {
    expect(
      experienceSchema.safeParse(validCurrentExperience).success,
    ).toBe(true);
  });

  it("accepts a valid previous experience", () => {
    expect(
      experienceSchema.safeParse(validPreviousExperience).success,
    ).toBe(true);
  });

  it("rejects a current experience with an endDate", () => {
    const experience = {
      ...validCurrentExperience,
      endDate: "2026-12-12",
    };

    expect(experienceSchema.safeParse(experience).success).toBe(false);
  });

  it("rejects a previous experience without an endDate", () => {
    const experience = {
      ...validPreviousExperience,
      endDate: null,
    };

    expect(experienceSchema.safeParse(experience).success).toBe(false);
  });

  it("rejects an endDate earlier than startDate", () => {
    const experience = {
      ...validPreviousExperience,
      startDate: "2026-01-01",
      endDate: "2025-12-31",
    };

    expect(experienceSchema.safeParse(experience).success).toBe(false);
  });

  it("rejects missing required fields", () => {
    const { company, ...experience } = validCurrentExperience;

    expect(experienceSchema.safeParse(experience).success).toBe(false);
  });

  it("rejects an invalid startDate", () => {
    const experience = {
      ...validCurrentExperience,
      startDate: "2026-02-30",
    };

    expect(experienceSchema.safeParse(experience).success).toBe(false);
  });
});

/**
 * Experience Collection Schema
 */
describe("experienceListSchema", () => {
  it("accepts a list with one current experience", () => {
    expect(
      experienceListSchema.safeParse([
        validPreviousExperience,
        validCurrentExperience,
      ]).success,
    ).toBe(true);
  });

  it("accepts a list without a current experience", () => {
    expect(
      experienceListSchema.safeParse([
        validPreviousExperience,
      ]).success,
    ).toBe(true);
  });

  it("rejects more than one current experience", () => {
    const secondCurrentExperience = {
      ...validCurrentExperience,
      id: "experience-another-current",
      company: "Another Company",
    };

    expect(
      experienceListSchema.safeParse([
        validCurrentExperience,
        secondCurrentExperience,
      ]).success,
    ).toBe(false);
  });

  it("rejects duplicate experience IDs", () => {
    const duplicateExperience = {
      ...validPreviousExperience,
      id: validCurrentExperience.id,
    };

    expect(
      experienceListSchema.safeParse([
        validCurrentExperience,
        duplicateExperience,
      ]).success,
    ).toBe(false);
  });
});

/**
 * 4. Education Schema
 */
describe("educationSchema", () => {
  it("accepts a valid education record", () => {
    expect(educationSchema.safeParse(validEducation).success).toBe(true);
  });

  it("accepts null GPAX", () => {
    const education = {
      ...validEducation,
      gpax: null,
    };

    expect(educationSchema.safeParse(education).success).toBe(true);
  });

  it("accepts omitted optional fields", () => {
    const education = {
      id: "education-mfu",
      institution: "Mae Fah Luang University",
      degree: "Bachelor's Degree",
      major: "Computer Engineering",
      startDate: "2022-08-01",
      endDate: "2026-05-31",
    };

    expect(educationSchema.safeParse(education).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { institution, ...education } = validEducation;

    expect(educationSchema.safeParse(education).success).toBe(false);
  });

  it("rejects an invalid date", () => {
    const education = {
      ...validEducation,
      startDate: "2022-02-30",
    };

    expect(educationSchema.safeParse(education).success).toBe(false);
  });
});

/**
 * Education Collection Schema
 */
describe("educationListSchema", () => {
  it("accepts a list with unique IDs", () => {
    expect(
      educationListSchema.safeParse([validEducation]).success,
    ).toBe(true);
  });

  it("rejects duplicate education IDs", () => {
    const duplicateEducation = {
      ...validEducation,
    };

    expect(
      educationListSchema.safeParse([
        validEducation,
        duplicateEducation,
      ]).success,
    ).toBe(false);
  });
});

/**
 * 5. Career Interests Schema
 */
describe("careerInterestsSchema", () => {
  it("accepts valid career interests", () => {
    expect(
      careerInterestsSchema.safeParse(validCareerInterests).success,
    ).toBe(true);
  });

  it("accepts empty arrays", () => {
    const interests = {
      interests: [],
      careerGoals: [],
      currentFocus: [],
    };

    expect(careerInterestsSchema.safeParse(interests).success).toBe(true);
  });

  it("rejects missing required arrays", () => {
    const interests = {
      interests: ["Network Engineering"],
      careerGoals: ["Become a Network Engineer"],
    };

    expect(careerInterestsSchema.safeParse(interests).success).toBe(false);
  });

  it("rejects empty strings inside arrays", () => {
    const interests = {
      ...validCareerInterests,
      interests: ["Network Engineering", ""],
    };

    expect(careerInterestsSchema.safeParse(interests).success).toBe(false);
  });
});