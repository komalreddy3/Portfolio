import React, { useState } from "react";
import {
  FileText,
  GitCommit,
  FileDiff,
  GitBranch,
  X,
  Copy,
  Check,
  FolderOpen,
  Terminal as TerminalIcon,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { getNode } from "../../virtualFS";
import { portfolioData as pd } from "../../data/portfolioData";
import MarkdownPreview from "./MarkdownPreview";
import RepoProjectView from "./RepoProjectView";
import GitGraphView from "../git/GitGraphView";
import GitDiffView from "../git/GitDiffView";

function getTabIcon(path) {
  if (path === "/git/graph") return <GitCommit size={13} />;
  if (path === "/git/diff") return <FileDiff size={13} />;
  if (path.startsWith("/git/")) return <GitBranch size={13} />;
  return <FileText size={13} />;
}

export default function EditorPanel() {
  const { state, setState, openFile, closeTab, setActiveTab } = useAppContext();
  const { openTabs, activeTab } = state;
  const [viewMode, setViewMode] = useState("preview"); // "preview" | "raw"
  const [copied, setCopied] = useState(false);

  const content = activeTab ? getNode(activeTab) : null;
  const isSpecialGitGraph = activeTab === "/git/graph";
  const isSpecialGitDiff = activeTab === "/git/diff";
  const isSpecial = isSpecialGitGraph || isSpecialGitDiff;

  const projectId =
    activeTab && activeTab.startsWith("/projects/")
      ? activeTab.replace("/projects/", "").replace(".md", "")
      : null;
  const projectData = projectId
    ? pd.projects.find((p) => p.id === projectId)
    : null;

  const isMarkdown = activeTab ? activeTab.endsWith(".md") : false;

  const handleCopyPath = () => {
    if (!activeTab) return;
    navigator.clipboard?.writeText(activeTab);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="editor-panel" aria-label="Central Editor">
      {/* Tab Bar */}
      <div className="editor-tabs-bar" role="tablist" aria-label="Open files">
        <div className="editor-tabs-scroll">
          {openTabs.map((path) => {
            const filename = path.split("/").pop() || path;
            const isActive = path === activeTab;
            return (
              <div
                key={path}
                className={`editor-tab${isActive ? " active" : ""}`}
                role="tab"
                aria-selected={isActive}
                tabIndex={0}
                onClick={() => setActiveTab(path)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveTab(path);
                  }
                }}
                title={path}
              >
                <span className="editor-tab-icon">{getTabIcon(path)}</span>
                <span className="editor-tab-name">{filename}</span>
                <button
                  type="button"
                  className="editor-tab-close"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(path);
                  }}
                  aria-label={`Close ${filename}`}
                  title="Close tab (Ctrl+W)"
                >
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Breadcrumb & View Controls */}
      {activeTab && content && (
        <div className="editor-breadcrumb-bar">
          <div className="editor-breadcrumb">
            <span className="bc-root">workspace</span>
            {activeTab
              .split("/")
              .filter(Boolean)
              .map((seg, i, arr) => (
                <React.Fragment key={i}>
                  <span className="bc-sep">/</span>
                  <span className={i === arr.length - 1 ? "bc-current" : ""}>
                    {seg}
                  </span>
                </React.Fragment>
              ))}
          </div>

          <div className="editor-bar-actions">
            {isMarkdown && !isSpecial && (
              <div className="editor-mode-toggle" role="group" aria-label="Document view mode">
                <button
                  className={viewMode === "preview" ? "active" : ""}
                  onClick={() => setViewMode("preview")}
                >
                  {projectData ? "Repository" : "Preview"}
                </button>
                <button
                  className={viewMode === "raw" ? "active" : ""}
                  onClick={() => setViewMode("raw")}
                >
                  Raw
                </button>
              </div>
            )}

            <button
              className="editor-action-btn"
              onClick={handleCopyPath}
              title="Copy virtual file path"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? "Copied" : "Path"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Editor Body */}
      <div className="editor-content">
        {!activeTab || !content ? (
          <div className="editor-empty-state">
            <FolderOpen size={28} className="empty-icon" />
            <h2>No file open</h2>
            <p>
              Select a file from the Explorer, run <code>cat &lt;file&gt;</code> in the terminal,
              or jump straight to a section below.
            </p>
            <div className="empty-quick-links">
              <button onClick={() => openFile("/README.md")}>README.md</button>
              <button onClick={() => openFile("/git/graph")}>git/graph</button>
              <button onClick={() => openFile("/projects/attendance-go.md")}>
                projects/attendance-go.md
              </button>
              <button onClick={() => openFile("/experience/appzoy.md")}>
                experience/appzoy.md
              </button>
              <button onClick={() => openFile("/profile/about.md")}>
                profile/about.md
              </button>
            </div>
            <div className="empty-shortcuts">
              <span><kbd>Ctrl</kbd>+<kbd>K</kbd> Command Palette</span>
              <span><kbd>Ctrl</kbd>+<kbd>P</kbd> Quick File Open</span>
              <span>
                <TerminalIcon size={12} /> <kbd>Ctrl</kbd>+<kbd>`</kbd> Toggle Terminal
              </span>
            </div>
            {!state.terminalOpen && (
              <button
                className="repo-btn"
                style={{ marginTop: "12px" }}
                onClick={() => setState((p) => ({ ...p, terminalOpen: true }))}
              >
                Open Terminal
              </button>
            )}
          </div>
        ) : isSpecialGitGraph ? (
          <GitGraphView />
        ) : isSpecialGitDiff ? (
          <GitDiffView />
        ) : projectData && viewMode === "preview" ? (
          <RepoProjectView project={projectData} />
        ) : isMarkdown && viewMode === "preview" ? (
          <MarkdownPreview content={content} />
        ) : (
          <pre className="editor-pre">{content}</pre>
        )}
      </div>
    </section>
  );
}
