import React from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { portfolioData as pd } from "../../data/portfolioData";
import { assetUrl } from "../../utils/assets";

export default function HeroSection() {
  const { profile, education } = pd;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="pf-hero">
      <div className="pf-container pf-hero-frame">
        {/* Registration crosshairs at architectural frame intersections */}
        <span className="pf-crosshair pf-ch-tl" aria-hidden="true">+</span>
        <span className="pf-crosshair pf-ch-tr" aria-hidden="true">+</span>
        <span className="pf-crosshair pf-ch-bl" aria-hidden="true">+</span>
        <span className="pf-crosshair pf-ch-br" aria-hidden="true">+</span>

        {/* Top Micro-Metadata Strip (KARO / Haptikos inspired) */}
        <div className="pf-hero-topbar">
          <span className="pf-meta-token">
            <span className="pf-status-dot" aria-hidden="true" />
            <span>(SOFTWARE ENGINEER)</span>
          </span>
          <span className="pf-meta-token pf-meta-center">
            ({profile.currentCompany.toUpperCase()} · MEDICAL IMAGING)
          </span>
          <span className="pf-meta-token">
            ({profile.location.toUpperCase()})
          </span>
        </div>

        {/* Oversized Editorial Display Block */}
        <div className="pf-hero-display-wrap">
          <h1 className="pf-hero-title" aria-label={profile.name}>
            <span className="pf-hero-line">Komal</span>
            <span className="pf-hero-line pf-hero-line-indent">
              Reddy
              <span className="pf-title-tag" aria-hidden="true">
                {profile.role}
              </span>
            </span>
          </h1>
        </div>

        {/* Asymmetric 60/40 Hairline Split: Statement + Two-Column Context vs. Layered Portrait Specimen */}
        <div className="pf-hero-split">
          <div className="pf-hero-left">
            <p className="pf-hero-statement">
              I build software and backend systems that solve{" "}
              <em className="pf-serif-em">real-world problems</em>.
            </p>

            <div className="pf-hero-columns">
              <p>
                At{" "}
                <a
                  href={profile.currentCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-inline-link"
                >
                  {profile.currentCompany}
                </a>
                , I work on medical imaging software—contributing to DICOM workflows, HL7 V2 healthcare integrations, and backend services used in clinical products.
              </p>
              <p>
                B.Tech in CSE from {education.shortName} ({education.cpi} CPI, Institute &amp; Chairman&apos;s Gold Medals). Previously worked on Go CLI tooling and Kubernetes automation at Devtron Inc.
              </p>
            </div>

            <div className="pf-hero-cta">
              <button
                type="button"
                className="pf-btn pf-btn-primary"
                onClick={() => scrollToSection("projects")}
              >
                <span>Explore selected work</span>
                <ArrowDown size={15} />
              </button>
              <Link to="/engineering" className="pf-btn pf-btn-secondary">
                <span>Engineering notes</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="pf-hero-socials" aria-label="Profile links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-social-link"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-social-link"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a href={`mailto:${profile.email}`} className="pf-social-link">
                <Mail size={13} />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          <aside className="pf-hero-right" aria-label="Portrait and credentials">
            <div className="pf-specimen-stack">
              <div className="pf-specimen-backplate" aria-hidden="true" />
              <figure className="pf-specimen-card">
                <div className="pf-specimen-head">
                  <span>FIG. 01</span>
                  <span>PORTRAIT</span>
                </div>
                <div className="pf-specimen-matte">
                  <img
                    src={assetUrl(profile.avatar)}
                    alt={`${profile.name} portrait illustration`}
                    className="pf-portrait-img"
                  />
                </div>
                <figcaption className="pf-specimen-caption">
                  <div className="pf-caption-row">
                    <span className="pf-caption-key">Role</span>
                    <span className="pf-caption-val">{profile.status}</span>
                  </div>
                  <div className="pf-caption-row">
                    <span className="pf-caption-key">Education</span>
                    <span className="pf-caption-val">
                      {education.shortName} · {education.cpi} CPI
                    </span>
                  </div>
                  <div className="pf-caption-row">
                    <span className="pf-caption-key">Honors</span>
                    <span className="pf-caption-val">Institute &amp; Chairman&apos;s Gold Medals</span>
                  </div>
                </figcaption>
              </figure>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
