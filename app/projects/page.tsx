import type { Metadata } from "next";
import Link from "next/link";

import { ContentCard } from "@/components/content/content-card";
import { PageShell } from "@/components/layout/page-shell";
import { getCachedProjects } from "@/lib/content/cached-queries";
import { NetworkVerificationLab } from "@/components/interactive/network-verification-lab";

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
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const allItems = await getCachedProjects();

  const selectedCategory = categories.some((category) => category.value === params.category)
    ? params.category ?? "all"
    : "all";
  const query = (params.q ?? "").trim().slice(0, 100).toLowerCase();

  const items = allItems.filter((item) => {
    const data = item.frontmatter;
    const categoryMatch = selectedCategory === "all" || data.category === selectedCategory;
    const searchText = [
      data.title,
      data.summary,
      data.objective,
      data.role,
      data.technologies.join(" "),
      item.content,
    ].join(" ").toLowerCase();

    return categoryMatch && (!query || searchText.includes(query));
  });

  function filterHref(category: string) {
    const search = new URLSearchParams();
    if (category !== "all") search.set("category", category);
    if (query) search.set("q", query);
    const suffix = search.toString();
    return suffix ? "/projects?" + suffix : "/projects";
  }

  return (
    <PageShell
      eyebrow="SELECTED WORK / 02"
      title="Projects"
      description="Engineering case files documenting objectives, implementation, and verification where those details are ready to share."
    >
      <NetworkVerificationLab />

      <form className="content-search" action="/projects" method="get">
        <label htmlFor="project-search">Search projects</label>
        <div className="content-search-controls">
          <input
            id="project-search"
            type="search"
            name="q"
            placeholder="Search title, objective, technology, or project notes"
            defaultValue={params.q ?? ""}
          />
          <button className="button-primary" type="submit">Search</button>
        </div>
      </form>

      <nav className="filter-list" aria-label="Project categories">
        {categories.map((category) => (
          <Link
            key={category.value}
            href={filterHref(category.value)}
            className={selectedCategory === category.value ? "filter-item active" : "filter-item"}
            aria-current={selectedCategory === category.value ? "page" : undefined}
          >
            {category.label}
          </Link>
        ))}
      </nav>

      <div className="listing-status" aria-live="polite">
        <span>{items.length} {items.length === 1 ? "project" : "projects"}</span>
        {query ? <span>Search: “{params.q}”</span> : null}
        {query || selectedCategory !== "all" ? <Link href="/projects">Clear filters</Link> : null}
      </div>

      {items.length > 0 ? (
        <div className="content-grid">
          {items.map((item) => (
            <ContentCard
              key={item.frontmatter.id}
              href={"/projects/" + item.frontmatter.slug}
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
          <h2>{allItems.length === 0 ? "No published projects yet" : "No matching projects"}</h2>
          <p>
            {allItems.length === 0
              ? "Add an MDX project and set visibility to published when it is ready to share."
              : "Try a different search term or clear the category filter."}
          </p>
        </div>
      )}
    </PageShell>
  );
}
