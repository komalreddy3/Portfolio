import React, { useState, useCallback, useEffect } from "react";
import { GitBranch, Terminal as TerminalIcon, Command } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import Explorer from "../explorer/Explorer";
import EditorPanel from "../editor/EditorPanel";
import Terminal from "../terminal/Terminal";

export default function Workspace() {
  const { state, setState, openFile } = useAppContext();
  const [termHeight, setTermHeight] = useState(230);
  const [resizing, setResizing] = useState(false);

  const handleResizeStart = useCallback((e) => {
    e.preventDefault();
    setResizing(true);
  }, []);

  useEffect(() => {
    if (!resizing) return;
    const onMove = (e) => {
      const nextHeight = window.innerHeight - e.clientY - 26;
      setTermHeight(Math.max(130, Math.min(window.innerHeight * 0.65, nextHeight)));
    };
    const onUp = () => setResizing(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [resizing]);

  const activeBranch =
    state.activeGitBranch && state.activeGitBranch !== "all"
      ? state.activeGitBranch
      : "main";

  return (
    <div className="workspace-shell">
      <main className="workspace" role="main" aria-label="Developer Workspace">
        {state.explorerOpen && (
          <div
            className="explorer-mobile-backdrop"
            onClick={() => setState((p) => ({ ...p, explorerOpen: false }))}
            aria-hidden="true"
          />
        )}
        <Explorer />
        <div className="workspace-center">
          <EditorPanel />
          <Terminal height={termHeight} onResizeStart={handleResizeStart} />
        </div>
      </main>

      {/* Compact IDE Status Bar */}
      <footer className="status-bar" aria-label="Workspace status bar">
        <div className="status-bar-left">
          <button
            type="button"
            className="status-item"
            onClick={() => openFile("/git/graph")}
            title="Open Career Git Graph"
          >
            <GitBranch size={12} />
            <span>{activeBranch}</span>
          </button>
          <span className="status-sep" />
          <span className="status-muted">{state.activeTab || "No file selected"}</span>
        </div>

        <div className="status-bar-right">
          <button
            type="button"
            className="status-item"
            onClick={() =>
              setState((p) => ({
                ...p,
                commandPaletteOpen: true,
                commandPaletteMode: "commands",
              }))
            }
          >
            <Command size={11} />
            <span>Ctrl+K Palette</span>
          </button>
          <button
            type="button"
            className="status-item"
            onClick={() => setState((p) => ({ ...p, terminalOpen: !p.terminalOpen }))}
          >
            <TerminalIcon size={11} />
            <span>{state.terminalOpen ? "Hide Terminal" : "Show Terminal"}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
