import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import { getCachedPersonalProfile } from "@/lib/content/cached-queries";
import { ContactComposer } from "@/components/interactive/contact-composer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact details and professional links for KAW.",
};

export default async function ContactPage() {
  const profile = await getCachedPersonalProfile();
  const hasContact = Boolean(profile.email || profile.socialLinks?.length || profile.resume);

  return (
    <PageShell
      eyebrow="CONTACT / 04"
      title="Let’s connect."
      description="For conversations about network engineering, network security, infrastructure, or potential opportunities."
    >
      <section className="contact-panel">
        <div className="contact-panel-copy">
          <p className="eyebrow">OPEN A CONVERSATION</p>
          <h2>Good work starts with a clear connection.</h2>
          <p>
            Use one of the contact channels below. Only links explicitly configured
            in the profile data are displayed.
          </p>
        </div>

        {hasContact ? (
          <div className="contact-methods">
            {profile.email ? (
              <a className="contact-method" href={"mailto:" + profile.email}>
                <span>Email</span>
                <strong>{profile.email}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {profile.socialLinks?.map((item) => (
              <a
                className="contact-method"
                href={item.url}
                key={item.platform}
                target="_blank"
                rel="noreferrer"
              >
                <span>{item.platform}</span>
                <strong>{item.url.replace(/^https?:\/\//, "")}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            {profile.resume ? (
              <a
                className="contact-method"
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
              >
                <span>Résumé</span>
                <strong>Open résumé</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        ) : (
          <div className="contact-unavailable">
            <h3>Contact details are not published yet.</h3>
            <p>
              Add an email address or approved professional link to
              content/profile/personal.json to show it here.
            </p>
          </div>
        )}
      </section>
      {profile.email ? <ContactComposer email={profile.email} /> : null}
    </PageShell>
  );
}
