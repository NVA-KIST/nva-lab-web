import Link from "next/link";

type HeaderProps = {
  active?: "home" | "director" | "students" | "publications" | "projects" | "contact" | "album" | "blogs";
};

export function Header({ active }: HeaderProps) {
  const membersActive = active === "director" || active === "students";
  const boardsActive = active === "album" || active === "blogs";

  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link href="/" aria-label="NVA Lab home" className="wordmark">
          <img src="/assets/nva-logo.png" alt="" aria-hidden="true" />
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
            Contact
          </Link>
        </nav>
      </div>
      <div className="accent-rule" />
    </header>
  );
}
