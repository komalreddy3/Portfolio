import React, { useState, useRef, useEffect } from "react";
import {
  Terminal as TerminalIcon,
  Copy,
  Check,
  Trash2,
  ChevronDown,
  Maximize2,
  Minimize2,
  GitBranch,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { runCommand, commandRegistry } from "../../commands/registry";
import { listDirectory, resolvePath } from "../../virtualFS";
import { gitBranches } from "../../data/gitData";

const WELCOME = [
  { text: "Komal Reddy · Interactive Engineering Workspace", type: "banner" },
  {
    text: "Client-side portfolio & simulated Git shell. Type 'help' to see commands, or click a quick command above.",
    type: "muted",
  },
  { text: "", type: "" },
];

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "git status",
  "git log --graph --oneline",
  "projects",
  "experience",
  "skills",
];

const GIT_SUBCOMMANDS = [
  "status",
  "log",
  "branch",
  "checkout",
  "switch",
  "diff",
  "show",
  "remote",
  "help",
];

export default function Terminal({ height, onResizeStart }) {
  const { state, setState } = useAppContext();
  const [input, setInput] = useState("");
  const [localHistIdx, setLocalHistIdx] = useState(-1);
  const [copied, setCopied] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (state.terminalOutput.length === 0) {
      setState((prev) => ({ ...prev, terminalOutput: WELCOME }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [state.terminalOutput, state.terminalOpen]);

  const submit = (cmd) => {
    if (!cmd.trim()) return;
    setInput("");
    setLocalHistIdx(-1);
    runCommand(cmd, { state, setState });
  };

  const autocomplete = () => {
    const trimmed = input.trimStart();
    const parts = trimmed.split(/\s+/);

    if (parts.length === 1) {
      const prefix = parts[0].toLowerCase();
      const match = Object.keys(commandRegistry).find(
        (c) => c.startsWith(prefix) && c !== prefix
      );
      if (match) setInput(match + " ");
      return;
    }

    if (parts[0].toLowerCase() === "git" && parts.length === 2) {
      const subPrefix = parts[1].toLowerCase();
      const subMatch = GIT_SUBCOMMANDS.find(
        (s) => s.startsWith(subPrefix) && s !== subPrefix
      );
      if (subMatch) setInput(`git ${subMatch} `);
      return;
    }

    if (
      parts[0].toLowerCase() === "git" &&
      (parts[1] === "checkout" || parts[1] === "switch") &&
      parts.length === 3
    ) {
      const bPrefix = parts[2].toLowerCase();
      const bMatch = gitBranches.find((b) => b.name.startsWith(bPrefix));
      if (bMatch) setInput(`git ${parts[1]} ${bMatch.name}`);
      return;
    }

    const pathArg = parts[parts.length - 1];
    const cwd = state.cwd || "/";
    let searchDir = cwd;
    let prefix = "";
    const lastSlash = pathArg.lastIndexOf("/");
    if (lastSlash >= 0) {
      const dirPart = pathArg.slice(0, lastSlash + 1);
      prefix = pathArg.slice(lastSlash + 1);
      searchDir = resolvePath(cwd, dirPart);
    } else {
      prefix = pathArg;
    }
    const entries = listDirectory(searchDir);
    const match = entries.find(
      (e) => e.name.startsWith(prefix) && e.name !== prefix
    );
    if (match) {
      const base = lastSlash >= 0 ? pathArg.slice(0, lastSlash + 1) : "";
      const completed = base + match.name + (match.isDir ? "/" : "");
      setInput(parts.slice(0, -1).concat(completed).join(" "));
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = state.commandHistory || [];
      if (h.length === 0) return;
      const next = Math.min(localHistIdx + 1, h.length - 1);
      setLocalHistIdx(next);
      setInput(h[next] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = localHistIdx - 1;
      if (next < 0) {
        setLocalHistIdx(-1);
        setInput("");
      } else {
        setLocalHistIdx(next);
        setInput((state.commandHistory || [])[next] || "");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      autocomplete();
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setState((prev) => ({ ...prev, terminalOutput: [] }));
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit(input);
    }
  };

  const copyOutput = () => {
    const text = state.terminalOutput
      .map((l) => (typeof l === "string" ? l : l.text))
      .join("\n");
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const displayCwd = state.cwd === "/" ? "~" : state.cwd;
  const activeBranch =
    state.activeGitBranch && state.activeGitBranch !== "all"
      ? state.activeGitBranch
      : "main";

  const panelStyle = maximized
    ? { height: "62vh" }
    : height
    ? { height: `${height}px` }
    : undefined;

  return (
    <div
      className={`terminal-dock${!state.terminalOpen ? " collapsed" : ""}`}
      style={state.terminalOpen ? panelStyle : undefined}
      data-testid="terminal"
    >
      {onResizeStart && state.terminalOpen && !maximized && (
        <div
          className="terminal-resizer"
          onMouseDown={onResizeStart}
          role="separator"
          aria-orientation="horizontal"
          aria-label="Resize terminal"
        />
      )}

      <div className="terminal-chrome">
        <div className="terminal-chrome-left">
          <TerminalIcon size={13} className="tc-icon" />
          <span className="tc-title">Terminal</span>
          <span className="tc-branch" title="Simulated Git branch">
            <GitBranch size={11} />
            <span>{activeBranch}</span>
          </span>
        </div>

        <div className="terminal-quick-chips" aria-label="Quick terminal commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="term-chip"
              onClick={() => {
                submit(cmd);
                inputRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="terminal-chrome-actions">
          <button
            type="button"
            className="tc-action-btn"
            onClick={copyOutput}
            title="Copy terminal output"
            aria-label="Copy terminal output"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
          <button
            type="button"
            className="tc-action-btn"
            onClick={() => setState((p) => ({ ...p, terminalOutput: [] }))}
            title="Clear terminal (Ctrl+L)"
            aria-label="Clear terminal"
          >
            <Trash2 size={13} />
          </button>
          <button
            type="button"
            className="tc-action-btn"
            onClick={() => setMaximized((m) => !m)}
            title={maximized ? "Restore terminal size" : "Expand terminal"}
            aria-label={maximized ? "Restore terminal size" : "Expand terminal"}
          >
            {maximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button
            type="button"
            className="tc-action-btn"
            onClick={() => setState((p) => ({ ...p, terminalOpen: false }))}
            title="Hide terminal (Ctrl+`)"
            aria-label="Hide terminal"
          >
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div
        className="terminal-output"
        ref={outputRef}
        aria-live="polite"
        aria-atomic="false"
        onClick={() => inputRef.current?.focus()}
      >
        {state.terminalOutput.map((line, i) => {
          const { text, type } =
            typeof line === "string" ? { text: line, type: "" } : line;
          return (
            <span key={i} className={`term-line${type ? ` ${type}` : ""}`}>
              {text}
            </span>
          );
        })}
      </div>

      <div className="terminal-input-row">
        <span className="prompt-cwd">{displayCwd}</span>
        <span className="prompt-branch">({activeBranch})</span>
        <span className="prompt-dollar">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="terminal-input"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal command input"
          placeholder="help, git status, git log --graph --oneline, projects..."
        />
      </div>
    </div>
  );
}
