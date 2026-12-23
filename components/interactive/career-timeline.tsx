"use client";

import { useMemo, useState } from "react";

export type CareerTimelineEntry = {
  id: string;
  category: "experience" | "education";
  period: string;
  title: string;
  organization: string;
  summary?: string;
  details: string[];
  tags: string[];
};

export function CareerTimeline({ entries }: { entries: CareerTimelineEntry[] }) {
  const [filter, setFilter] = useState<"all" | "experience" | "education">("all");
  const visible = useMemo(() => entries.filter((entry) => filter === "all" || entry.category === filter), [entries, filter]);

  return (
    <section className="blood-career" aria-labelledby="blood-career-title">
      <div className="blood-module-head">
        <div><p className="eyebrow">CAREER TRACE / 00</p><h2 id="blood-career-title">Career Timeline</h2></div>
        <span className="blood-module-status"><i /> {visible.length} RECORDS</span>
      </div>
      <div className="blood-career-filters" role="group" aria-label="Filter career records">
        {(["all", "experience", "education"] as const).map((value) => (
          <button key={value} type="button" className={filter === value ? "active" : ""} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {value === "all" ? "ALL RECORDS" : value.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="blood-career-list" aria-live="polite">
        {visible.map((entry, index) => (
          <article className="blood-career-entry" key={entry.id}>
            <span className="blood-career-index">0{index + 1}</span>
            <div><span className="blood-career-period">{entry.period}</span><h3>{entry.title}</h3><p className="blood-career-org">{entry.organization}</p>{entry.summary ? <p className="blood-career-summary">{entry.summary}</p> : null}
              {entry.details.length > 0 ? <ul>{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul> : null}
              {entry.tags.length > 0 ? <div className="tag-list">{entry.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
