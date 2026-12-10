import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#home", icon: "bx-home", label: "Home" },
  { href: "#about", icon: "bx-user", label: "About" },
  { href: "#skills", icon: "bx-code-alt", label: "Skills" },
  { href: "#resume", icon: "bx-file", label: "Resume" },
  { href: "#work", icon: "bx-briefcase-alt-2", label: "Projects" },
  { href: "#contact", icon: "bx-message-square-dots", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [inHeader, setInHeader] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const isScrolled = y >= 24;
      setScrolled(isScrolled);
      setInHeader(isScrolled);

      document.querySelectorAll("section[id]").forEach((sec) => {
        const top = sec.offsetTop - 100;
        const height = sec.offsetHeight;
        if (y >= top && y < top + height) {
          setActiveId(sec.getAttribute("id"));
        }
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`header ${scrolled ? "scroll-header" : ""} ${inHeader ? "has-zigzag" : ""}`}
        id="header"
      >
        <nav className="nav container">
          <a href="#" className="nav__logo">
            Pranvi<span className="nav__logo-dot">.</span>
          </a>

          <div className="nav__actions">
            <a
              href="/assets/pdf/Pranvi-Srivastava-Resume.pdf"
              download="Pranvi-Srivastava-Resume.pdf"
              className="nav__resume-btn"
            >
              <i className="bx bx-download" /> Resume
            </a>

            <button
              type="button"
              className="nav__hamburger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <i className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Hamburger Drawer */}
      <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}>
        <ul className="mobile-drawer__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`mobile-drawer__link ${activeId === item.href.slice(1) ? "is-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                <i className={`bx ${item.icon}`} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop Icon Dock */}
      <div className={`nav__menu ${inHeader ? "nav__menu--docked-top" : ""}`}>
        <ul className="nav__list">
          {NAV_ITEMS.map((item) => (
            <li className="nav__item" key={item.href}>
              <a
                href={item.href}
                title={item.label}
                className={`nav__link ${activeId === item.href.slice(1) ? "active-link" : ""}`}
              >
                <i className={`bx ${item.icon}`} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
