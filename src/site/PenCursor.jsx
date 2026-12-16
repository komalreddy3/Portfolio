import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./hooks";

// Dot cursor. Mouse only, off for reduced motion.
export default function PenCursor() {
  const curRef = useRef(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const root = document.documentElement;
    const cur = curRef.current;
    const lbl = cur.querySelector(".lbl");
    root.classList.add("pen-cur");

    let x = 0, y = 0, raf = 0;
    const frame = () => {
      raf = 0;
      cur.style.transform = `translate(${x}px,${y}px)`;
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (e.target.closest(".wsc")) {
        cur.classList.remove("on");
        return;
      }
      const icon = e.target.closest(".theme, .burger");
      const link = !icon && e.target.closest("a, button, summary, [role=button], label");
      const card = e.target.closest("[data-label]");
      const lab = card && !link && !icon;
      cur.classList.add("on");
      cur.classList.toggle("ring", !!icon);
      // light dot on blue
      cur.classList.toggle("inv", !!e.target.closest(".btn.p, .ws-btn:hover"));
      cur.classList.toggle("lab", !!lab);
      lbl.textContent = lab ? card.dataset.label : "";
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      cur.classList.remove("on");
    };
    const onDown = () => cur.classList.add("press");
    const onUp = () => cur.classList.remove("press");

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("pen-cur");
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="cur" ref={curRef} aria-hidden="true">
        <span className="go" />
        <span className="lbl" />
      </div>
    </>
  );
}
