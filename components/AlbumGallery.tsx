"use client";

import { useCallback, useEffect, useState } from "react";
import type { AlbumPhoto } from "@/lib/types";

function formatAlbumDate(date: string) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return date;
  return `${value.getFullYear()}.${String(value.getMonth() + 1).padStart(2, "0")}.${String(value.getDate()).padStart(2, "0")}`;
}

export function AlbumGallery({ photos }: { photos: AlbumPhoto[] }) {
  const [selected, setSelected] = useState<AlbumPhoto | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, selected]);

  if (!photos.length) {
    return <div className="empty-state">No album photos yet.</div>;
  }

  return (
    <>
      <div className="album-grid">
        {photos.map((photo) => (
          <button
            className="album-item"
            key={photo.id}
            type="button"
            aria-label={photo.caption || "View lab photo"}
            onClick={() => setSelected(photo)}
          >
            <img src={photo.photoUrl} alt="" />
          </button>
        ))}
      </div>

      {selected ? (
        <div className="album-lightbox" role="dialog" aria-modal="true" aria-label="Photo details" onClick={close}>
          <div className="album-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button className="album-lightbox-close" type="button" aria-label="Close" onClick={close}>
              Close
            </button>
            <img className="album-lightbox-image" src={selected.photoUrl} alt="" />
            <div className="album-lightbox-meta">
              <div className="album-lightbox-date">{formatAlbumDate(selected.date)}</div>
              {selected.caption ? <div className="album-lightbox-caption">{selected.caption}</div> : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
