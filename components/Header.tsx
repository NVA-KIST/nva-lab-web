"use client";

import { withBasePath } from "@/lib/base-path";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type HeaderProps = {
  active?: "home" | "director" | "students" | "publications" | "projects" | "contact" | "album" | "blogs";
};

type MobileSection = "members" | "boards";

function MobileNavAccordion({
  label,
  open,
  active,
  onToggle,
  children
}: {
  label: string;
  open: boolean;
  active: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mobile-nav-section">
      <button
        className={`mobile-nav-item mobile-nav-toggle ${active ? "active" : ""}`}
        type="button"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{label}</span>
        <span className={`mobile-nav-chevron ${open ? "open" : ""}`} aria-hidden="true" />
      </button>
      <div className={`mobile-nav-sub ${open ? "open" : ""}`}>
        <div className="mobile-nav-sub-inner">{children}</div>
      </div>
    </div>
  );
}

export function Header({ active }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<MobileSection | null>(null);
  const membersActive = active === "director" || active === "students";
  const boardsActive = active === "album" || active === "blogs";

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setExpandedSection(null);
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    if (membersActive) setExpandedSection("members");
    else if (boardsActive) setExpandedSection("boards");
  }, [boardsActive, membersActive]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeMenu, menuOpen]);

  const toggleSection = (section: MobileSection) => {
    setExpandedSection((current) => (current === section ? null : section));
  };

  return (
    <header className="site-header">
      <div className="container nav-row">
        <button
          className="nav-menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => (menuOpen ? closeMenu() : openMenu())}
        >
          <span aria-hidden="true" />
        </button>

        <Link href="/" aria-label="NVA Lab home" className="wordmark" onClick={closeMenu}>
          <img src={withBasePath("/assets/nva-logo.png")} alt="" aria-hidden="true" />
          NVA Lab
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link className={`nav-link ${active === "home" ? "active" : ""}`} href="/">
            About
          </Link>
          <div className="members-menu">
            <Link className={`nav-link ${membersActive ? "active" : ""}`} href="/director">
              Members
            </Link>
            <div className="members-dropdown">
              <Link className={active === "director" ? "active" : ""} href="/director">
                Director
              </Link>
              <Link className={active === "students" ? "active" : ""} href="/students">
                Students
              </Link>
            </div>
          </div>
          <Link className={`nav-link ${active === "publications" ? "active" : ""}`} href="/publications">
            Publications
          </Link>
          <Link className={`nav-link ${active === "projects" ? "active" : ""}`} href="/projects">
            Projects
          </Link>
          <div className="boards-menu">
            <Link className={`nav-link ${boardsActive ? "active" : ""}`} href="/album">
              Boards
            </Link>
            <div className="boards-dropdown">
              <Link className={active === "album" ? "active" : ""} href="/album">
                Album
              </Link>
              <Link className={active === "blogs" ? "active" : ""} href="/blogs">
                Blogs
              </Link>
            </div>
          </div>
          <Link className={`nav-link ${active === "contact" ? "active" : ""}`} href="/contact">
            FAQ &amp; Contact
          </Link>
        </nav>
      </div>

      <div className={`mobile-nav-overlay ${menuOpen ? "open" : ""}`} onClick={closeMenu} aria-hidden="true" />

      <nav
        className={`mobile-nav-drawer ${menuOpen ? "open" : ""}`}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-drawer-inner">
          <Link className={`mobile-nav-item ${active === "home" ? "active" : ""}`} href="/" onClick={closeMenu}>
            About
          </Link>

          <MobileNavAccordion
            label="Members"
            open={expandedSection === "members"}
            active={membersActive}
            onToggle={() => toggleSection("members")}
          >
            <Link className={`mobile-nav-sublink ${active === "director" ? "active" : ""}`} href="/director" onClick={closeMenu}>
              Director
            </Link>
            <Link className={`mobile-nav-sublink ${active === "students" ? "active" : ""}`} href="/students" onClick={closeMenu}>
              Students
            </Link>
          </MobileNavAccordion>

          <Link className={`mobile-nav-item ${active === "publications" ? "active" : ""}`} href="/publications" onClick={closeMenu}>
            Publications
          </Link>
          <Link className={`mobile-nav-item ${active === "projects" ? "active" : ""}`} href="/projects" onClick={closeMenu}>
            Projects
          </Link>

          <MobileNavAccordion
            label="Boards"
            open={expandedSection === "boards"}
            active={boardsActive}
            onToggle={() => toggleSection("boards")}
          >
            <Link className={`mobile-nav-sublink ${active === "album" ? "active" : ""}`} href="/album" onClick={closeMenu}>
              Album
            </Link>
            <Link className={`mobile-nav-sublink ${active === "blogs" ? "active" : ""}`} href="/blogs" onClick={closeMenu}>
              Blogs
            </Link>
          </MobileNavAccordion>

          <Link className={`mobile-nav-item ${active === "contact" ? "active" : ""}`} href="/contact" onClick={closeMenu}>
            FAQ &amp; Contact
          </Link>
        </div>
      </nav>

      <div className="accent-rule" />
    </header>
  );
}
