import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TransitionLink } from "../utils/routeTransition";
import { loadWorkspace } from "../workspaceLoader";
import { portfolioData as pd } from "../data/portfolioData";
import posts from "../data/posts.json";
import { assetUrl } from "../utils/assets";
import { durationSince, prefersReducedMotion, useClock, useReveal } from "./hooks";
import { Icon, Sprite } from "./Icons";
import Nav from "./Nav";
import PenCursor from "./PenCursor";
import "./site.css";

const PORTRAIT_SIZES = "(max-width: 1020px) 210px, 320px";

const { profile, education, experience, projects, tools } = pd;

export default function HomePage() {
  const rootRef = useRef(null);
  const clock = useClock(profile.timezone);
  useReveal(rootRef);

  useEffect(() => {
    document.title = "Komal Reddy K";
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2000));
    idle(loadWorkspace);
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      const go = () => target.scrollIntoView({ behavior: "instant" });
      requestAnimationFrame(go);
      document.fonts?.ready.then(go);
      if (document.readyState !== "complete") addEventListener("load", go, { once: true });
    }
  }, []);

  return (
    <div className="site" ref={rootRef}>
      <Sprite />
      <a className="skip" href="#main">Skip to content</a>
      <Nav profile={profile} clock={clock} />
      <main id="main">
        <span id="top" />
        <Hero />
        <Tools />
        <About />
        <Experience />
        <Writing />
        <Work />
        <WorkspaceTeaser />
        <Contact />
      </main>
      <div className="wrap">
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Hyderabad · <span className="clock">{clock}</span> IST</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
      <PenCursor />
    </div>
  );
}

const MARKS = {
  u: { box: "0 0 240 14", d: "M3 9C50 4 95 11 140 7S215 4 237 8" },
  c: { box: "0 0 300 100", d: "M168 8C88 2 14 18 10 50C6 84 92 96 168 93C246 90 294 74 290 44C286 14 214 2 120 12" },
  q: { box: "0 0 240 14", d: "M3 7Q13 1 23 7T43 7T63 7T83 7T103 7T123 7T143 7T163 7T183 7T203 7T223 7T237 7" },
};
const PITCH = [
  { mark: "u", text: "Software Engineer", end: ",", note: "at AppZoy since July 2024" },
  { mark: "c", text: "gold medallist", end: ",", note: `two of them, NIT Manipur, ${education.cpi} CPI` },
  { mark: "q", text: "loves writing docs", end: ".", note: "technical docs, and keeping them up to date" },
];

function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const fit = () =>
      ref.current?.querySelectorAll("svg[data-box]").forEach((svg) => {
        const { width: w, height: h } = svg.getBoundingClientRect();
        if (!w || !h) return;
        const [, , bw, bh] = svg.dataset.box.split(" ").map(Number);
        const path = svg.querySelector("path");
        let k = 0;
        const d = path.dataset.d.replace(/-?\d*\.?\d+/g, (n) => (+n * (k++ % 2 ? h / bh : w / bw)).toFixed(1));
        svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
        path.setAttribute("d", d);
      });
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="wrap">
        <div className="mgrid">
          <h1 className="pitch" aria-label={`${profile.name}. Software Engineer, gold medallist, loves writing docs.`}>
            {PITCH.map((l, i) => (
              <span key={l.mark} className={`ln l${i + 1}`} aria-hidden="true">
                <span>
                  <span className={`mk ${l.mark}`}>
                    {l.text}
                    <svg viewBox={MARKS[l.mark].box} data-box={MARKS[l.mark].box} preserveAspectRatio="none">
                      <path className="draw" pathLength="1" d={MARKS[l.mark].d} data-d={MARKS[l.mark].d} />
                    </svg>
                  </span>
                  {l.end}
                </span>
                <span className="pn">
                  <Icon name="pen-arrow" />
                  {l.note}
                </span>
              </span>
            ))}
          </h1>
          <figure className="por">
            <div className="pop">
              <span className="bgc" />
              <svg className="loop" viewBox="0 0 200 200" data-box="0 0 200 200" aria-hidden="true">
                <path className="draw" pathLength="1" data-d="M112 8C52 4 8 44 10 100C12 158 62 194 112 190C166 186 196 146 192 96C188 42 146 8 84 14" d="M112 8C52 4 8 44 10 100C12 158 62 194 112 190C166 186 196 146 192 96C188 42 146 8 84 14" />
              </svg>
              <span className="in">
                <img src={assetUrl(profile.avatar)} srcSet={`${assetUrl("/komal-400.webp")} 400w, ${assetUrl("/komal-640.webp")} 640w, ${assetUrl(profile.avatar)} 920w`} sizes={PORTRAIT_SIZES} alt={profile.name} width="920" height="920" fetchPriority="high" />
              </span>
            </div>
            <figcaption>
              <Icon name="pen-arrow" />
              that's me
            </figcaption>
          </figure>
        </div>
        <div className="hfoot">
          <div className="acts">
            <a className="btn p" href="#work">See what I've built <Icon name="down" /></a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <div id="tools" className="wrap tl-a" aria-label="Tools I work with">
      <p className="tl-a-note">
        <span className="tl-a-lbl">things I work with<Icon name="pen-arrow" /></span>
        {tools.map((x, i) => (
          <span key={x} className="tl-a-tool">{x}{i < tools.length - 1 && <i>,</i>}</span>
        ))}
      </p>
    </div>
  );
}

function About() {
  const notes = profile.notes;
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="sh reveal"><h2>About</h2></div>
        <div className="ab">
          <div className="ab-txt reveal">{profile.intro.map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="ab-notes reveal">
            {notes.map(([k, v]) => (
              <li key={k}>
                <span className="k">{k}<Icon name="pen-arrow" /></span>
                <span className="v">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Row({ id, open, onToggle, current, year, role, org, badge, dur, children }) {
  return (
    <div className={`xr${current ? " current" : ""}${open ? " open" : ""}`}>
      <button className="xh" type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="yr">{year}</span>
        <span className="role">
          {role} <span>at {org}</span>
          {badge && <span className="now"><span className="dot" />Current</span>}
        </span>
        <span className="dur">{dur}</span>
        <span className="pm"><Icon name="plus" /></span>
      </button>
      <div className="xb" id={id}>
        <div>
          <div className="xin">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  const [open, setOpen] = useState(() => new Set(["appzoy"]));
  const toggle = (id) =>
    setOpen((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <section className="sec" id="experience" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh reveal"><h2>Experience</h2></div>
        <div className="xp reveal">
          {experience.map((x) => (
            <Row
              key={x.id}
              id={`x-${x.id}`}
              open={open.has(x.id)}
              onToggle={() => toggle(x.id)}
              current={x.isCurrent}
              badge={x.isCurrent}
              year={x.yearLabel}
              role={x.role}
              org={x.shortCompany || x.company}
              dur={x.isCurrent ? `${durationSince(x.start)} · Remote` : x.durationLabel}
            >
              <div className="meta">{x.meta.map((m, i) => <span key={m}>{i > 0 && <br />}{m}</span>)}</div>
              <div>
                <ul>{x.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="tools">{x.techStack.join(", ")}</p>
              </div>
            </Row>
          ))}
        </div>
        <h3 className="xlabel reveal">Education</h3>
        <div className="xp reveal">
          <Row
            id="x-edu"
            open={open.has("edu")}
            onToggle={() => toggle("edu")}
            year="2020 — 2024"
            role="B.Tech, Computer Science"
            org={education.shortName}
            dur={`${education.cpi} CPI`}
          >
            <div className="meta">{education.institution}</div>
            <div>
              <p>Graduated with the {education.honors[0]} and the {education.honors[1]}.</p>
              <p className="tools">Data structures, Algorithms, Operating systems, Computer networks, DBMS, C and C++</p>
            </div>
          </Row>
        </div>
      </div>
    </section>
  );
}

function Cover({ cover }) {
  if (cover.type === "type")
    return (
      <div className="cov type"><div><b>{cover.title}</b><i>{cover.sub}</i></div></div>
    );
  if (cover.type === "logo")
    return (
      <div className="cov ink"><img src={assetUrl(cover.src)} alt={cover.alt} loading="lazy" /><span>{cover.note}</span></div>
    );
  if (cover.type === "shot")
    return (
      <div className="cov shot"><img src={assetUrl(cover.src)} alt={cover.alt} loading="lazy" width="1280" height="800" /></div>
    );
  return (
    <div className="cov"><img src={assetUrl(cover.src)} alt={cover.alt} loading="lazy" /></div>
  );
}

function Work() {
  return (
    <section className="sec" id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh reveal"><h2>Things I've built or contributed to</h2></div>
        <div className="wg">
          {projects.map((p) => (
            <article key={p.id} className={`pj${p.wide ? " wide" : ""} reveal`}>
              <Cover cover={p.cover} />
              <div className="pb">
                <span className="kind">{p.kind}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.wide && <p className="tools">{p.techStack.join(", ")}</p>}
                <div className="pl">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <Icon name="arrow" width="14" height="14" />
                      <span className="sr">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lightbox({ photos, index, onClose, onMove }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (index == null) { if (d.open) d.close(); return; }
    if (!d.open) d.showModal();
  }, [index]);
  useEffect(() => {
    if (index == null || photos.length < 2) return;
    const key = (e) => {
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index, photos.length, onMove]);
  const p = index == null ? null : photos[index];
  return (
    <dialog ref={ref} className="pv" aria-label="Photo" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {p && (
        <>
          <img key={p.src} src={assetUrl(p.src)} alt={p.alt} width={p.w} height={p.h} fetchPriority="high"
            style={{ "--r": p.w / p.h, backgroundImage: `url(${assetUrl(p.thumb || p.src)})` }} />
          <button className="pv-x" type="button" onClick={onClose} aria-label="Close photo"><Icon name="plus" /></button>
          {photos.length > 1 && (
            <div className="pv-nav">
              <button type="button" onClick={() => onMove(-1)} aria-label="Previous photo">←</button>
              <span>{index + 1} / {photos.length}</span>
              <button type="button" onClick={() => onMove(1)} aria-label="Next photo">→</button>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}

const monthYear = (d) => d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const cover = (c, w) => (c.startsWith("http") ? c : `https://miro.medium.com/v2/resize:fit:${w}/${c}`);
const SLIM_SHOWN = 3;

function Writing() {
  const [view, setView] = useState(null);
  const [all, setAll] = useState(false);
  const talk = view && pd.talks.find((t) => t.id === view[0]);
  const list = useRef(null);
  useEffect(() => {
    const el = list.current;
    const warm = () => pd.talks.forEach((t) => t.photos?.forEach((p) => { new Image().src = assetUrl(p.src); }));
    if (!("IntersectionObserver" in window)) return warm();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { warm(); io.disconnect(); } }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const move = (step) => setView(([id, i]) => {
    const n = pd.talks.find((t) => t.id === id).photos.length;
    return [id, (i + step + n) % n];
  });
  const featured = [
    ...posts.slice(0, 2).map((p) => ({ kind: "post", key: p.id, date: new Date(p.date), p })),
    ...pd.talks.map((t) => ({ kind: "talk", key: t.id, date: new Date(`1 ${t.date} UTC`), t })),
  ].sort((a, b) => b.date - a.date);
  const older = posts.slice(2);
  const slim = all ? older : older.slice(0, SLIM_SHOWN);
  const ext = { target: "_blank", rel: "noreferrer" };
  return (
    <section className="sec wr" id="writing" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh reveal"><h2>Writing &amp; Talks</h2></div>
        <ul className="wr-list" ref={list}>
          {featured.map(({ kind, key, date, p, t }) => kind === "post" ? (
            <li key={key} className="reveal">
              <span className="d">{monthYear(date)}</span>
              <div>
                <span className="kind">Post</span>
                <h3><a href={p.url} {...ext}>{p.title}</a></h3>
                <p>{p.excerpt}</p>
                <p className="meta">{p.readMin} min read · <a href={p.url} {...ext}>Medium ↗</a></p>
              </div>
              {p.cover && (
                <a className="print" href={p.url} {...ext} tabIndex={-1} aria-hidden="true">
                  <span className="fr post">
                    <img src={cover(p.cover, 1000)} srcSet={`${cover(p.cover, 600)} 600w, ${cover(p.cover, 1000)} 1000w`}
                      sizes="(max-width: 720px) 92vw, 280px" alt="" loading="lazy" />
                  </span>
                </a>
              )}
            </li>
          ) : (
            <li key={key} className="reveal">
              <span className="d">{t.date}</span>
              <div>
                <span className="kind">Talk</span>
                <h3>{t.title}</h3>
                <p>{t.summary} {t.topics}</p>
                <p className="meta">{t.where}{t.photos?.length ? ` · ${t.photos.length} photo${t.photos.length > 1 ? "s" : ""}` : ""}</p>
              </div>
              {t.photos?.length > 0 && (
                <a className={`print${t.photos.length > 1 ? " two" : ""}`} href={assetUrl(t.photos[0].src)}
                  aria-label={`Open photos from ${t.title}`} onClick={(e) => { e.preventDefault(); setView([t.id, 0]); }}>
                  {t.photos.slice(0, 2).map((ph) => (
                    <span key={ph.src} className="fr">
                      <img src={assetUrl(ph.thumb || ph.src)} alt="" width={ph.w} height={ph.h} loading="lazy" />
                    </span>
                  ))}
                </a>
              )}
            </li>
          ))}
          {slim.map((p) => (
            <li key={p.id} className="sm reveal">
              <span className="d">{monthYear(new Date(p.date))}</span>
              <h3><a href={p.url} {...ext}>{p.title}</a></h3>
              <span className="meta">{p.readMin} min read ↗</span>
            </li>
          ))}
          {posts.length === 0 && (
            <li className="reveal">
              <span className="d soon">soon<Icon name="pen-arrow" /></span>
              <div><p>First few posts on the way.</p></div>
            </li>
          )}
        </ul>
        {posts.length > 0 && (
          <div className="wr-end reveal">
            <a className="more" href={pd.profile.medium} {...ext}>All posts on Medium ↗</a>
            {older.length > SLIM_SHOWN && (
              <button type="button" className="med" onClick={() => setAll((v) => !v)} aria-expanded={all}>
                {all ? "Show fewer" : `Show ${older.length - SLIM_SHOWN} more here`}
              </button>
            )}
          </div>
        )}
        <Lightbox photos={talk ? talk.photos : []} index={view ? view[1] : null} onClose={() => setView(null)} onMove={move} />
      </div>
    </section>
  );
}

const TTY = [
  ["cmd", "whoami"],
  ["out", `${profile.name} · ${profile.status}`],
  ["cmd", "ls"],
  ["out", "README.md  contact.md  experience/  git/  profile/  projects/"],
  ["cmd", "git log --oneline -3"],
  ["out", "8f21a9c Joined AppZoy as a Software Engineer\n3d84b10 Kubernetes auto-remediation in Go at Devtron\n1a08f3d Completed B.Tech in CSE at NIT Manipur"],
];

function Terminal() {
  const ref = useRef(null);
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    const el = ref.current;
    let timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        if (prefersReducedMotion()) {
          setLines(TTY.map(([k, t]) => ({ k, t })));
          return;
        }
        let i = 0;
        const step = () => {
          if (i >= TTY.length) return;
          const [k, t] = TTY[i++];
          if (k === "out") {
            setLines((l) => [...l, { k, t }]);
            later(step, 350);
            return;
          }
          let c = 0;
          const typeCh = () => {
            setTyping(t.slice(0, c));
            if (c++ < t.length) later(typeCh, 55);
            else {
              setTyping("");
              setLines((l) => [...l, { k, t }]);
              later(step, 250);
            }
          };
          typeCh();
        };
        step();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="term" aria-hidden="true">
      <div className="tbar"><i /><i /><i /><span style={{ marginLeft: 8 }}>komal@workspace</span></div>
      <pre ref={ref}>
        {lines.map((l, i) =>
          l.k === "cmd" ? (
            <span key={i}><span className="pr">~ $</span> {l.t}{"\n"}</span>
          ) : (
            <span key={i} className="dim">{l.t}{"\n"}</span>
          )
        )}
        <span className="pr">~ $</span> {typing}<span className="caret" />
      </pre>
    </div>
  );
}

function WorkspaceTeaser() {
  return (
    <section className="sec" id="workspace" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="wsc reveal">
          <div>
            <h2>Prefer a terminal?</h2>
            <p>I built an IDE-style version of this site, with a file explorer, a terminal and a git-style view of my career. It's a side project to poke around in.</p>
            <TransitionLink className="btn" to="/workspace">Open the workspace <Icon name="arrow" /></TransitionLink>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ext = { target: "_blank", rel: "noreferrer" };
  return (
    <section className="sec ct" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh reveal"><h2>Contact</h2></div>
        <p className="ct-line reveal">
          Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          <br />
          I'm also on <a href={profile.github} {...ext}>GitHub</a>, <a href={profile.linkedin} {...ext}>LinkedIn</a> and <a href={profile.discordUrl} {...ext}>Discord</a>.
        </p>
      </div>
    </section>
  );
}
