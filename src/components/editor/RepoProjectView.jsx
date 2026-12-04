import React from "react";
import {
  GitBranch,
  ExternalLink,
  Code2,
  Layers,
  CheckCircle2,
  FolderGit2,
} from "lucide-react";
import { assetUrl } from "../../utils/assets";

export default function RepoProjectView({ project }) {
  if (!project) return null;

  return (
    <div className="repo-view">
      {/* Repository Header */}
      <div className="repo-header">
        <div className="repo-title-row">
          <FolderGit2 size={18} className="repo-icon" />
          <span className="repo-owner">komalreddy3</span>
          <span className="repo-sep">/</span>
          <h1 className="repo-name">{project.repoName}</h1>
          <span className="repo-badge">{project.status}</span>
        </div>
        <p className="repo-subtitle">{project.title} — {project.category}</p>

        <div className="repo-actions">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-btn primary"
            >
              <Code2 size={14} />
              <span>View Repository</span>
              <ExternalLink size={12} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={`${project.repoUrl}/commits`}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-btn"
            >
              <GitBranch size={14} />
              <span>GitHub Commits</span>
              <ExternalLink size={12} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-btn"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {/* Overview / README */}
      <section className="repo-section">
        <div className="repo-section-label">README.md</div>
        <p className="repo-desc">{project.description}</p>
      </section>

      {/* Tech Stack */}
      <section className="repo-section">
        <div className="repo-section-label">Tech Stack</div>
        <div className="repo-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="repo-tag">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Modules & Architecture */}
      <div className="repo-two-col">
        <section className="repo-section">
          <div className="repo-section-label">
            <Layers size={13} />
            <span>Key Components</span>
          </div>
          <ul className="repo-module-list">
            {project.modules.map((mod) => (
              <li key={mod}>
                <code>{mod}</code>
              </li>
            ))}
          </ul>
        </section>

        <section className="repo-section">
          <div className="repo-section-label">
            <CheckCircle2 size={13} />
            <span>Features</span>
          </div>
          <ul className="repo-feature-list">
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Implementation Details */}
      <section className="repo-section">
        <div className="repo-section-label">Implementation Notes</div>
        <p className="repo-impl">{project.implementationDetails}</p>
      </section>

      {/* Screenshot if available */}
      {project.screenshot && (
        <section className="repo-section">
          <div className="repo-section-label">Preview</div>
          <div className="repo-screenshot-wrap">
            <img
              src={assetUrl(project.screenshot)}
              alt={`${project.title} preview`}
              className="repo-screenshot"
              loading="lazy"
            />
          </div>
        </section>
      )}
    </div>
  );
}
