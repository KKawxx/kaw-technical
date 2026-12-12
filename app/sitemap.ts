import type { MetadataRoute } from "next";

import {
  getCachedKnowledge,
  getCachedProjects,
} from "@/lib/content/cached-queries";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];

  const [knowledge, projects] = await Promise.all([
    getCachedKnowledge(),
    getCachedProjects(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl + "/", changeFrequency: "monthly", priority: 1 },
    { url: siteUrl + "/about", changeFrequency: "yearly", priority: 0.7 },
    { url: siteUrl + "/expertise", changeFrequency: "yearly", priority: 0.7 },
    { url: siteUrl + "/knowledge", changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl + "/projects", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/certifications", changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl + "/contact", changeFrequency: "yearly", priority: 0.5 },
  ];

  const knowledgeRoutes: MetadataRoute.Sitemap = knowledge.map((item) => ({
    url: siteUrl + "/knowledge/" + item.frontmatter.slug,
    lastModified: new Date(item.frontmatter.updatedAt + "T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((item) => ({
    url: siteUrl + "/projects/" + item.frontmatter.slug,
    lastModified: new Date(item.frontmatter.updatedAt + "T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: item.frontmatter.featured ? 0.8 : 0.6,
  }));

  return [...staticRoutes, ...knowledgeRoutes, ...projectRoutes];
}
