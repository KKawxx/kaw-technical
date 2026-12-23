"use client";

import { useState } from "react";

type ContactComposerProps = { email: string };

export function ContactComposer({ email }: ContactComposerProps) {
  const [subject, setSubject] = useState("Network engineering opportunity");
  const [message, setMessage] = useState("Hi Kaw,\n\nI'd like to connect about...");
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  return (
    <div className="blood-contact-composer">
      <p className="eyebrow">COMPOSE A DIRECT CONNECTION</p>
      <label>Subject<input value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={120} /></label>
      <label>Message<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} maxLength={2000} /></label>
      <a className="blood-compose-link" href={href}>OPEN EMAIL DRAFT <span>↗</span></a>
      <p>Your email app opens with this subject and message ready to edit.</p>
    </div>
  );
}
