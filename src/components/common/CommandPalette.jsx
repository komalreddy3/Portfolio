import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search,
  FileText,
  GitCommit,
  FileDiff,
  Briefcase,
  Terminal as TerminalIcon,
  Sun,
  Moon,
  User,
  FolderOpen,
  Mail,
  CornerDownLeft,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { getAllFiles } from "../../virtualFS";

export default function CommandPalette() {
  const { state, setState, openFile, setMode, toggleDarkMode } = useAppContext();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const isOpen = state.commandPaletteOpen;
  const paletteMode = state.commandPaletteMode || "commands";

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen, paletteMode]);

  const commands = useMemo(
    () => [
      {
        id: "open-experience",
        label: "Open Experience (AppZoy)",
        hint: "experience/appzoy.md",
        icon: <FileText size={14} />,
        action: () => openFile("/experience/appzoy.md"),
      },
      {
        id: "open-projects",
        label: "Open Projects (Attendance-go)",
        hint: "projects/attendance-go.md",
        icon: <FileText size={14} />,
        action: () => openFile("/projects/attendance-go.md"),
      },
      {
        id: "view-git-history",
        label: "View Git History",
        hint: "git/graph",
        icon: <GitCommit size={14} />,
        action: () => openFile("/git/graph"),
      },
      {
        id: "view-git-diff",
        label: "View Git Diff",
        hint: "git/diff",
        icon: <FileDiff size={14} />,
        action: () => openFile("/git/diff"),
      },
      {
        id: "view-git-status",
        label: "View Git Status",
        hint: "git/status",
        icon: <GitCommit size={14} />,
        action: () => openFile("/git/status"),
      },
      {
        id: "open-skills",
        label: "Open Skills",
        hint: "profile/skills.md",
        icon: <FileText size={14} />,
        action: () => openFile("/profile/skills.md"),
      },
      {
        id: "open-education",
        label: "Open Education (NIT Manipur)",
        hint: "profile/education.md",
        icon: <FileText size={14} />,
        action: () => openFile("/profile/education.md"),
      },
      {
        id: "contact-komal",
        label: "Contact Komal",
        hint: "contact.md",
        icon: <Mail size={14} />,
        action: () => openFile("/contact.md"),
      },
      {
        id: "open-identity",
        label: "View Developer Identity",
        hint: "/etc/developer/identity",
        icon: <User size={14} />,
        action: () => setState((p) => ({ ...p, profileModalOpen: true })),
      },
      {
        id: "switch-mode",
        label:
          state.mode === "workspace"
            ? "Switch to Recruiter Mode"
            : "Switch to Workspace",
        hint: "R",
        icon: <Briefcase size={14} />,
        action: () =>
          setMode(state.mode === "workspace" ? "recruiter" : "workspace"),
      },
      {
        id: "toggle-theme",
        label: state.darkMode ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "T",
        icon: state.darkMode ? <Sun size={14} /> : <Moon size={14} />,
        action: () => toggleDarkMode(),
      },
      {
        id: "toggle-terminal",
        label: state.terminalOpen ? "Hide Terminal" : "Show Terminal",
        hint: "Ctrl+`",
        icon: <TerminalIcon size={14} />,
        action: () =>
          setState((p) => ({
            ...p,
            mode: "workspace",
            terminalOpen: !p.terminalOpen,
          })),
      },
      {
        id: "toggle-explorer",
        label: state.explorerOpen ? "Hide Explorer" : "Show Explorer",
        hint: "Ctrl+E",
        icon: <FolderOpen size={14} />,
        action: () =>
          setState((p) => ({
            ...p,
            mode: "workspace",
            explorerOpen: !p.explorerOpen,
          })),
      },
    ],
    [
      state.mode,
      state.darkMode,
      state.terminalOpen,
      state.explorerOpen,
      openFile,
      setMode,
      toggleDarkMode,
      setState,
    ]
  );

  const fileItems = useMemo(
    () =>
      getAllFiles().map((f) => ({
        id: `file-${f.path}`,
        label: f.name,
        hint: f.path.slice(1),
        icon:
          f.path === "/git/graph" ? (
            <GitCommit size={14} />
          ) : f.path === "/git/diff" ? (
            <FileDiff size={14} />
          ) : (
            <FileText size={14} />
          ),
        action: () => openFile(f.path),
      })),
    [openFile]
  );

  const items = useMemo(() => {
    const source = paletteMode === "files" ? fileItems : commands;
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [paletteMode, fileItems, commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, paletteMode]);

  if (!isOpen) return null;

  const close = () => setState((p) => ({ ...p, commandPaletteOpen: false }));

  const runItem = (item) => {
    close();
    item.action();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) =>
        items.length ? (i - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter" && items[selectedIndex]) {
      e.preventDefault();
      runItem(items[selectedIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  return (
    <div
      className="modal-backdrop palette-backdrop"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={paletteMode === "files" ? "Quick File Search" : "Command Palette"}
    >
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <Search size={15} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={
              paletteMode === "files"
                ? "Search files by name or path..."
                : "Search commands..."
            }
            aria-label="Command palette search"
          />
          <div className="palette-mode-switch">
            <button
              type="button"
              className={paletteMode === "commands" ? "active" : ""}
              onClick={() =>
                setState((p) => ({ ...p, commandPaletteMode: "commands" }))
              }
            >
              Commands
            </button>
            <button
              type="button"
              className={paletteMode === "files" ? "active" : ""}
              onClick={() =>
                setState((p) => ({ ...p, commandPaletteMode: "files" }))
              }
            >
              Files
            </button>
          </div>
        </div>

        <div className="palette-list" role="listbox">
          {items.length === 0 ? (
            <div className="palette-empty">No matching results</div>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === selectedIndex}
                className={`palette-item${idx === selectedIndex ? " selected" : ""}`}
                onClick={() => runItem(item)}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <span className="palette-item-left">
                  <span className="palette-item-icon">{item.icon}</span>
                  <span className="palette-item-label">{item.label}</span>
                </span>
                <span className="palette-item-right">
                  <span className="palette-item-hint">{item.hint}</span>
                  {idx === selectedIndex && <CornerDownLeft size={12} />}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
