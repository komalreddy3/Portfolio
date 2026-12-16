import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon, Terminal } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { portfolioData as pd } from "../../data/portfolioData";

const SECTION_LINKS = [
  { id: "home", num: "00", label: "Home" },
  { id: "about", num: "01", label: "About" },
  { id: "experience", num: "02", label: "Experience" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "engineering", num: "04", label: "Engineering" },
  { id: "contact", num: "05", label: "Contact" },
];

export default function PortfolioNav({ activeSection = "home" }) {
  const { state, toggleDarkMode } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";
  const isEngineeringRoute = location.pathname.startsWith("/engineering");
  const isProjectRoute = location.pathname.startsWith("/projects");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false);
    if (isHome) {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  const getIsActive = (id) => {
    if (isEngineeringRoute) return id === "engineering";
    if (isProjectRoute) return id === "projects";
    if (isHome) return activeSection === id;
    return false;
  };

  return (
    <header className={`pf-nav-wrap${scrolled ? " scrolled" : ""}`} role="banner">
      <div className="pf-nav-shell">
        <div className="pf-nav-inner">
          <Link
            to="/"
            className="pf-brand"
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="pf-brand-mark" aria-hidden="true">KR</span>
            <span className="pf-brand-name">{pd.profile.name}</span>
          </Link>

          <nav className="pf-nav-links" aria-label="Primary navigation">
            {SECTION_LINKS.map((item) => {
              const active = getIsActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`pf-nav-link${active ? " active" : ""}`}
                  onClick={() => handleSectionNav(item.id)}
                >
                  <span className="pf-nav-num" aria-hidden="true">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <Link to="/workspace" className="pf-nav-workspace-link">
              <Terminal size={13} />
              <span>Workspace</span>
            </Link>
          </nav>

          <div className="pf-nav-actions">
            <button
              type="button"
              className="pf-theme-btn"
              onClick={toggleDarkMode}
              aria-label={state.darkMode ? "Switch to light theme" : "Switch to dark theme"}
              title={state.darkMode ? "Light theme" : "Dark theme"}
            >
              {state.darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              className="pf-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="pf-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="pf-container pf-mobile-drawer-inner">
            {SECTION_LINKS.map((item) => {
              const active = getIsActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`pf-mobile-link${active ? " active" : ""}`}
                  onClick={() => handleSectionNav(item.id)}
                >
                  <span className="pf-nav-num">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <Link to="/workspace" className="pf-mobile-workspace-btn">
              <Terminal size={15} />
              <span>Explore Developer Workspace</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
