import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "../utils/routeTransition";
import { useActiveSection, useTheme } from "./hooks";
import { Icon } from "./Icons";

const SECTIONS = [
  ["about", "About"],
  ["experience", "Experience"],
  ["writing", "Writing & Talks"],
  ["work", "Built"],
  ["contact", "Contact"],
];
const IDS = SECTIONS.map(([id]) => id);

export default function Nav({ profile, clock }) {
  const [theme, setTheme] = useTheme();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  const burgerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setStuck(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    if (open) sheetRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const wide = matchMedia("(min-width: 1021px)");
    const onWide = (e) => e.matches && setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.classList.remove("locked");
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const dark = theme === "dark";
  const toggleTheme = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTheme(dark ? "light" : "dark", { x: e.clientX || r.left + r.width / 2, y: e.clientY || r.top + r.height / 2 });
  };

  return (
    <>
      <header className={`nav${stuck ? " stuck" : ""}`}>
        <div className="wrap">
          <a className="brand" href="#top">{profile.name}</a>
          <nav className="links" aria-label="Main">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>
                {label}
              </a>
            ))}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">Resume ↗<span className="sr"> (LinkedIn, opens in a new tab)</span></a>
          </nav>
          <button className="theme" type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            <Icon name="sun" className="s" />
            <Icon name="moon" className="m" />
            <span className="knob">
              <Icon name="sun" className="s" />
              <Icon name="moon" className="m" />
            </span>
          </button>
          <TransitionLink className="ws-btn" to="/workspace" aria-label="Open the workspace">
            <span className="t">Workspace</span>
            <Icon name="arrow" width="15" height="15" className="ar" />
            <svg className="ti" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 4.5l4 3.5-4 3.5M8.5 12h5" />
            </svg>
            <span className="tm">IDE</span>
          </TransitionLink>
          <button
            ref={burgerRef}
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls="sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="bars" aria-hidden="true"><i /><i /></span>
            <span className="lb"><span>Menu</span><span>Close</span></span>
          </button>
        </div>
      </header>

      <div className={`sheet${open ? " open" : ""}`} id="sheet" ref={sheetRef} aria-label="Menu" inert={!open}>
        <nav aria-label="Main (mobile)">
          <ol>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "on" : undefined} onClick={() => setOpen(false)}>
                  {label}
                  <Icon name="arrow" className="ar" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="sfoot">
          <div className="row">
            <TransitionLink className="btn p" to="/workspace" onClick={() => setOpen(false)}>
              Workspace <Icon name="arrow" />
            </TransitionLink>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
          <div className="msoc">
            <a href={profile.linkedin}>Resume</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.discordUrl}>Discord</a>
          </div>
        </div>
      </div>
    </>
  );
}
