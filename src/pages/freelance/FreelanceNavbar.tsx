import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { scrollToLenis } from "../../components/utils/lenisStore";

const FreelanceNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isFreelance = location.pathname === "/freelance";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (!isFreelance) {
      navigate("/freelance" + hash);
    } else {
      scrollToLenis(hash, { offset: -24, duration: 1.2 });
    }
  };

  return (
    <>
      <header className="fl-navbar-wrapper" role="banner">
        <nav className="fl-navbar" aria-label="Freelance navigation">
          {/* Logo & Brand */}
          <div className="fl-navbar-brand">
            <a
              href="/"
              className="fl-navbar-logo"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                navigate("/");
              }}
              aria-label="Go to portfolio homepage"
            >
              <img src="/logo.png" alt="Ritesh Patil Logo" />
              <span className="fl-navbar-logo-text">RITESH PATIL</span>
            </a>
            <span className="fl-nav-badge-pill">FREELANCE</span>
          </div>

          {/* Nav links (desktop) */}
          <ul className="fl-navbar-links" role="list">
            <li>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "#services")}
              >
                SERVICES
              </a>
            </li>
            <li>
              <a
                href="#case-studies"
                onClick={(e) => handleNavClick(e, "#case-studies")}
              >
                CASE STUDIES
              </a>
            </li>
            <li>
              <a
                href="#process"
                onClick={(e) => handleNavClick(e, "#process")}
              >
                PROCESS
              </a>
            </li>
            <li>
              <a
                href="#engagement"
                onClick={(e) => handleNavClick(e, "#engagement")}
              >
                ENGAGEMENT
              </a>
            </li>
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/");
                }}
                className="fl-nav-portfolio-link"
              >
                3D PORTFOLIO ↗
              </a>
            </li>
          </ul>

          {/* Primary CTA (desktop) */}
          <a
            href="#inquiry"
            className="fl-navbar-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollToLenis("#inquiry", { offset: -24, duration: 1.2 });
            }}
          >
            START A PROJECT ↗
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="fl-navbar-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="fl-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </nav>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <div id="fl-mobile-menu" className="fl-mobile-menu" data-lenis-prevent>
            <ul className="fl-mobile-menu-links" role="list">
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>
                  SERVICES
                </a>
              </li>
              <li>
                <a href="#case-studies" onClick={(e) => handleNavClick(e, "#case-studies")}>
                  CASE STUDIES
                </a>
              </li>
              <li>
                <a href="#process" onClick={(e) => handleNavClick(e, "#process")}>
                  PROCESS
                </a>
              </li>
              <li>
                <a href="#engagement" onClick={(e) => handleNavClick(e, "#engagement")}>
                  ENGAGEMENT
                </a>
              </li>
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    navigate("/");
                  }}
                >
                  3D PORTFOLIO ↗
                </a>
              </li>
            </ul>
            <a
              href="#inquiry"
              className="fl-mobile-menu-cta"
              onClick={(e) => handleNavClick(e, "#inquiry")}
            >
              START A PROJECT ↗
            </a>
          </div>
        )}
      </header>
    </>
  );
};

export default FreelanceNavbar;
