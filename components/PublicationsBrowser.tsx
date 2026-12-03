"use client";

import { RichText } from "@/components/RichText";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Publication } from "@/lib/types";

const typeFilters = [
  { key: "journal", label: "Journal" },
  { key: "conference", label: "Conference" },
  { key: "patent", label: "Patent" }
] as const;

const scopeFilters = [
  { key: "international", label: "International" },
  { key: "domestic", label: "Domestic" }
] as const;

type TypeFilterKey = (typeof typeFilters)[number]["key"];
type ScopeFilterKey = (typeof scopeFilters)[number]["key"];

function typeClass(type: Publication["type"]) {
  return type === "Patent" ? "gold" : "blue";
}

export function PublicationsBrowser({ publications }: { publications: Publication[] }) {
  const [activeType, setActiveType] = useState<TypeFilterKey | null>(null);
  const [activeScope, setActiveScope] = useState<ScopeFilterKey | null>(null);
  const [selectedFigure, setSelectedFigure] = useState<Publication | null>(null);

  const closeFigure = useCallback(() => setSelectedFigure(null), []);

  useEffect(() => {
    if (!selectedFigure) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeFigure();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeFigure, selectedFigure]);

  const groups = useMemo(() => {
    const matches = (publication: Publication) => {
      const publicationType = publication.type.toLowerCase();
      const publicationScope = publication.scope.toLowerCase();
      return (!activeType || publicationType === activeType) && (!activeScope || publicationScope === activeScope);
    };
    const years = [...new Set(publications.map((publication) => publication.year))].sort((a, b) => b - a);
    return years
      .map((year) => ({ year, items: publications.filter((publication) => publication.year === year && matches(publication)) }))
      .filter((group) => group.items.length > 0);
  }, [activeScope, activeType, publications]);

  const hasActive = activeType || activeScope;
  const toggleType = (key: TypeFilterKey) => setActiveType((current) => (current === key ? null : key));
  const toggleScope = (key: ScopeFilterKey) => setActiveScope((current) => (current === key ? null : key));

  return (
    <>
      <div className="filter-row">
        <button
          className={`filter-chip ${!hasActive ? "active" : ""}`}
          onClick={() => {
            setActiveType(null);
            setActiveScope(null);
          }}
        >
          All
        </button>
        {typeFilters.map((filter) => (
          <button
            className={`filter-chip ${activeType === filter.key ? "active" : ""}`}
            key={filter.key}
            onClick={() => toggleType(filter.key)}
          >
            {filter.label}
          </button>
        ))}
        {scopeFilters.map((filter) => (
          <button
            className={`filter-chip ${activeScope === filter.key ? "active" : ""}`}
            key={filter.key}
            onClick={() => toggleScope(filter.key)}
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
                    <button
                      className="publication-figure-button"
                      type="button"
                      aria-label={`View figure for ${publication.title}`}
                      onClick={() => setSelectedFigure(publication)}
                    >
                      <img className="publication-figure" src={publication.figureUrl} alt="" />
                    </button>
                  ) : (
                    <div className="publication-figure placeholder">figure</div>
                  )}
                  <div>
                    <div className="publication-badges">
                      <span className={`badge ${typeClass(publication.type)}`}>{publication.type}</span>
                      <span className="badge red">{publication.scope}</span>
                      {publication.status ? <span className="badge status">{publication.status}</span> : null}
                      {publication.index ? <span className="badge gold">{publication.index}</span> : null}
                    </div>
                    <h3>{publication.title}</h3>
                    <div className="publication-meta">
                      {publication.authorsRich?.length ? <RichText segments={publication.authorsRich} /> : publication.authors}
                      {" - "}
                      {publication.venue}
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

      {selectedFigure?.figureUrl ? (
        <div
          className="album-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Publication figure"
          onClick={closeFigure}
        >
          <div className="album-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button className="album-lightbox-close" type="button" aria-label="Close" onClick={closeFigure}>
              Close
            </button>
            <img className="album-lightbox-image" src={selectedFigure.figureUrl} alt="" />
            <div className="album-lightbox-meta">
              <div className="album-lightbox-caption">{selectedFigure.title}</div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
