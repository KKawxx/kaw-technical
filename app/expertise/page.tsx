import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import { getCachedCareerInterests } from "@/lib/content/cached-queries";
import { NetworkSystemsMap } from "@/components/interactive/network-systems-map";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Technical domains and learning focus across networking, security, and infrastructure.",
};

export default async function ExpertisePage() {
  const interests = await getCachedCareerInterests();

  return (
    <PageShell
      eyebrow="ENGINEERING / 02"
      title="Areas of focus"
      description="A practical map of the technologies and disciplines shaping my engineering path. These are areas of interest and active learning, not self-assigned proficiency scores."
    >
      <section className="expertise-lead">
        <p className="eyebrow">CURRENT LEARNING MAP</p>
        <p>
          The focus is on understanding how network, security, and infrastructure
          systems fit together, then documenting the work through labs and technical notes.
        </p>
      </section>

      <NetworkSystemsMap domains={interests.interests} focus={interests.currentFocus} goals={interests.careerGoals} />

      <section className="editorial-section expertise-groups">
        <div className="expertise-row">
          <div className="expertise-index">01</div>
          <div className="expertise-copy">
            <h2>Domains of interest</h2>
            <p>Broad areas that guide the topics covered in this portfolio.</p>
          </div>
          <ul className="expertise-items">
            {interests.interests.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="expertise-row">
          <div className="expertise-index">02</div>
          <div className="expertise-copy">
            <h2>Current technical focus</h2>
            <p>Platforms and technologies currently being studied or explored.</p>
          </div>
          <ul className="expertise-items">
            {interests.currentFocus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        <div className="expertise-row">
          <div className="expertise-index">03</div>
          <div className="expertise-copy">
            <h2>Long-term direction</h2>
            <p>Professional goals that inform future learning and project choices.</p>
          </div>
          <ul className="expertise-items">
            {interests.careerGoals.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
