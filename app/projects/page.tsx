import type { Metadata } from "next";

import { getCachedProjects } from "@/lib/content/cached-queries";
import { ContentCard } from "@/components/content/content-card";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected infrastructure, network engineering, and technical projects.",
};

const categories = [
  { value: "all", label: "All projects" },
  { value: "personal", label: "Personal" },
  { value: "infrastructure", label: "Infrastructure" },
];

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const allItems = await getCachedProjects();

  const selectedCategory = categories.some(
    (category) => category.value === params.category,
  ) ? params.category : "all";

  const items = selectedCategory === "all"
    ? allItems
    : allItems.filter(
        (item) => item.frontmatter.category === selectedCategory,
      );

  return (
    <PageShell
      eyebrow="SELECTED WORK / 02"
      title="Projects"
      description="Practical experiments, infrastructure builds, and technical work."
    >
      <nav className="filter-list" aria-label="Project categories">
        {categories.map((category) => (
          <a
            key={category.value}
            href={
              category.value === "all"
                ? "/projects"
                : `/projects?category=${category.value}`
            }
            className={
              selectedCategory === category.value
                ? "filter-item active"
                : "filter-item"
            }
            aria-current={
              selectedCategory === category.value ? "page" : undefined
            }
          >
            {category.label}
          </a>
        ))}
      </nav>

      {items.length > 0 ? (
        <div className="content-grid">
          {items.map((item) => (
            <ContentCard
              key={item.frontmatter.id}
              href={`/projects/${item.frontmatter.slug}`}
              eyebrow={item.frontmatter.category}
              title={item.frontmatter.title}
              description={item.frontmatter.summary}
              date={item.frontmatter.updatedAt}
              tags={item.frontmatter.technologies}
            />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <h2>No published projects yet</h2>
          <p>
            Projects will appear here after an MDX project
            has been published.
          </p>
        </div>
      )}
    </PageShell>
  );
}
