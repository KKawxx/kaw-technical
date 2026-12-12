import {
  getAchievements,
  getCareerInterests,
  getCertifications,
  getCourses,
  getEducation,
  getExperiences,
  getPersonalProfile,
  getPublishedKnowledge,
  getKnowledgeBySlug,
  getRelatedKnowledge,
  getPublishedProjects,
  getProjectBySlug,
  getTrainings,
} from "@/lib/content/query-service";

export async function getCachedPersonalProfile() {
  "use cache";
  return getPersonalProfile();
}

export async function getCachedExperiences() {
  "use cache";
  return getExperiences();
}

export async function getCachedEducation() {
  "use cache";
  return getEducation();
}

export async function getCachedCareerInterests() {
  "use cache";
  return getCareerInterests();
}

export async function getCachedCertifications() {
  "use cache";
  return getCertifications();
}

export async function getCachedTrainings() {
  "use cache";
  return getTrainings();
}

export async function getCachedCourses() {
  "use cache";
  return getCourses();
}

export async function getCachedAchievements() {
  "use cache";
  return getAchievements();
}

export async function getCachedKnowledge() {
  "use cache";
  return getPublishedKnowledge();
}

export async function getCachedKnowledgeBySlug(slug: string) {
  "use cache";
  return getKnowledgeBySlug(slug);
}

export async function getCachedRelatedKnowledge(slug: string) {
  "use cache";
  return getRelatedKnowledge(slug);
}

export async function getCachedProjects() {
  "use cache";
  return getPublishedProjects();
}

export async function getCachedProjectBySlug(slug: string) {
  "use cache";
  return getProjectBySlug(slug);
}
