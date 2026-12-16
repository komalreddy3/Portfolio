import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
} from "lucide-react";
import { portfolioData as pd } from "../../data/portfolioData";
import { useAppContext } from "../../context/AppContext";
import { assetUrl } from "../../utils/assets";
import ArchitectureDiagram from "./ArchitectureDiagram";

function ExpandableDetails({ id, items }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pf-expand-wrap">
      <button
        type="button"
        className="pf-expand-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={`details-${id}`}
      >
        <span>{open ? "Hide technical notes" : "Technical approach & decisions"}</span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {open && (
        <div id={`details-${id}`} className="pf-expand-panel">
          {items.map((block) => (
            <div key={block.label} className="pf-expand-block">
              <div className="pf-expand-label">{block.label}</div>
              {Array.isArray(block.content) ? (
                <ul className="pf-expand-list">
                  {block.content.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : (
                <p>{block.content}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const { openFile } = useAppContext();
  const navigate = useNavigate();

  const { engineeringWork, projects } = pd;
  const attendanceProj = projects.find((p) => p.id === "attendance-go");
  const mrsProj = projects.find((p) => p.id === "mrs");
  const simonProj = projects.find((p) => p.id === "simon-game");

  const openInWorkspace = (vfsPath) => {
    openFile(vfsPath);
    navigate("/workspace");
  };

  return (
    <section id="projects" className="pf-section pf-section-border">
      <div className="pf-container">
        <div className="pf-section-header">
          <span className="pf-section-num">03</span>
          <h2 className="pf-section-title">Selected Work &amp; Projects</h2>
          <p className="pf-section-lead">
            Company engineering work is explicitly attributed to the role; personal repositories include architecture notes and source links.
          </p>
        </div>

        {/* Part A: Engineering Work & System Contributions */}
        <div className="pf-work-subsection">
          <div className="pf-subhead-row">
            <h3 className="pf-subhead">Engineering Contributions</h3>
            <span className="pf-subhead-note">Non-confidential architectural overview</span>
          </div>

          <div className="pf-contrib-stack">
            {engineeringWork.map((work, index) => (
              <article
                key={work.id}
                className={`pf-contrib-item${index === 0 ? " featured" : ""}${index % 2 === 1 ? " reversed" : ""}`}
              >
                <div className="pf-contrib-copy">
                  <div className="pf-contrib-meta">
                    <span className="pf-attribution-badge">{work.attribution}</span>
                    <span className="pf-domain-label">{work.domain}</span>
                  </div>

                  <h4 className="pf-contrib-title">{work.title}</h4>
                  <p className="pf-contrib-desc">{work.shortDescription}</p>

                  <div className="pf-contrib-summary-grid">
                    <div>
                      <span className="pf-mini-label">Problem</span>
                      <p>{work.problem}</p>
                    </div>
                    <div>
                      <span className="pf-mini-label">My Contribution</span>
                      <p>{work.contribution}</p>
                    </div>
                  </div>

                  <ExpandableDetails
                    id={work.id}
                    items={[
                      { label: "Technical Approach", content: work.approach },
                      { label: "Engineering Decisions", content: work.decisions },
                    ]}
                  />

                  <div className="pf-tag-row">
                    {work.techStack.map((tech) => (
                      <span key={tech} className="pf-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pf-contrib-visual">
                  <ArchitectureDiagram type={work.diagramType} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part B: Personal & Open-Source Projects (Varied Layouts) */}
        <div className="pf-work-subsection">
          <div className="pf-subhead-row">
            <h3 className="pf-subhead">Personal Projects</h3>
            <a
              href={`${pd.profile.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-text-link"
            >
              <span>All repositories on GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* 1. Attendance-go — Full-width Backend Architecture Editorial Layout */}
          {attendanceProj && (
            <article className="pf-proj-featured">
              <div className="pf-proj-featured-left">
                <div className="pf-contrib-meta">
                  <span className="pf-attribution-badge personal">Personal Project</span>
                  <span className="pf-domain-label">{attendanceProj.category}</span>
                </div>
                <h4 className="pf-proj-title">
                  <Link to={`/projects/${attendanceProj.id}`}>
                    {attendanceProj.title}
                  </Link>
                </h4>
                <p className="pf-proj-desc">{attendanceProj.description}</p>
                <p className="pf-proj-detail">{attendanceProj.implementationDetails}</p>

                <div className="pf-tag-row">
                  {attendanceProj.techStack.map((t) => (
                    <span key={t} className="pf-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pf-proj-actions">
                  <Link
                    to={`/projects/${attendanceProj.id}`}
                    className="pf-btn pf-btn-primary pf-btn-sm"
                  >
                    <span>Case study</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href={attendanceProj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn-secondary pf-btn-sm"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <button
                    type="button"
                    className="pf-ghost-link"
                    onClick={() => openInWorkspace(`/projects/${attendanceProj.id}.md`)}
                  >
                    <FolderGit2 size={14} />
                    <span>Open in Workspace</span>
                  </button>
                </div>
              </div>

              <div className="pf-proj-featured-right">
                <ArchitectureDiagram type="attendance" />
                <div className="pf-module-strip">
                  {attendanceProj.modules.map((m) => (
                    <span key={m} className="pf-module-chip">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* 2. Alternating Image & Text + Compact Preview for MRS1_PD and Simon Game */}
          <div className="pf-proj-pair">
            {mrsProj && (
              <article className="pf-proj-editorial">
                {mrsProj.screenshot && (
                  <Link
                    to={`/projects/${mrsProj.id}`}
                    className="pf-proj-media-link"
                    aria-label={`View ${mrsProj.title} details`}
                  >
                    <div className="pf-proj-media">
                      <img
                        src={assetUrl(mrsProj.screenshot)}
                        alt={`${mrsProj.title} interface`}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                )}
                <div className="pf-proj-editorial-body">
                  <div className="pf-contrib-meta">
                    <span className="pf-attribution-badge personal">Personal Project</span>
                    <span className="pf-domain-label">{mrsProj.category}</span>
                  </div>
                  <h4 className="pf-proj-title">
                    <Link to={`/projects/${mrsProj.id}`}>{mrsProj.title}</Link>
                  </h4>
                  <p className="pf-proj-desc">{mrsProj.description}</p>
                  <p className="pf-proj-detail">{mrsProj.implementationDetails}</p>

                  <div className="pf-tag-row">
                    {mrsProj.techStack.map((t) => (
                      <span key={t} className="pf-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pf-proj-actions">
                    <Link to={`/projects/${mrsProj.id}`} className="pf-text-link">
                      <span>Details</span>
                      <ArrowRight size={13} />
                    </Link>
                    <a
                      href={mrsProj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pf-text-link"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13} />
                    </a>
                    {mrsProj.liveUrl && (
                      <a
                        href={mrsProj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-text-link"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    <button
                      type="button"
                      className="pf-ghost-link"
                      onClick={() => openInWorkspace(`/projects/${mrsProj.id}.md`)}
                    >
                      <FolderGit2 size={13} />
                      <span>Workspace</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {simonProj && (
              <article className="pf-proj-compact">
                <div className="pf-proj-compact-top">
                  {simonProj.screenshot && (
                    <Link
                      to={`/projects/${simonProj.id}`}
                      className="pf-proj-thumb-wrap"
                      aria-label={`View ${simonProj.title} details`}
                    >
                      <img
                        src={assetUrl(simonProj.screenshot)}
                        alt={`${simonProj.title} preview`}
                        loading="lazy"
                      />
                    </Link>
                  )}
                  <div>
                    <div className="pf-contrib-meta">
                      <span className="pf-attribution-badge personal">Personal Project</span>
                      <span className="pf-domain-label">{simonProj.category}</span>
                    </div>
                    <h4 className="pf-proj-title">
                      <Link to={`/projects/${simonProj.id}`}>{simonProj.title}</Link>
                    </h4>
                  </div>
                </div>

                <p className="pf-proj-desc">{simonProj.description}</p>
                <p className="pf-proj-detail">{simonProj.implementationDetails}</p>

                <div className="pf-tag-row">
                  {simonProj.techStack.map((t) => (
                    <span key={t} className="pf-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pf-proj-actions">
                  <Link to={`/projects/${simonProj.id}`} className="pf-text-link">
                    <span>Details</span>
                    <ArrowRight size={13} />
                  </Link>
                  <a
                    href={simonProj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-text-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                  {simonProj.liveUrl && (
                    <a
                      href={simonProj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pf-text-link"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="pf-ghost-link"
                    onClick={() => openInWorkspace(`/projects/${simonProj.id}.md`)}
                  >
                    <FolderGit2 size={13} />
                    <span>Workspace</span>
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
