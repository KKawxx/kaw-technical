import type { Metadata } from "next";
import Link from "next/link";

import { ContentCard } from "@/components/content/content-card";
import {
  getCachedKnowledge,
  getCachedProjects,
} from "@/lib/content/cached-queries";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Network engineering, security, and infrastructure portfolio.",
};

const technicalFocus = [
  {
    number: "01",
    title: "Network Engineering",
    description:
      "Network infrastructure, switching, routing, and enterprise connectivity.",
  },
  {
    number: "02",
    title: "Network Security",
    description:
      "Firewall technologies, security policies, and network troubleshooting.",
  },
  {
    number: "03",
    title: "Infrastructure",
    description:
      "Infrastructure platforms, systems integration, and practical lab environments.",
  },
];

export default async function HomePage() {
  const [allProjects, allKnowledge] = await Promise.all([
    getCachedProjects(),
    getCachedKnowledge(),
  ]);

  const featuredProjects = allProjects
    .filter((item) => item.frontmatter.featured)
    .slice(0, 2);

  const featuredKnowledge = allKnowledge
    .filter((item) => item.frontmatter.featured)
    .slice(0, 2);

  return (
    <main>
      <section className="container hero">
        <div className="hero-content">
          <p className="eyebrow">NETWORK ENGINEERING / PORTFOLIO</p>

          <h1>
            Building reliable
            <br />
            <span>network infrastructure.</span>
          </h1>

          <p className="hero-description">
            Exploring network engineering, security, and infrastructure
            through practical work, technical documentation, and continuous
            learning.
          </p>

          <div className="hero-actions">
            <Link className="button-primary" href="/projects">Explore projects</Link>
            <Link className="button-secondary" href="/knowledge">Technical notes</Link>
          </div>
        </div>

        <aside className="hero-aside">
          <p className="eyebrow">AREAS OF INTEREST</p>
          <div className="hero-index">
            <span>01 / NETWORK</span>
            <span>02 / SECURITY</span>
            <span>03 / INFRASTRUCTURE</span>
          </div>
        </aside>
      </section>

      <section className="container focus-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / TECHNICAL FOCUS</p>
            <h2>Areas of focus</h2>
          </div>
          <p>
            Core technologies and disciplines shaping my engineering journey.
          </p>
        </div>

        <div className="focus-grid">
          {technicalFocus.map((item) => (
            <article className="focus-card" key={item.number}>
              <span className="focus-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container focus-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>Featured projects</h2>
          </div>
          <Link className="card-link" href="/projects">View all projects</Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="content-grid">
            {featuredProjects.map((item) => (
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
            <h3>Projects are in progress</h3>
            <p>
              Published and featured projects will appear here.
            </p>
          </div>
        )}
      </section>

      <section className="container focus-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / KNOWLEDGE BASE</p>
            <h2>Knowledge &amp; notes</h2>
          </div>
          <Link className="card-link" href="/knowledge">Explore knowledge</Link>
        </div>

        {featuredKnowledge.length > 0 ? (
          <div className="content-grid">
            {featuredKnowledge.map((item) => (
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
            <h3>Knowledge base is growing</h3>
            <p>
              Published technical notes, labs, and guides will appear here.
            </p>
          </div>
        )}
      </section>

      <section className="container closing-section">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h2>Interested in working together?</h2>
        <p>
          Open to conversations about network engineering,
          security, and infrastructure.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="mailto:hello@kaw.dev">
            Get in touch
          </a>
        </div>
      </section>
    </main>
  );
}