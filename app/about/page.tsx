import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import {
  getCachedCareerInterests,
  getCachedEducation,
  getCachedExperiences,
  getCachedPersonalProfile,
} from "@/lib/content/cached-queries";
import { formatDate, formatDateRange } from "@/lib/utils/date";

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

      {orderedExperience.length > 0 ? (
        <section className="editorial-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / PROFESSIONAL HISTORY</p>
              <h2>Experience</h2>
            </div>
            <p>Roles and responsibilities recorded in the profile data.</p>
          </div>
          <div className="timeline-list">
            {orderedExperience.map((item) => (
              <article className="timeline-item" key={item.id}>
                <div className="timeline-date">
                  {formatDateRange(item.startDate, item.endDate, item.current)}
                </div>
                <div className="timeline-content">
                  <h3>{item.position}</h3>
                  <p className="timeline-organization">
                    {item.company}
                    {item.department ? " · " + item.department : ""}
                    {item.location ? " · " + item.location : ""}
                  </p>
                  <p>{item.summary}</p>
                  {item.responsibilities?.length ? (
                    <ul>
                      {item.responsibilities.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  ) : null}
                  {item.technologies?.length ? (
                    <div className="tag-list">
                      {item.technologies.map((technology) => (
                        <span className="tag" key={technology}>{technology}</span>
                      ))}
                    </div>
                  ) : null}

                  {item.achievements?.length ? (
                    <div className="timeline-achievements">
                      <h4>Selected achievements</h4>
                      <ul>
                        {item.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {orderedEducation.length > 0 ? (
        <section className="editorial-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / ACADEMIC BACKGROUND</p>
              <h2>Education</h2>
            </div>
          </div>
          <div className="timeline-list">
            {orderedEducation.map((item) => (
              <article className="timeline-item" key={item.id}>
                <div className="timeline-date">
                  {formatDateRange(item.startDate, item.endDate)}
                </div>
                <div className="timeline-content">
                  <h3>{item.degree} — {item.major}</h3>
                  <p className="timeline-organization">{item.institution}</p>
                  {item.gpax !== undefined && item.gpax !== null ? (
                    <p>GPAX: {item.gpax.toFixed(2)}</p>
                  ) : null}
                  {item.description ? <p>{item.description}</p> : null}
                  {item.achievements?.length ? (
                    <ul>
                      {item.achievements.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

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
