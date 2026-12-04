import React, { useMemo } from "react";
import {
  GitBranch,
  GitCommit,
  GitMerge,
  ExternalLink,
  FileDiff,
  ArrowUpRight,
  FileText,
  Info,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { gitBranches, gitCommits, diffPresets } from "../../data/gitData";

const LANE_ORDER = {
  main: 0,
  "career/appzoy": 0,
  "projects/medical-imaging": 1,
  "projects/healthcare-integrations": 2,
  "career/devtron": 1,
  "projects/personal-projects": 2,
};

function getBranchColor(branchName) {
  const b = gitBranches.find((item) => item.name === branchName);
  return b ? b.color : "var(--accent)";
}

export default function GitGraphView() {
  const { state, setState, openFile } = useAppContext();
  const activeBranch = state.activeGitBranch || "all";
  const selectedHash = state.selectedCommitHash || gitCommits[0].hash;

  const visibleCommits = useMemo(() => {
    if (!activeBranch || activeBranch === "all" || activeBranch === "main") {
      return gitCommits;
    }
    return gitCommits.filter(
      (c) =>
        c.branch === activeBranch ||
        c.parents.some((p) =>
          gitCommits.find((pc) => pc.hash === p && pc.branch === activeBranch)
        )
    );
  }, [activeBranch]);

  const selectedCommit = useMemo(
    () => gitCommits.find((c) => c.hash === selectedHash) || gitCommits[0],
    [selectedHash]
  );

  const selectCommit = (hash) => {
    setState((prev) => ({ ...prev, selectedCommitHash: hash }));
  };

  const openDiffPreset = (presetId) => {
    const preset = diffPresets.find((p) => p.id === presetId) || diffPresets[0];
    setState((prev) => ({
      ...prev,
      diffFromId: preset.fromId,
      diffToId: preset.toId,
    }));
    openFile("/git/diff");
  };

  return (
    <div className="git-view" role="region" aria-label="Career Git Graph">
      <div className="git-notice-banner">
        <Info size={14} />
        <span>
          <strong>My Career &amp; Project Timeline</strong> — A Git-style view of my work and projects (not a live repository log).
        </span>
        <a
          href="https://github.com/komalreddy3?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="git-notice-link"
        >
          <span>My GitHub</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Branch Explorer Bar */}
      <div className="git-branch-bar" role="tablist" aria-label="Filter by branch">
        <button
          type="button"
          className={`git-branch-pill${activeBranch === "all" ? " active" : ""}`}
          onClick={() => setState((p) => ({ ...p, activeGitBranch: "all" }))}
        >
          <GitBranch size={12} />
          <span>all</span>
        </button>
        {gitBranches.map((branch) => (
          <button
            key={branch.name}
            type="button"
            className={`git-branch-pill${activeBranch === branch.name ? " active" : ""}`}
            onClick={() =>
              setState((p) => ({
                ...p,
                activeGitBranch: branch.name,
                selectedCommitHash: branch.head,
              }))
            }
            title={branch.description}
          >
            <span className="branch-dot" style={{ backgroundColor: branch.color }} />
            <span>{branch.name}</span>
          </button>
        ))}
      </div>

      <div className="git-split-layout">
        {/* Commit Graph List */}
        <div className="git-commit-list" role="list" aria-label="Career milestones">
          {visibleCommits.map((commit, index) => {
            const lane = LANE_ORDER[commit.branch] ?? 0;
            const color = getBranchColor(commit.branch);
            const isSelected = commit.hash === selectedCommit.hash;
            const hasPrev = index > 0;
            const hasNext = index < visibleCommits.length - 1;

            return (
              <button
                key={commit.hash}
                type="button"
                className={`git-commit-row${isSelected ? " selected" : ""}`}
                onClick={() => selectCommit(commit.hash)}
                role="listitem"
              >
                <svg
                  className="git-lane-svg"
                  width="56"
                  height="52"
                  viewBox="0 0 56 52"
                  aria-hidden="true"
                >
                  <line
                    x1="12"
                    y1={hasPrev ? 0 : 26}
                    x2="12"
                    y2={hasNext ? 52 : 26}
                    stroke="var(--border-strong)"
                    strokeWidth="2"
                  />
                  {lane > 0 && (
                    <line
                      x1={12 + lane * 15}
                      y1={hasPrev ? 0 : 26}
                      x2={12 + lane * 15}
                      y2={hasNext ? 52 : 26}
                      stroke={color}
                      strokeWidth="2"
                      strokeOpacity="0.55"
                    />
                  )}
                  {commit.isMerge && (
                    <path
                      d={`M ${12 + lane * 15} 26 C ${12 + lane * 15} 38, 27 42, 27 52`}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeOpacity="0.65"
                    />
                  )}
                  <circle
                    cx={12 + lane * 15}
                    cy="26"
                    r={commit.isMerge ? 6 : 5}
                    fill={isSelected ? color : "var(--surface)"}
                    stroke={color}
                    strokeWidth="2.5"
                  />
                </svg>

                <div className="git-commit-meta">
                  <div className="git-commit-top">
                    <code className="git-hash">{commit.hash}</code>
                    <span
                      className="git-branch-tag"
                      style={{ borderColor: color, color }}
                    >
                      {commit.branch}
                    </span>
                    {commit.isMerge && (
                      <span className="git-merge-tag">
                        <GitMerge size={11} />
                        merge
                      </span>
                    )}
                    <span className="git-period">{commit.period}</span>
                  </div>
                  <div className="git-commit-msg">{commit.message}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Milestone Inspector */}
        <div className="git-inspector" aria-label="Milestone details">
          <div className="git-inspector-header">
            <div className="git-inspector-title">
              <GitCommit size={15} />
              <span>Milestone Details</span>
            </div>
            <button
              type="button"
              className="editor-action-btn"
              onClick={() => openDiffPreset(selectedCommit.diffPresetId)}
            >
              <FileDiff size={13} />
              <span>Compare in Diff</span>
            </button>
          </div>

          <h3 className="git-detail-msg">{selectedCommit.message}</h3>
          <p className="git-detail-summary">{selectedCommit.summary}</p>

          <dl className="git-detail-grid">
            <div>
              <dt>Milestone ID</dt>
              <dd><code>{selectedCommit.hash}</code></dd>
            </div>
            <div>
              <dt>Branch</dt>
              <dd><code>{selectedCommit.branch}</code></dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{selectedCommit.period}</dd>
            </div>
            <div>
              <dt>Related Entry</dt>
              <dd><code>{selectedCommit.linkedFile}</code></dd>
            </div>
          </dl>

          {selectedCommit.parents.length > 0 && (
            <div className="git-parents">
              <span className="git-sublabel">Previous Milestones</span>
              <div className="git-parent-list">
                {selectedCommit.parents.map((pHash) => (
                  <button
                    key={pHash}
                    type="button"
                    className="git-parent-btn"
                    onClick={() => selectCommit(pHash)}
                  >
                    <code>{pHash}</code>
                    <ArrowUpRight size={12} />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="git-inspector-actions">
            {selectedCommit.linkedFile && (
              <button
                type="button"
                className="repo-btn primary"
                onClick={() => openFile(selectedCommit.linkedFile)}
              >
                <FileText size={13} />
                <span>{selectedCommit.linkedLabel || "Open Details"}</span>
              </button>
            )}

            {selectedCommit.realRepoUrl && (
              <a
                href={selectedCommit.realRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-btn"
              >
                <span>View GitHub Repos</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
