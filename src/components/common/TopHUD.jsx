import React from "react";
import { Link } from "react-router-dom";
import {
  Terminal,
  Briefcase,
  Folder,
  GitCommit,
  Sun,
  Moon,
  Keyboard,
  Command,
  Mail,
  ArrowLeft,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { portfolioData as pd } from "../../data/portfolioData";
import { assetUrl } from "../../utils/assets";

export default function TopHUD() {
  const { state, setState, toggleDarkMode, setMode, openFile } = useAppContext();
  const { mode, darkMode, explorerOpen, terminalOpen, shortcutsOpen } = state;

  return (
    <header className="top-hud" role="banner">
      {/* Left: Back to Portfolio + Profile Avatar & Identity Trigger */}
      <div className="hud-left-group">
        <Link
          to="/"
          className="hud-btn hud-portfolio-back"
          title="Return to main portfolio"
        >
          <ArrowLeft size={13} />
          <span className="hud-btn-label">Portfolio</span>
        </Link>

        <button
          type="button"
          className="hud-brand-btn"
          onClick={() => setState((p) => ({ ...p, profileModalOpen: true }))}
          title="Open my profile (/etc/developer/identity)"
          aria-label="Open developer identity modal"
        >
          <img
            src={assetUrl(pd.profile.avatar)}
            alt={pd.profile.name}
            className="hud-avatar"
          />
          <span className="hud-brand-text">
            <span className="hud-name">{pd.profile.name}</span>
            <span className="hud-role">{pd.profile.role}</span>
          </span>
        </button>
      </div>

      {/* Center: Workspace / Recruiter Mode Toggle */}
      <div className="mode-pill" role="tablist" aria-label="View mode">
        <button
          type="button"
          className={`mode-btn${mode === "workspace" ? " active" : ""}`}
          onClick={() => setMode("workspace")}
          role="tab"
          aria-selected={mode === "workspace"}
          title="Interactive Workspace (R)"
        >
          <Terminal size={13} />
          <span>Workspace</span>
        </button>
        <button
          type="button"
          className={`mode-btn${mode === "recruiter" ? " active" : ""}`}
          onClick={() => setMode("recruiter")}
          role="tab"
          aria-selected={mode === "recruiter"}
          title="Recruiter Summary View (R)"
        >
          <Briefcase size={13} />
          <span>Recruiter</span>
        </button>
      </div>

      {/* Right: Workspace & Global Controls */}
      <div className="hud-controls">
        <button
          type="button"
          className="hud-btn palette-trigger"
          onClick={() =>
            setState((p) => ({
              ...p,
              commandPaletteOpen: true,
              commandPaletteMode: "commands",
            }))
          }
          title="Command Palette (Ctrl+K)"
          aria-label="Open command palette"
        >
          <Command size={13} />
          <span className="hud-btn-label">Search</span>
          <kbd className="hud-kbd">Ctrl+K</kbd>
        </button>

        {mode === "workspace" && (
          <>
            <button
              type="button"
              className={`hud-btn${explorerOpen ? " active" : ""}`}
              onClick={() => setState((p) => ({ ...p, explorerOpen: !p.explorerOpen }))}
              title="Toggle Explorer (Ctrl+E)"
              aria-pressed={explorerOpen}
            >
              <Folder size={13} />
              <span className="hud-btn-label">Explorer</span>
            </button>
            <button
              type="button"
              className={`hud-btn${state.activeTab === "/git/graph" ? " active" : ""}`}
              onClick={() => openFile("/git/graph")}
              title="Open Career Git Graph"
            >
              <GitCommit size={13} />
              <span className="hud-btn-label">Git</span>
            </button>
            <button
              type="button"
              className={`hud-btn${terminalOpen ? " active" : ""}`}
              onClick={() => setState((p) => ({ ...p, terminalOpen: !p.terminalOpen }))}
              title="Toggle Terminal (Ctrl+`)"
              aria-pressed={terminalOpen}
            >
              <Terminal size={13} />
              <span className="hud-btn-label">Terminal</span>
            </button>
          </>
        )}

        <button
          type="button"
          className={`hud-btn hide-xs${shortcutsOpen ? " active" : ""}`}
          onClick={() => setState((p) => ({ ...p, shortcutsOpen: !p.shortcutsOpen }))}
          aria-label="Keyboard shortcuts"
          aria-expanded={shortcutsOpen}
          aria-haspopup="dialog"
          title="Keyboard shortcuts (?)"
        >
          <Keyboard size={13} />
        </button>

        {shortcutsOpen && (
          <div className="shortcut-popover" role="dialog" aria-label="Keyboard shortcuts">
            <div className="shortcut-popover-heading">
              <strong>Keyboard Shortcuts</strong>
              <button
                type="button"
                className="shortcut-close"
                onClick={() => setState((p) => ({ ...p, shortcutsOpen: false }))}
                aria-label="Close shortcuts"
              >
                ×
              </button>
            </div>
            <div className="shortcut-list">
              <div><kbd>Ctrl</kbd><kbd>K</kbd><span>Command Palette</span></div>
              <div><kbd>Ctrl</kbd><kbd>P</kbd><span>Quick File Search</span></div>
              <div><kbd>Ctrl</kbd><kbd>`</kbd><span>Toggle Terminal</span></div>
              <div><kbd>Ctrl</kbd><kbd>W</kbd><span>Close Active Tab</span></div>
              <div><kbd>Ctrl</kbd><kbd>E</kbd><span>Toggle Explorer</span></div>
              <div><kbd>R</kbd><span>Switch Workspace / Recruiter</span></div>
              <div><kbd>T</kbd><span>Toggle Light / Dark Theme</span></div>
              <div><kbd>Esc</kbd><span>Close Modal / Palette</span></div>
            </div>
          </div>
        )}

        <button
          type="button"
          className="hud-btn"
          onClick={toggleDarkMode}
          title={darkMode ? "Switch to light mode (T)" : "Switch to dark mode (T)"}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={13} /> : <Moon size={13} />}
          <span className="hud-btn-label">{darkMode ? "Light" : "Dark"}</span>
        </button>

        {mode === "recruiter" && (
          <a
            href={`mailto:${pd.profile.email}`}
            className="hud-btn cta"
            title="Email me"
          >
            <Mail size={13} />
            <span className="hud-btn-label">Contact</span>
          </a>
        )}
      </div>
    </header>
  );
}
