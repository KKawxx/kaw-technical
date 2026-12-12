import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getCachedProjectBySlug } from "@/lib/content/cached-queries";
import { MdxContent } from "@/components/mdx/mdx-content";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCachedProjectBySlug(slug);

  if (!item) return { title: "Project not found" };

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
      <nav className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/projects">Projects</Link>
        <span>/</span>
        <span>{data.title}</span>
      </nav>

      <header className="detail-header">
        <p className="eyebrow">{data.category} / {data.status}</p>
        <h1>{data.title}</h1>
        <p className="detail-summary">{data.summary}</p>

        <div className="detail-meta">
          <span>Role: {data.role}</span>
          <time>Updated {data.updatedAt}</time>
        </div>

        <div className="tag-list">
          {data.technologies.map((technology) => (
            <span className="tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </header>

      <section className="project-overview">
        <div>
          <p className="eyebrow">OBJECTIVE</p>
          <p>{data.objective}</p>
        </div>
        <div>
          <p className="eyebrow">PROJECT STATUS</p>
          <p>{data.status}</p>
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
