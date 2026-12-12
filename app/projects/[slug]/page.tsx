import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MdxContent } from "@/components/mdx/mdx-content";
import { getCachedProjectBySlug } from "@/lib/content/cached-queries";
import { formatDate, formatDateRange } from "@/lib/utils/date";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCachedProjectBySlug(slug);

  if (!item) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  const data = item.frontmatter;

  return {
    title: data.seo.title,
    description: data.seo.description,
    robots: data.seo.noIndex
      ? { index: false, follow: false }
      : undefined,
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      type: "article",
      images: data.seo.image ? [data.seo.image] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;
  const item = await getCachedProjectBySlug(slug);

  if (!item) notFound();

  const data = item.frontmatter;

  return (
    <main className="container detail-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/projects">Projects</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{data.title}</span>
      </nav>

      <header className="detail-header">
        <p className="eyebrow">{data.category} / {data.status.replaceAll("-", " ")}</p>
        <h1>{data.title}</h1>
        <p className="detail-summary">{data.summary}</p>

        <div className="detail-meta">
          <span>Role: {data.role}</span>
          <time dateTime={data.updatedAt}>Updated {formatDate(data.updatedAt)}</time>
          {data.startDate ? (
            <span>
              Timeline: {formatDateRange(data.startDate, data.endDate ?? null, data.status === "in-progress")}
            </span>
          ) : null}
        </div>

        <div className="tag-list">
          {data.technologies.map((technology) => (
            <span className="tag" key={technology}>{technology}</span>
          ))}
        </div>
      </header>

      <section className="project-overview">
        <div>
          <p className="eyebrow">OBJECTIVE</p>
          <p>{data.objective}</p>
        </div>
        <div>
          <p className="eyebrow">PROJECT LIFECYCLE</p>
          <p>{data.status.replaceAll("-", " ")}</p>
        </div>
      </section>

      <article className="article-body">
        <MdxContent source={item.content} />
      </article>

      <div className="back-link">
        <Link href="/projects">← Back to projects</Link>
      </div>
    </main>
  );
}
