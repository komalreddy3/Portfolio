import React, { useMemo } from "react";
import {
  GitBranch,
  GitCommit,
  GitMerge,
  ExternalLink,
  FileDiff,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { gitBranches, gitCommits, illustrativeDiffs } from "../../data/gitData";

const LANE_ORDER = {
  main: 0,
  "feat/appzoy-healthcare": 1,
  "feat/devtron-k8s": 1,
  "feat/portfolio-projects": 2,
  "fix/persistence-and-cli": 2,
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
    // Show commits on selected branch plus their immediate merge/base context
    return gitCommits.filter(
      (c) => c.branch === activeBranch || c.parents.some((p) =>
        gitCommits.find((pc) => pc.hash === p && pc.branch === activeBranch)
      )
    );
  }, [activeBranch]);

  const selectedCommit = useMemo(
    () => gitCommits.find((c) => c.hash === selectedHash) || gitCommits[0],
    [selectedHash]
  );

  const relatedDiff = useMemo(
    () => illustrativeDiffs.find((d) => d.id === selectedCommit?.diffId) || illustrativeDiffs[0],
    [selectedCommit]
  );

  const selectCommit = (hash) => {
    setState((prev) => ({ ...prev, selectedCommitHash: hash }));
  };

  const openDiffViewer = (diffId) => {
    setState((prev) => ({ ...prev, selectedDiffId: diffId }));
    openFile("/git/diff");
  };

  return (
    <div className="git-view" role="region" aria-label="Interactive Git History">
      <div className="git-notice-banner">
        <Info size={14} />
        <span>
          <strong>Simulated Portfolio Git Graph</strong> — Illustrative career &amp; project timeline inspired by Komal's engineering work.
        </span>
        <a
          href="https://github.com/komalreddy3?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="git-notice-link"
        >
          <span>Real GitHub Repos</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Branch Explorer Bar */}
      <div className="git-branch-bar" role="tablist" aria-label="Branch filter">
        <button
          className={`git-branch-pill${activeBranch === "all" ? " active" : ""}`}
          onClick={() => setState((p) => ({ ...p, activeGitBranch: "all" }))}
        >
          <GitBranch size={12} />
          <span>all branches</span>
        </button>
        {gitBranches.map((branch) => (
          <button
            key={branch.name}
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
        <div className="git-commit-list" role="list" aria-label="Commit history">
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
                {/* SVG Graph Lane */}
                <svg
                  className="git-lane-svg"
                  width="64"
                  height="52"
                  viewBox="0 0 64 52"
                  aria-hidden="true"
                >
                  {/* Main vertical rail */}
                  <line
                    x1="14"
                    y1={hasPrev ? 0 : 26}
                    x2="14"
                    y2={hasNext ? 52 : 26}
                    stroke="var(--border-strong)"
                    strokeWidth="2"
                  />
                  {/* Branch vertical rail when on lane > 0 */}
                  {lane > 0 && (
                    <line
                      x1={14 + lane * 16}
                      y1={hasPrev ? 0 : 26}
                      x2={14 + lane * 16}
                      y2={hasNext ? 52 : 26}
                      stroke={color}
                      strokeWidth="2"
                      strokeOpacity="0.55"
                    />
                  )}
                  {/* Merge curve from parent lane to main lane */}
                  {commit.isMerge && (
                    <path
                      d={`M ${14 + lane * 16} 26 C ${14 + lane * 16} 38, 30 42, 30 52`}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeOpacity="0.7"
                    />
                  )}
                  {/* Commit node */}
                  <circle
                    cx={14 + lane * 16}
                    cy="26"
                    r={commit.isMerge ? 6 : 5}
                    fill={isSelected ? color : "var(--surface)"}
                    stroke={color}
                    strokeWidth="2.5"
                  />
                </svg>

                <div className="git-commit-meta">
                  <div className="git-commit-top">
                    <code className="git-hash">{commit.shortHash}</code>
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

        {/* Commit Inspector */}
        <div className="git-inspector" aria-label="Commit details">
          <div className="git-inspector-header">
            <div className="git-inspector-title">
              <GitCommit size={15} />
              <span>Commit Details</span>
              <span className="git-sim-badge">SIMULATED</span>
            </div>
            <button
              className="editor-action-btn"
              onClick={() => openDiffViewer(relatedDiff.id)}
            >
              <FileDiff size={13} />
              <span>Open Diff Viewer</span>
            </button>
          </div>

          <h3 className="git-detail-msg">{selectedCommit.message}</h3>
          <p className="git-detail-summary">{selectedCommit.summary}</p>

          <dl className="git-detail-grid">
            <div>
              <dt>Commit</dt>
              <dd><code>{selectedCommit.hash}</code></dd>
            </div>
            <div>
              <dt>Branch</dt>
              <dd><code>{selectedCommit.branch}</code></dd>
            </div>
            <div>
              <dt>Author</dt>
              <dd>{selectedCommit.author}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{selectedCommit.period}</dd>
            </div>
          </dl>

          {selectedCommit.parents.length > 0 && (
            <div className="git-parents">
              <span className="git-sublabel">Parent Commits</span>
              <div className="git-parent-list">
                {selectedCommit.parents.map((pHash) => (
                  <button
                    key={pHash}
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

          <div className="git-files-changed">
            <span className="git-sublabel">Associated Files</span>
            <ul>
              {selectedCommit.filesChanged.map((file) => (
                <li key={file}>
                  <code>{file}</code>
                </li>
              ))}
            </ul>
          </div>

          {selectedCommit.realRepoUrl && (
            <a
              href={selectedCommit.realRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="git-real-repo-link"
            >
              <span>View real commit history on GitHub</span>
              <ExternalLink size={13} />
            </a>
          )}

          {/* Inline Illustrative Diff Preview */}
          <div className="git-inline-diff">
            <div className="git-inline-diff-head">
              <span>Illustrative Diff: <code>{relatedDiff.filePath}</code></span>
              <span className="diff-stats">
                <span className="diff-add-stat">+{relatedDiff.additions}</span>
                <span className="diff-del-stat">-{relatedDiff.deletions}</span>
              </span>
            </div>
            <div className="diff-code-block compact">
              {relatedDiff.hunks[0].lines.slice(0, 7).map((line, i) => (
                <div key={i} className={`diff-line ${line.type}`}>
                  <span className="diff-gutter">
                    {line.type === "add" ? "+" : line.type === "del" ? "-" : " "}
                  </span>
                  <code>{line.content}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
