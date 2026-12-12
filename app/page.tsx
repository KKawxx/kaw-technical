import type { Metadata } from "next";
import Link from "next/link";

import { ContentCard } from "@/components/content/content-card";
import {
  getCachedCareerInterests,
  getCachedKnowledge,
  getCachedPersonalProfile,
  getCachedProjects,
} from "@/lib/content/cached-queries";

export const metadata: Metadata = {
  title: "KAW. — Network & Infrastructure",
  description:
    "Personal portfolio and technical knowledge base focused on network engineering, network security, and infrastructure.",
};

export default async function HomePage() {
  const [profile, interests, allProjects, allKnowledge] = await Promise.all([
    getCachedPersonalProfile(),
    getCachedCareerInterests(),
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
    <main className="kaw-home">
      <section className="container kaw-home-hero">
        <div className="kaw-hero-copy">
          <p className="eyebrow">KAW. / PERSONAL PORTFOLIO / NETWORK SYSTEMS</p>
          <p className="kaw-hero-kicker">{profile.name}</p>
          <h1>{profile.displayName}<span className="kaw-title-period">.</span></h1>
          <p className="kaw-hero-role">{profile.headline}</p>
          <p className="kaw-hero-intro">{profile.introduction}</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/projects">
              Explore selected work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button-secondary" href="/knowledge">
              Read technical notes
            </Link>
          </div>
          <div className="kaw-hero-location">
            {profile.location ? <span>{profile.location}</span> : null}
            <span>Independent technical portfolio</span>
          </div>
        </div>

        <aside className="kaw-hero-panel" aria-label="Current technical focus">
          <div className="kaw-panel-topline">
            <span>FIELD INDEX</span>
            <span>01—04</span>
          </div>
          <p className="kaw-panel-heading">Current focus</p>
          <ol>
            {interests.currentFocus.slice(0, 5).map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </li>
            ))}
          </ol>
          <div className="kaw-panel-foot">
            <span>NETWORK / SECURITY / INFRASTRUCTURE</span>
            <span className="kaw-panel-mark">K.</span>
          </div>
        </aside>
      </section>

      <div className="container kaw-home-index" aria-label="Portfolio sections">
        <div>
          <span className="kaw-index-label">01 / DIRECTION</span>
          <strong>Engineering practice</strong>
          <span>Learning, testing, documenting</span>
        </div>
        <div>
          <span className="kaw-index-label">02 / KNOWLEDGE</span>
          <strong>{allKnowledge.length.toString().padStart(2, "0")} published</strong>
          <span>Technical notes and field records</span>
        </div>
        <div>
          <span className="kaw-index-label">03 / PROJECTS</span>
          <strong>{allProjects.length.toString().padStart(2, "0")} published</strong>
          <span>Builds and engineering case files</span>
        </div>
      </div>

      <section className="container editorial-section kaw-home-focus">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / ENGINEERING INTERESTS</p>
            <h2>Where curiosity leads</h2>
          </div>
          <p>
            The domains and technologies that shape the work documented here.
          </p>
        </div>
        <div className="kaw-interest-layout">
          <p className="kaw-interest-statement">
            Understand the system. Test the behavior. Record what works.
          </p>
          <div className="kaw-interest-list">
            {interests.interests.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
            <Link href="/expertise" className="text-link">
              Explore areas of focus ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="container editorial-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>Projects</h2>
          </div>
          <Link className="text-link" href="/projects">View all projects ↗</Link>
        </div>
        {featuredProjects.length > 0 ? (
          <div className="content-grid">
            {featuredProjects.map((item) => (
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
            <h3>Project case files are being prepared.</h3>
            <p>Published and featured projects will appear here.</p>
          </div>
        )}
      </section>

      <section className="container editorial-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / TECHNICAL ARCHIVE</p>
            <h2>Knowledge & notes</h2>
          </div>
          <Link className="text-link" href="/knowledge">Explore the archive ↗</Link>
        </div>
        {featuredKnowledge.length > 0 ? (
          <div className="content-grid">
            {featuredKnowledge.map((item) => (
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
            <h3>The technical archive is taking shape.</h3>
            <p>Published notes, labs, troubleshooting records, and guides will appear here.</p>
          </div>
        )}
      </section>

      <section className="container kaw-home-contact">
        <div>
          <p className="eyebrow">04 / NEXT CONNECTION</p>
          <h2>Let’s talk engineering.</h2>
          <p>For conversations about networking, security, infrastructure, or opportunities.</p>
        </div>
        <Link className="button-primary" href="/contact">
          Contact <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
