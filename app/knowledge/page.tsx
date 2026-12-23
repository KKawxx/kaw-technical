import type { Metadata } from "next";
import Link from "next/link";

import { ContentCard } from "@/components/content/content-card";
import { PageShell } from "@/components/layout/page-shell";
import { getCachedKnowledge } from "@/lib/content/cached-queries";
import { tagRegistry } from "@/config/tags";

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
  searchParams: Promise<{ type?: string; tag?: string; q?: string }>;
}) {
  const params = await searchParams;
  const allItems = await getCachedKnowledge();

  const rawQuery = (params.q ?? "").trim().slice(0, 100);
  const commandTokens = rawQuery.split(/\\s+/).filter(Boolean);
  const typeCommand = commandTokens.find((token) => token.toLowerCase().startsWith("type:"))?.slice(5).toLowerCase();
  const tagCommand = commandTokens.find((token) => token.toLowerCase().startsWith("tag:"))?.slice(4).toLowerCase();
  const selectedTypeCandidate = params.type ?? typeCommand;
  const selectedType = categories.some((category) => category.value === selectedTypeCandidate)
    ? selectedTypeCandidate ?? "all"
    : "all";
  const availableTags = [...new Set(allItems.flatMap((item) => item.frontmatter.tags))];
  const tagCandidate = params.tag ?? tagCommand ?? "";
  const selectedTag = availableTags.find((tag) => tag.toLowerCase() === tagCandidate.toLowerCase()) ?? "";
  const query = commandTokens
    .filter((token) => !token.toLowerCase().startsWith("type:") && !token.toLowerCase().startsWith("tag:"))
    .join(" ")
    .toLowerCase();

  const items = allItems.filter((item) => {
    const data = item.frontmatter;
    const typeMatch = selectedType === "all" || data.type === selectedType;
    const tagMatch = !selectedTag || data.tags.includes(selectedTag);
    const searchText = [
      data.title,
      data.summary,
      data.type,
      data.tags.join(" "),
      item.content,
    ].join(" ").toLowerCase();

    return typeMatch && tagMatch && (!query || searchText.includes(query));
  });

  function filterHref(type: string) {
    const search = new URLSearchParams();
    if (type !== "all") search.set("type", type);
    if (selectedTag) search.set("tag", selectedTag);
    if (query) search.set("q", query);
    const suffix = search.toString();
    return suffix ? "/knowledge?" + suffix : "/knowledge";
  }

  return (
    <PageShell
      eyebrow="KNOWLEDGE BASE / 01"
      title="Knowledge & notes"
      description="A technical archive for concepts, hands-on labs, troubleshooting records, and practical guides."
    >
      <form className="content-search" action="/knowledge" method="get">
        <label htmlFor="knowledge-search">Search the archive</label>
        <div className="content-search-controls">
          <input
            id="knowledge-search"
            type="search"
            name="q"
            placeholder="Try: cisco tag:firewall type:labs"
            defaultValue={params.q ?? ""}
          />
          {selectedType !== "all" ? <input type="hidden" name="type" value={selectedType} /> : null}
          <label className="sr-only" htmlFor="knowledge-tag">Filter by topic</label>
          <select id="knowledge-tag" name="tag" defaultValue={selectedTag}>
            <option value="">All topics</option>
            {availableTags.map((tag) => {
              const registered = tagRegistry.find((item) => item.id === tag);
              return <option value={tag} key={tag}>{registered?.label ?? tag}</option>;
            })}
          </select>
          <button className="button-primary" type="submit">Search</button>
        </div>
      </form>

      <nav className="filter-list" aria-label="Knowledge categories">
        {categories.map((category) => (
          <Link
            key={category.value}
            href={filterHref(category.value)}
            className={selectedType === category.value ? "filter-item active" : "filter-item"}
            aria-current={selectedType === category.value ? "page" : undefined}
          >
            {category.label}
          </Link>
        ))}
      </nav>

      <div className="listing-status" aria-live="polite">
        <span>{items.length} {items.length === 1 ? "entry" : "entries"}</span>
        {query ? <span>Search: “{query}”</span> : null}
        {typeCommand ? <span>Type command: {typeCommand}</span> : null}
        {selectedTag ? <span>Topic: {selectedTag.replaceAll("-", " ")}</span> : null}
        {(query || selectedTag || selectedType !== "all") ? (
          <Link href="/knowledge">Clear filters</Link>
        ) : null}
      </div>

      {items.length > 0 ? (
        <div className="content-grid">
          {items.map((item) => (
            <ContentCard
              key={item.frontmatter.id}
              href={"/knowledge/" + item.frontmatter.slug}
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
          <h2>{allItems.length === 0 ? "No published articles yet" : "No matching articles"}</h2>
          <p>
            {allItems.length === 0
              ? "Add an MDX article with status set to published to build the archive."
              : "Try a different search term or clear one of the filters."}
          </p>
        </div>
      )}
    </PageShell>
  );
}
