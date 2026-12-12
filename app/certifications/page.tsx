import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import {
  getCachedAchievements,
  getCachedCertifications,
  getCachedCourses,
  getCachedTrainings,
} from "@/lib/content/cached-queries";
import { formatDate } from "@/lib/utils/date";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications, training, courses, and verified achievements.",
};

export default async function CertificationsPage() {
  const [certifications, trainings, courses, achievements] = await Promise.all([
    getCachedCertifications(),
    getCachedTrainings(),
    getCachedCourses(),
    getCachedAchievements(),
  ]);

  const orderedCertifications = [...certifications].sort((a, b) =>
    b.issueDate.localeCompare(a.issueDate),
  );
  const orderedTrainings = [...trainings].sort((a, b) =>
    (b.completionDate ?? "").localeCompare(a.completionDate ?? ""),
  );
  const orderedCourses = [...courses].sort((a, b) =>
    (b.completionDate ?? b.startDate ?? "").localeCompare(a.completionDate ?? a.startDate ?? ""),
  );
  const orderedAchievements = [...achievements].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  const hasEntries = certifications.length + trainings.length + courses.length + achievements.length > 0;

  return (
    <PageShell
      eyebrow="CREDENTIALS / 03"
      title="Certifications & learning"
      description="A structured record of credentials, formal training, courses, and achievements. Only entries added to the portfolio data files are shown."
    >
      {hasEntries ? (
        <>
          {orderedCertifications.length > 0 ? (
            <section className="credential-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">01 / VERIFIED CREDENTIALS</p>
                  <h2>Certifications</h2>
                </div>
              </div>
              <div className="credential-list">
                {orderedCertifications.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.issuer}</p>
                    </div>
                    <div className="credential-meta">
                      <time dateTime={item.issueDate}>{formatDate(item.issueDate)}</time>
                      <span>{item.status.replaceAll("-", " ")}</span>
                      {item.expirationDate ? (
                        <span>Expires {formatDate(item.expirationDate)}</span>
                      ) : null}
                    </div>
                    {item.credentialUrl ? (
                      <a className="text-link" href={item.credentialUrl} target="_blank" rel="noreferrer">
                        Verify credential ↗
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {orderedTrainings.length > 0 ? (
            <section className="credential-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">02 / PROFESSIONAL DEVELOPMENT</p>
                  <h2>Training</h2>
                </div>
              </div>
              <div className="credential-list">
                {orderedTrainings.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.provider}</p>
                      {item.description ? <p>{item.description}</p> : null}
                    </div>
                    <div className="credential-meta">
                      {item.completionDate ? (
                        <time dateTime={item.completionDate}>{formatDate(item.completionDate)}</time>
                      ) : <span>Date not specified</span>}
                    </div>
                    {item.credentialUrl ? (
                      <a className="text-link" href={item.credentialUrl} target="_blank" rel="noreferrer">
                        View record ↗
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {orderedCourses.length > 0 ? (
            <section className="credential-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">03 / CONTINUOUS LEARNING</p>
                  <h2>Courses</h2>
                </div>
              </div>
              <div className="credential-list">
                {orderedCourses.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.provider}</p>
                    </div>
                    <div className="credential-meta">
                      <span>{item.status.replaceAll("-", " ")}</span>
                      {item.completionDate ? (
                        <time dateTime={item.completionDate}>{formatDate(item.completionDate)}</time>
                      ) : null}
                    </div>
                    {item.url ? (
                      <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                        Course details ↗
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {orderedAchievements.length > 0 ? (
            <section className="credential-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">04 / RECOGNITION</p>
                  <h2>Achievements</h2>
                </div>
              </div>
              <div className="credential-list">
                {orderedAchievements.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div>
                      <h3>{item.title}</h3>
                      {item.issuer ? <p>{item.issuer}</p> : null}
                      {item.description ? <p>{item.description}</p> : null}
                    </div>
                    <div className="credential-meta">
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </div>
                    {item.url ? (
                      <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                        View details ↗
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </>
      ) : (
        <div className="empty-panel credential-empty">
          <p className="eyebrow">RECORDS NOT PUBLISHED</p>
          <h2>Credentials and learning records will appear here.</h2>
          <p>
            Add verified entries to the JSON files under content/certifications.
            The page will update automatically after validation and deployment.
          </p>
        </div>
      )}
    </PageShell>
  );
}
