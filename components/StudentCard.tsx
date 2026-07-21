"use client";

import { useState } from "react";
import type { Member } from "@/lib/types";

function parseDegreeLines(degree: string) {
  const lines = degree
    .split(/(?:^|\n|\s)(?:[-•])\s+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.length ? lines : [degree.trim()];
}

export function StudentCard({ member }: { member: Member }) {
  const [open, setOpen] = useState(false);
  const hasDetails = Boolean(member.degree || member.interests.length);

  return (
    <article className="student-card">
      {member.photoUrl ? (
        <img className="student-photo" src={member.photoUrl} alt={member.name} />
      ) : (
        <div className="student-photo placeholder">photo</div>
      )}

      <div className="student-card-head">
        <h3>
          {member.name}
          {member.koreanName ? <span>{member.koreanName}</span> : null}
        </h3>
        {hasDetails ? (
          <button
            className={`student-toggle ${open ? "open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-label={open ? "Hide details" : "Show education and interests"}
            onClick={() => setOpen((current) => !current)}
          >
            <span aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {member.email ? (
        <a className="student-email" href={`mailto:${member.email}`}>
          {member.email}
        </a>
      ) : null}

      {open && hasDetails ? (
        <div className="student-card-details">
          {member.degree ? (
            <div className="student-detail-block">
              <div className="student-detail-label">Education</div>
              <ul className="student-degree-list">
                {parseDegreeLines(member.degree).map((line) => (
                  <li className="student-degree-item" key={line}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {member.interests.length ? (
            <div className="student-detail-block">
              <div className="student-detail-label">Research Interest</div>
              <div className="student-tags">
                {member.interests.map((interest) => (
                  <span className="tag" key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
