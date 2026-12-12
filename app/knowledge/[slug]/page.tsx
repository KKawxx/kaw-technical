import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentCard } from "@/components/content/content-card";
import { MdxContent } from "@/components/mdx/mdx-content";
import {
  getCachedKnowledgeBySlug,
  getCachedRelatedKnowledge,
} from "@/lib/content/cached-queries";
import { formatDate } from "@/lib/utils/date";

interface KnowledgeDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: KnowledgeDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCachedKnowledgeBySlug(slug);

  if (!item) return { title: "Article not found", robots: { index: false, follow: false } };

  const data = item.frontmatter;

  return {
    title: data.seo?.title ?? data.title,
    description: data.seo?.description ?? data.summary,
    robots: data.seo?.noIndex
      ? { index: false, follow: false }
      : undefined,
    openGraph: {
      title: data.seo?.title ?? data.title,
      description: data.seo?.description ?? data.summary,
      type: "article",
      publishedTime: data.publishedAt ?? undefined,
      images: data.seo?.image ?? data.coverImage
        ? [data.seo?.image ?? data.coverImage!]
        : undefined,
    },
  };
}

export default async function KnowledgeDetailPage({
  params,
}: KnowledgeDetailProps) {
  const { slug } = await params;
  const item = await getCachedKnowledgeBySlug(slug);

  if (!item) notFound();

  const data = item.frontmatter;
  const related = await getCachedRelatedKnowledge(slug);

  return (
    <main className="container detail-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/knowledge">Knowledge</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{data.title}</span>
      </nav>

      <header className="detail-header">
        <p className="eyebrow">{data.type.replaceAll("-", " ")}</p>
        <h1>{data.title}</h1>
        <p className="detail-summary">{data.summary}</p>

        <div className="detail-meta">
          <span>{data.difficulty}</span>
          {data.publishedAt ? (
            <time dateTime={data.publishedAt}>Published {formatDate(data.publishedAt)}</time>
          ) : null}
          <time dateTime={data.updatedAt}>Updated {formatDate(data.updatedAt)}</time>
        </div>

        <div className="tag-list">
          {data.tags.map((tag) => (
            <span className="tag" key={tag}>{tag.replaceAll("-", " ")}</span>
          ))}
        </div>
      </header>

      <div className="article-layout">
        <article className="article-body">
          <MdxContent source={item.content} />
        </article>
      </div>

      {related.length > 0 ? (
        <section className="related-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2>Related knowledge</h2>
            </div>
          </div>

          <div className="content-grid">
            {related.map((entry) => (
              <ContentCard
                key={entry.frontmatter.id}
                href={"/knowledge/" + entry.frontmatter.slug}
                eyebrow={entry.frontmatter.type}
                title={entry.frontmatter.title}
                description={entry.frontmatter.summary}
                date={entry.frontmatter.publishedAt ?? undefined}
                tags={entry.frontmatter.tags}
              />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
