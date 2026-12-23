import type { Metadata } from "next";
import Link from "next/link";

import { ContentCard } from "@/components/content/content-card";
import { InteractiveFieldLab } from "@/components/interactive/interactive-field-lab";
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
    <main className="kaw-v3-home">
      <section className="kaw-v3-cover">
        <div className="kaw-v3-cover-grid" aria-hidden="true" /><div className="afterhours-orbit" aria-hidden="true"><span>AFTER</span><span>HOURS</span><i>東京 — BANGKOK</i></div>
        <div className="kaw-v3-cover-meta">
          <span>INDEPENDENT FIELD JOURNAL</span>
          <span>VOL. 02 / BANGKOK / 2026</span>
        </div>
        <div className="kaw-v3-cover-main">
          <div className="kaw-v3-intro">
            <p className="kaw-v3-overline"><span className="afterhours-live">●</span> NETWORK ENGINEER / SYSTEMS IN MOTION</p>
            <p className="kaw-v3-fullname">A FIELD JOURNAL BY {profile.name?.toUpperCase()}</p>
            <h1><span className="afterhours-kicker">THE</span>{profile.displayName}<span className="afterhours-period">.</span></h1>
            <p className="kaw-v3-role">{profile.headline}<span className="afterhours-slash"> / </span><em>AFTER HOURS EDITION</em></p>
            <p className="kaw-v3-summary">{profile.introduction}</p>
            <div className="kaw-v3-actions">
              <Link className="kaw-v3-button kaw-v3-button-primary" href="/projects">Explore selected work <span>↗</span></Link>
              <Link className="kaw-v3-button kaw-v3-button-ghost" href="/about">About me <span>↗</span></Link>
              <Link className="kaw-v3-button kaw-v3-button-ghost" href="#field-lab">Enter the lab <span>↓</span></Link>
            </div>
            <div className="kaw-v3-location"><span>BASED IN</span><strong>{profile.location ?? "Thailand"}</strong></div>
          </div>
          <aside className="kaw-v3-field-card">
            <div className="kaw-v3-card-head"><span>AFTER HOURS / VISUAL STUDY</span><span>01—04</span></div>
            <div className="afterhours-poster" aria-label="Abstract retro-futurist city poster"><div className="poster-sun"/><div className="poster-scanlines"/><div className="poster-skyline"><i/><i/><i/><i/><i/><i/><i/></div><strong>夜<br/>の<br/>信号</strong><small>NO. 001 — SIGNALS IN THE CITY</small><b>KAW / 26</b></div>
            <div className="kaw-v3-card-caption">FREQUENCY / 13.7566° N</div>
            <ol>
              {interests.currentFocus.slice(0, 5).map((item, index) => (
                <li key={item}><span>0{index + 1}</span><strong>{item}</strong></li>
              ))}
            </ol>
            <div className="kaw-v3-card-foot"><span>ENGINEER BY DAY / OBSERVER BY NIGHT</span><span>EST. 2026</span></div>
          </aside>
        </div>
        <div className="kaw-v3-cover-foot"><span>COMPUTER ENGINEERING / SYSTEM INTEGRATION</span><span>KEEP MOVING — THERE IS MORE BELOW ↓</span></div>
      </section>

      <section className="kaw-v3-strip" aria-label="Portfolio overview">
        <div><span>01</span><strong>{allProjects.length.toString().padStart(2, "0")}</strong><small>PROJECT FILES</small></div>
        <div><span>02</span><strong>{allKnowledge.length.toString().padStart(2, "0")}</strong><small>FIELD NOTES</small></div>
        <div><span>03</span><strong>{interests.interests.length.toString().padStart(2, "0")}</strong><small>AREAS OF INTEREST</small></div>
        <div className="kaw-v3-strip-note">A WORK IN PROGRESS — ALWAYS TESTING, ALWAYS DOCUMENTING.</div>
      </section>

      <div className="afterhours-marquee" aria-hidden="true"><div>NETWORKS IN MOTION <b>✳</b> BUILT TO CONNECT <b>✳</b> SIGNAL OVER NOISE <b>✳</b> NETWORKS IN MOTION <b>✳</b> BUILT TO CONNECT <b>✳</b> SIGNAL OVER NOISE <b>✳</b></div></div>

      <section className="kaw-v3-section kaw-v3-focus">
        <div className="kaw-v3-section-label"><span>01 / AREAS OF INTEREST</span><span>WHAT I’M EXPLORING</span></div>
        <div className="kaw-v3-focus-grid">
          <h2>Understand<br/>the system.<br/><em>Test the behavior.</em></h2>
          <div className="kaw-v3-interest-list">
            {interests.interests.map((item, index) => (
              <div key={item}><span>0{index + 1}</span><strong>{item}</strong><b>↗</b></div>
            ))}
            <Link href="/expertise" className="kaw-v3-inline-link">Explore areas of focus ↗</Link>
          </div>
        </div>
      </section>

      <section className="kaw-v3-section kaw-v3-work">
        <div className="kaw-v3-section-label"><span>02 / SELECTED WORK</span><span>PROJECT ARCHIVE</span></div>
        <div className="kaw-v3-section-heading"><h2>Things I’ve<br/><em>worked on.</em></h2><Link href="/projects" className="kaw-v3-inline-link">View all projects ↗</Link></div>
        {featuredProjects.length > 0 ? (
          <div className="kaw-v3-content-grid">
            {featuredProjects.map((item, index) => (
              <div className="kaw-v3-content-wrap" key={item.frontmatter.id}>
                <div className="kaw-v3-content-index">CASE FILE / 0{index + 1}</div>
                <ContentCard
                  href={"/projects/" + item.frontmatter.slug}
                  eyebrow={item.frontmatter.category}
                  title={item.frontmatter.title}
                  description={item.frontmatter.summary}
                  date={item.frontmatter.updatedAt}
                  tags={item.frontmatter.technologies}
                />
              </div>
            ))}
          </div>
        ) : <div className="empty-panel"><h3>Project case files are being prepared.</h3></div>}
      </section>

      <section className="kaw-v3-section kaw-v3-notes">
        <div className="kaw-v3-section-label"><span>03 / TECHNICAL ARCHIVE</span><span>LEARN / RECORD / REPEAT</span></div>
        <div className="kaw-v3-section-heading"><h2>Notes from<br/><em>the field.</em></h2><Link href="/knowledge" className="kaw-v3-inline-link">Open knowledge archive ↗</Link></div>
        {featuredKnowledge.length > 0 ? (
          <div className="kaw-v3-content-grid">
            {featuredKnowledge.map((item, index) => (
              <div className="kaw-v3-content-wrap" key={item.frontmatter.id}>
                <div className="kaw-v3-content-index">FIELD NOTE / 0{index + 1}</div>
                <ContentCard
                  href={"/knowledge/" + item.frontmatter.slug}
                  eyebrow={item.frontmatter.type}
                  title={item.frontmatter.title}
                  description={item.frontmatter.summary}
                  date={item.frontmatter.publishedAt ?? undefined}
                  tags={item.frontmatter.tags}
                />
              </div>
            ))}
          </div>
        ) : <div className="empty-panel"><h3>The technical archive is taking shape.</h3></div>}
      </section>

      <InteractiveFieldLab />\n\n      <InteractiveFieldLab />

      <section className="kaw-v3-contact">
        <div><p className="kaw-v3-overline">04 / NEXT CONNECTION</p><h2>Let’s build<br/><em>something solid.</em></h2><p>For conversations about networking, security, infrastructure, or opportunities.</p></div>
        <Link href="/contact" className="kaw-v3-button kaw-v3-button-primary">Get in touch <span>↗</span></Link>
        <div className="kaw-v3-contact-mark">KAW<span>.</span></div>
      </section>
    </main>
  );
}
