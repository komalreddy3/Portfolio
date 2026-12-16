import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Terminal, GitBranch, FolderTree } from "lucide-react";

export default function WorkspaceTeaser() {
  return (
    <section id="workspace" className="pf-section pf-section-border">
      <div className="pf-container">
        <div className="pf-ws-teaser">
          <div className="pf-ws-teaser-copy">
            <span className="pf-ws-kicker">SIDE PROJECT · INTERACTIVE WORKSPACE</span>
            <h2 className="pf-ws-title">Developer Workspace</h2>
            <p className="pf-ws-desc">
              Beyond my day-to-day work, I maintain a small digital workspace where I explore ideas, experiment with tools, organise resources and build things.
            </p>
            <Link to="/workspace" className="pf-btn pf-btn-secondary">
              <span>Explore my workspace</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="pf-ws-teaser-meta" aria-label="Workspace features">
            <div className="pf-ws-feature">
              <FolderTree size={15} aria-hidden="true" />
              <div>
                <strong>Virtual File Explorer</strong>
                <span>Browse experience, projects, and education as markdown files</span>
              </div>
            </div>
            <div className="pf-ws-feature">
              <GitBranch size={15} aria-hidden="true" />
              <div>
                <strong>Career Git Graph &amp; Diff</strong>
                <span>Inspect milestones across branches and compare role transitions</span>
              </div>
            </div>
            <div className="pf-ws-feature">
              <Terminal size={15} aria-hidden="true" />
              <div>
                <strong>Interactive Terminal &amp; Palette</strong>
                <span>Run git, ls, cat, whoami, or press Ctrl+K inside the workspace</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
