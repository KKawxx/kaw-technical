import type { Metadata } from "next";

import { getCachedKnowledge } from "@/lib/content/cached-queries";
import { ContentCard } from "@/components/content/content-card";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Knowledge",
  description:
    "Technical notes, network engineering guides, labs, and troubleshooting documentation.",
};

const categories = [
  { value: "all", label: "All" },
  { value: "technical-notes", label: "Technical Notes" },
  { value: "technical-guides", label: "Guides" },
  { value: "labs", label: "Labs" },
  { value: "troubleshooting", label: "Troubleshooting" },
];

export default async function KnowledgePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const allItems = await getCachedKnowledge();

  const selectedType = categories.some(
    (category) => category.value === params.type,
  ) ? params.type : "all";

  const items = selectedType === "all"
    ? allItems
    : allItems.filter(
        (item) => item.frontmatter.type === selectedType,
      );

  return (
    <PageShell
      eyebrow="KNOWLEDGE BASE / 01"
      title="Knowledge & notes"
      description="Technical documentation, practical labs, troubleshooting notes, and engineering guides."
    >
      <nav className="filter-list" aria-label="Knowledge categories">
        {categories.map((category) => (
          <a
            key={category.value}
            href={
              category.value === "all"
                ? "/knowledge"
                : `/knowledge?type=${category.value}`
            }
            className={
              selectedType === category.value
                ? "filter-item active"
                : "filter-item"
            }
            aria-current={
              selectedType === category.value ? "page" : undefined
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
              href={`/knowledge/${item.frontmatter.slug}`}
              eyebrow={item.frontmatter.type}
              title={item.frontmatter.title}
              description={item.frontmatter.summary}
              date={item.frontmatter.publishedAt ?? undefined}
              tags={item.frontmatter.tags}
            />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <h2>No published articles yet</h2>
          <p>
            Content will appear here after an MDX article
            has been published.
          </p>
        </div>
      )}
    </PageShell>
  );
}
