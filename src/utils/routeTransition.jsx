import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router";

// View Transitions between the site and the workspace; plain navigation as a fallback

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const ready = (selector) =>
  new Promise((resolve) => {
    const start = performance.now();
    const check = () => {
      if (document.querySelector(selector) || performance.now() - start > 1500) resolve();
      else setTimeout(check, 16); // rAF pauses during the transition
    };
    check();
  });

export function TransitionLink({ to, kind, onClick, ...props }) {
  const navigate = useNavigate();

  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.startViewTransition || reduced()) return; // plain navigation
    e.preventDefault();

    const root = document.documentElement;
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--vt-t", `${r.top}px`);
    root.style.setProperty("--vt-l", `${r.left}px`);
    root.style.setProperty("--vt-b", `${innerHeight - r.bottom}px`);
    root.style.setProperty("--vt-r", `${innerWidth - r.right}px`);
    root.classList.add(kind === "back" ? "vt-back" : "vt-open");

    const t = document.startViewTransition(async () => {
      flushSync(() => navigate(to));
      if (kind !== "back") window.scrollTo(0, 0);
      await ready(kind === "back" ? ".site .hero" : ".ws-root .workspace-app-root");
    });
    // a skipped transition is fine
    t.ready.catch(() => {});
    t.updateCallbackDone.catch(() => {});
    t.finished.catch(() => {}).finally(() => root.classList.remove("vt-open", "vt-back"));
  };

  return <Link to={to} onClick={handle} {...props} />;
}
