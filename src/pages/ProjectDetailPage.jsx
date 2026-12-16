import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, FolderGit2, Check } from "lucide-react";
import { portfolioData as pd } from "../data/portfolioData";
import { useAppContext } from "../context/AppContext";
import { assetUrl } from "../utils/assets";
import PortfolioNav from "../components/portfolio/PortfolioNav";
import PortfolioFooter from "../components/portfolio/PortfolioFooter";
import ArchitectureDiagram from "../components/portfolio/ArchitectureDiagram";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const { openFile } = useAppContext();
  const navigate = useNavigate();

  const project = pd.projects.find((p) => p.id === projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="pf-shell">
        <PortfolioNav />
        <main className="pf-main pf-container pf-not-found">
          <h1>Project not found</h1>
          <p>The requested project page does not exist.</p>
          <Link to="/" className="pf-btn pf-btn-primary">
            <ArrowLeft size={15} />
            <span>Back to portfolio</span>
          </Link>
        </main>
        <PortfolioFooter />
      </div>
    );
  }

  const otherProjects = pd.projects.filter((p) => p.id !== project.id);

  return (
    <div className="pf-shell">
      <PortfolioNav />
      <main className="pf-main">
        <article className="pf-detail-page">
          <div className="pf-container pf-detail-container">
            <Link to="/" className="pf-back-link">
              <ArrowLeft size={14} />
              <span>Back to portfolio</span>
            </Link>

            <header className="pf-detail-header">
              <div className="pf-contrib-meta">
                <span className="pf-attribution-badge personal">{project.repoName}</span>
                <span className="pf-domain-label">{project.category}</span>
                <span className="pf-domain-label">{project.status}</span>
              </div>
              <h1 className="pf-detail-title">{project.title}</h1>
              <p className="pf-detail-lead">{project.description}</p>

              <div className="pf-proj-actions">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn-primary pf-btn-sm"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-btn pf-btn-secondary pf-btn-sm"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  type="button"
                  className="pf-btn pf-btn-secondary pf-btn-sm"
                  onClick={() => {
                    openFile(`/projects/${project.id}.md`);
                    navigate("/workspace");
                  }}
                >
                  <FolderGit2 size={14} />
                  <span>Inspect in Workspace</span>
                </button>
              </div>
            </header>

            {project.screenshot && (
              <div className="pf-detail-media">
                <img
                  src={assetUrl(project.screenshot)}
                  alt={`${project.title} preview`}
                />
              </div>
            )}

            {project.diagramType && (
              <div className="pf-detail-diagram">
                <ArchitectureDiagram type={project.diagramType} />
              </div>
            )}

            <div className="pf-detail-grid">
              <section className="pf-detail-block">
                <h2>Problem</h2>
                <p>{project.problem}</p>
              </section>

              <section className="pf-detail-block">
                <h2>Contribution</h2>
                <p>{project.contribution}</p>
              </section>

              <section className="pf-detail-block">
                <h2>Technical Approach</h2>
                <p>{project.implementationDetails}</p>
              </section>

              {project.engineeringDecisions && (
                <section className="pf-detail-block">
                  <h2>Engineering Decisions</h2>
                  <ul className="pf-detail-list">
                    {project.engineeringDecisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="pf-detail-block">
                <h2>Implemented Features</h2>
                <ul className="pf-detail-check-list">
                  {project.features.map((f) => (
                    <li key={f}>
                      <Check size={14} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="pf-detail-block">
                <h2>Technologies &amp; Modules</h2>
                <div className="pf-tag-row" style={{ marginBottom: "14px" }}>
                  {project.techStack.map((t) => (
                    <span key={t} className="pf-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pf-module-strip">
                  {project.modules.map((m) => (
                    <span key={m} className="pf-module-chip">
                      {m}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <aside className="pf-other-projects">
              <h3>Other Projects</h3>
              <div className="pf-other-grid">
                {otherProjects.map((op) => (
                  <Link key={op.id} to={`/projects/${op.id}`} className="pf-other-card">
                    <span className="pf-domain-label">{op.category}</span>
                    <strong>{op.title}</strong>
                    <span>{op.repoName}</span>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </article>
      </main>
      <PortfolioFooter />
    </div>
  );
}
