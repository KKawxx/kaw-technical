import {
  getPublishedKnowledge,
  getKnowledgeBySlug,
  getRelatedKnowledge,
  getPublishedProjects,
  getProjectBySlug,
} from "@/lib/content/query-service";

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
