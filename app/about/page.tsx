import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import {
  getCachedCareerInterests,
  getCachedEducation,
  getCachedExperiences,
  getCachedPersonalProfile,
} from "@/lib/content/cached-queries";
import { formatDate, formatDateRange } from "@/lib/utils/date";
import { CareerTimeline, type CareerTimelineEntry } from "@/components/interactive/career-timeline";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education, experience, and professional direction.",
};

export default async function AboutPage() {
  const [profile, experiences, education, interests] = await Promise.all([
    getCachedPersonalProfile(),
    getCachedExperiences(),
    getCachedEducation(),
    getCachedCareerInterests(),
  ]);

  const orderedExperience = [...experiences].sort((a, b) =>
    b.startDate.localeCompare(a.startDate),
  );
  const orderedEducation = [...education].sort((a, b) =>
    b.endDate.localeCompare(a.endDate),
  );

  const timelineEntries: CareerTimelineEntry[] = [
    ...orderedExperience.map((item) => ({
      id: item.id,
      category: "experience" as const,
      period: formatDateRange(item.startDate, item.endDate, item.current),
      title: item.position,
      organization: [item.company, item.department, item.location].filter(Boolean).join(" · "),
      summary: item.summary,
      details: [...(item.responsibilities ?? []), ...(item.achievements ?? []).map((entry) => "Achievement: " + entry)],
      tags: item.technologies ?? [],
    })),
    ...orderedEducation.map((item) => ({
      id: item.id,
      category: "education" as const,
      period: formatDateRange(item.startDate, item.endDate),
      title: item.degree + " — " + item.major,
      organization: item.institution,
      summary: item.description ?? (item.gpax !== undefined && item.gpax !== null ? "GPAX: " + item.gpax.toFixed(2) : undefined),
      details: item.achievements ?? [],
      tags: [],
    })),
  ];

  return (
    <PageShell
      eyebrow="PROFILE / 01"
      title="About"
      description="A little context behind the person, the engineering interests, and the direction of this portfolio."
    >
      <section className="profile-intro">
        <div className="profile-intro-main">
          <p className="eyebrow">THE PERSON BEHIND KAW.</p>
          <h2>{profile.name}</h2>
          <p className="profile-headline">{profile.headline}</p>
          <p className="profile-biography">{profile.introduction}</p>
        </div>
        <aside className="profile-facts" aria-label="Profile information">
          {profile.location ? (
            <div>
              <span className="fact-label">Location</span>
              <span>{profile.location}</span>
            </div>
          ) : null}
          <div>
            <span className="fact-label">Profile updated</span>
            <time dateTime={profile.updatedAt}>{formatDate(profile.updatedAt)}</time>
          </div>
        </aside>
      </section>

      <CareerTimeline entries={timelineEntries} />

      <section className="editorial-section direction-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / DIRECTION</p>
            <h2>What I am working towards</h2>
          </div>
          <p>Interests and goals are presented as direction, not proficiency claims.</p>
        </div>
        <div className="direction-columns">
          <div>
            <h3>Interests</h3>
            <ul className="editorial-list">
              {interests.interests.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>Career goals</h3>
            <ul className="editorial-list">
              {interests.careerGoals.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
