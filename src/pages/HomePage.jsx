import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import PortfolioNav from "../components/portfolio/PortfolioNav";
import HeroSection from "../components/portfolio/HeroSection";
import AboutSection from "../components/portfolio/AboutSection";
import ExperienceSection from "../components/portfolio/ExperienceSection";
import ProjectsSection from "../components/portfolio/ProjectsSection";
import EngineeringSection from "../components/portfolio/EngineeringSection";
import WorkspaceTeaser from "../components/portfolio/WorkspaceTeaser";
import ContactSection from "../components/portfolio/ContactSection";
import PortfolioFooter from "../components/portfolio/PortfolioFooter";

const OBSERVED_IDS = ["home", "about", "experience", "projects", "engineering", "contact"];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home");
  const shellRef = useRef(null);
  const location = useLocation();

  // Scroll to target section when navigating back from a subpage
  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      setTimeout(() => {
        if (targetId === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 40);
    }
  }, [location.state]);

  // Track active section in nav
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Subtle cursor-following ambient spotlight (inspired by Brittany Chiang / Superhero)
  useEffect(() => {
    const el = shellRef.current;
    if (!el || typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const onMove = (e) => {
      el.style.setProperty("--pointer-x", `${e.clientX}px`);
      el.style.setProperty("--pointer-y", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={shellRef} className="pf-shell">
      <div className="pf-ambient-glow" aria-hidden="true" />
      <PortfolioNav activeSection={activeSection} />
      <main className="pf-main">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <EngineeringSection />
        <WorkspaceTeaser />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
