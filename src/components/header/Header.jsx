import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === pathname;
  const isCurrent = (to) =>
    pathname === to || (to === "/projects" && pathname.startsWith("/project/"));
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [
          toggleRef.current,
          ...menuRef.current.querySelectorAll("a"),
        ];
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      if (desktop.matches) setOpenPath(null);
    };
    desktop.addEventListener("change", handleResize);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", handleResize);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Gururaj HR home"
          onClick={() => setOpenPath(null)}
        >
          <span className="brand-mark" aria-hidden="true">
            g<span>.</span>
          </span>
          <span>
            gururaj<span className="brand-suffix">.hr</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              aria-current={isCurrent(to) ? "page" : undefined}
              className={`nav-link ${isCurrent(to) ? "is-active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a
          className="button button-small header-resume"
          href="/resume_gururaj.pdf"
          download="Gururaj_HR_Resume.pdf"
        >
          Résumé <Download size={15} />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav
          ref={menuRef}
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <p className="eyebrow">Take a look around</p>
          {links.map(({ label, to }, index) => (
            <Link
              key={to}
              to={to}
              aria-current={isCurrent(to) ? "page" : undefined}
              onClick={() => setOpenPath(null)}
              className={isCurrent(to) ? "is-active" : ""}
            >
              <span className="mobile-nav-number">0{index + 1}</span>
              {label}
              <ArrowUpRight size={25} />
            </Link>
          ))}
          <a
            className="button button-primary"
            href="/resume_gururaj.pdf"
            download="Gururaj_HR_Resume.pdf"
          >
            Download résumé <Download size={17} />
          </a>
          <p className="mobile-nav-note">
            Thoughtful interfaces. Powerful systems.
          </p>
        </nav>
      )}
    </header>
  );
}
