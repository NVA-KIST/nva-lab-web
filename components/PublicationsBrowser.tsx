"use client";

import { useMemo, useState } from "react";
import type { Publication } from "@/lib/types";

const filters = [
  { key: "journal", label: "Journal" },
  { key: "conference", label: "Conference" },
  { key: "patent", label: "Patent" },
  { key: "international", label: "International" },
  { key: "domestic", label: "Domestic" }
] as const;

type FilterKey = (typeof filters)[number]["key"];

function tags(publication: Publication) {
  return [publication.type.toLowerCase(), publication.scope.toLowerCase()];
}

function typeClass(type: Publication["type"]) {
  return type === "Patent" ? "gold" : "blue";
}

export function PublicationsBrowser({ publications }: { publications: Publication[] }) {
  const [active, setActive] = useState<FilterKey[]>([]);

  const groups = useMemo(() => {
    const matches = (publication: Publication) =>
      active.length === 0 || tags(publication).some((tag) => active.includes(tag as FilterKey));
    const years = [...new Set(publications.map((publication) => publication.year))];
    return years
      .map((year) => ({ year, items: publications.filter((publication) => publication.year === year && matches(publication)) }))
      .filter((group) => group.items.length > 0);
  }, [active, publications]);

  const toggle = (key: FilterKey) => {
    setActive((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  };

  return (
    <>
      <div className="filter-row">
        <button className={`filter-chip ${active.length === 0 ? "active" : ""}`} onClick={() => setActive([])}>
          All
        </button>
        {filters.map((filter) => (
          <button
            className={`filter-chip ${active.includes(filter.key) ? "active" : ""}`}
            key={filter.key}
            onClick={() => toggle(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {groups.length ? (
        groups.map((group) => (
          <section className="publication-year" key={group.year}>
            <div className="section-label">{group.year}</div>
            <div className="publication-list">
              {group.items.map((publication) => (
                <article className="publication-item" key={publication.id}>
                  {publication.figureUrl ? (
                    <img className="publication-figure" src={publication.figureUrl} alt="" />
                  ) : (
                    <div className="publication-figure placeholder">figure</div>
                  )}
                  <div>
                    <div className="publication-badges">
                      <span className={`badge ${typeClass(publication.type)}`}>{publication.type}</span>
                      <span className="badge red">{publication.scope}</span>
                      {publication.status ? <span className="badge status">{publication.status}</span> : null}
                    </div>
                    <h3>{publication.title}</h3>
                    <div className="publication-meta">
                      {publication.authors} - {publication.venue}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="empty-state">No publications match the selected filters.</div>
      )}
    </>
  );
}
