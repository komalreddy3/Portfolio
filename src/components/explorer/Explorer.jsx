import React, { useState, useMemo } from "react";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  FileText,
  GitBranch,
  GitCommit,
  FileDiff,
  Search,
  X,
  Clock,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { listDirectory, getNode, getAllFiles } from "../../virtualFS";

function getFileIcon(path, name) {
  if (path === "/git/graph") return <GitCommit size={14} className="tree-svg-icon git-icon" />;
  if (path === "/git/diff") return <FileDiff size={14} className="tree-svg-icon git-icon" />;
  if (path.startsWith("/git/")) return <GitBranch size={14} className="tree-svg-icon git-icon" />;
  return <FileText size={14} className="tree-svg-icon" />;
}

function TreeNode({ path, name, level, activeTab, onSelectFile }) {
  const isDir = getNode(path) === "DIR";
  const [expanded, setExpanded] = useState(level === 0);
  const isSelected = activeTab === path;
  const children = isDir ? listDirectory(path) : [];

  const handleClick = (e) => {
    e.stopPropagation();
    if (isDir) {
      setExpanded((x) => !x);
    } else {
      onSelectFile(path);
    }
  };

  return (
    <div>
      <div
        className={`tree-row${isSelected ? " selected" : ""}`}
        style={{ paddingLeft: `${10 + level * 14}px` }}
        onClick={handleClick}
        role="treeitem"
        aria-selected={isSelected}
        aria-expanded={isDir ? expanded : undefined}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick(e);
          }
        }}
      >
        <span className="tree-chevron">
          {isDir ? (
            expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />
          ) : null}
        </span>
        <span className="tree-icon">
          {isDir ? (
            expanded ? <FolderOpen size={14} className="tree-svg-icon dir-icon" /> : <Folder size={14} className="tree-svg-icon dir-icon" />
          ) : (
            getFileIcon(path, name)
          )}
        </span>
        <span className="tree-name">{name}</span>
      </div>
      {isDir &&
        expanded &&
        children.map((child) => (
          <TreeNode
            key={child.path}
            path={child.path}
            name={child.name}
            level={level + 1}
            activeTab={activeTab}
            onSelectFile={onSelectFile}
          />
        ))}
    </div>
  );
}

export default function Explorer() {
  const { state, setState, openFile } = useAppContext();
  const [search, setSearch] = useState("");
  const rootEntries = useMemo(() => listDirectory("/"), []);
  const allFiles = useMemo(() => getAllFiles(), []);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return allFiles.filter(
      (f) =>
        f.path.toLowerCase().includes(q) ||
        (typeof f.content === "string" &&
          !f.content.startsWith("SPECIAL_VIEW:") &&
          f.content.toLowerCase().includes(q))
    );
  }, [search, allFiles]);

  const handleSelectFile = (path) => {
    openFile(path);
    // On mobile drawer, close explorer after selecting a file
    if (window.innerWidth <= 768) {
      setState((prev) => ({ ...prev, explorerOpen: false }));
    }
  };

  return (
    <aside
      className={`explorer${!state.explorerOpen ? " collapsed" : ""}`}
      aria-label="Workspace File Explorer"
    >
      <div className="explorer-header">
        <span>WORKSPACE</span>
        <button
          className="explorer-close-mobile"
          onClick={() => setState((p) => ({ ...p, explorerOpen: false }))}
          aria-label="Close explorer"
        >
          <X size={14} />
        </button>
      </div>

      <div className="explorer-search-wrap">
        <Search size={13} className="explorer-search-icon" />
        <input
          type="text"
          className="explorer-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files..."
          aria-label="Search workspace files"
        />
        {search && (
          <button
            className="explorer-search-clear"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <X size={12} />
          </button>
        )}
      </div>

      <div className="explorer-tree" role="tree" aria-label="Files">
        {search.trim() ? (
          <div className="explorer-search-results">
            <div className="explorer-section-label">
              {searchResults.length} {searchResults.length === 1 ? "result" : "results"}
            </div>
            {searchResults.length === 0 ? (
              <div className="explorer-empty">No matching files</div>
            ) : (
              searchResults.map((file) => (
                <button
                  key={file.path}
                  className={`tree-row search-hit${state.activeTab === file.path ? " selected" : ""}`}
                  onClick={() => handleSelectFile(file.path)}
                >
                  <span className="tree-icon">{getFileIcon(file.path, file.name)}</span>
                  <span className="tree-name">{file.path.slice(1)}</span>
                </button>
              ))
            )}
          </div>
        ) : (
          <>
            {rootEntries.map((entry) => (
              <TreeNode
                key={entry.path}
                path={entry.path}
                name={entry.name}
                level={0}
                activeTab={state.activeTab}
                onSelectFile={handleSelectFile}
              />
            ))}

            {state.recentFiles && state.recentFiles.length > 1 && (
              <div className="explorer-recent">
                <div className="explorer-section-label">
                  <Clock size={11} />
                  <span>Recent</span>
                </div>
                {state.recentFiles.slice(0, 4).map((path) => {
                  const name = path.split("/").pop();
                  return (
                    <button
                      key={path}
                      className={`tree-row recent-item${state.activeTab === path ? " selected" : ""}`}
                      onClick={() => handleSelectFile(path)}
                      title={path}
                    >
                      <span className="tree-icon">{getFileIcon(path, name)}</span>
                      <span className="tree-name">{name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
