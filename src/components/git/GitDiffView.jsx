import React, { useState } from "react";
import { FileDiff, Columns, AlignLeft, Info, Copy, Check } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { illustrativeDiffs } from "../../data/gitData";

export default function GitDiffView() {
  const { state, setState } = useAppContext();
  const [layout, setLayout] = useState("unified"); // "unified" | "split"
  const [copied, setCopied] = useState(false);

  const selectedId = state.selectedDiffId || illustrativeDiffs[0].id;
  const activeDiff =
    illustrativeDiffs.find((d) => d.id === selectedId) || illustrativeDiffs[0];

  const handleCopy = () => {
    const text = activeDiff.hunks
      .flatMap((h) => [
        h.header,
        ...h.lines.map((l) =>
          `${l.type === "add" ? "+" : l.type === "del" ? "-" : " "}${l.content}`
        ),
      ])
      .join("\n");
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="diff-view" role="region" aria-label="Git Diff Viewer">
      <div className="git-notice-banner">
        <Info size={14} />
        <span>
          <strong>Illustrative Diff Examples</strong> — {activeDiff.note}
        </span>
      </div>

      {/* File Selector Tabs */}
      <div className="diff-toolbar">
        <div className="diff-file-tabs" role="tablist" aria-label="Illustrative diff files">
          {illustrativeDiffs.map((diff) => (
            <button
              key={diff.id}
              role="tab"
              aria-selected={diff.id === activeDiff.id}
              className={`diff-file-tab${diff.id === activeDiff.id ? " active" : ""}`}
              onClick={() => setState((p) => ({ ...p, selectedDiffId: diff.id }))}
            >
              <FileDiff size={13} />
              <span>{diff.filePath.split("/").pop()}</span>
            </button>
          ))}
        </div>

        <div className="diff-controls">
          <div className="diff-layout-toggle" role="group" aria-label="Diff layout">
            <button
              className={layout === "unified" ? "active" : ""}
              onClick={() => setLayout("unified")}
              title="Unified diff"
            >
              <AlignLeft size={13} />
              <span>Unified</span>
            </button>
            <button
              className={layout === "split" ? "active" : ""}
              onClick={() => setLayout("split")}
              title="Side-by-side diff"
            >
              <Columns size={13} />
              <span>Split</span>
            </button>
          </div>
          <button className="editor-action-btn" onClick={handleCopy} title="Copy diff">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      {/* Diff Header */}
      <div className="diff-card">
        <div className="diff-card-header">
          <div>
            <div className="diff-card-title">{activeDiff.title}</div>
            <code className="diff-card-path">{activeDiff.filePath}</code>
          </div>
          <div className="diff-stats">
            <span className="diff-add-stat">+{activeDiff.additions}</span>
            <span className="diff-del-stat">-{activeDiff.deletions}</span>
          </div>
        </div>

        {activeDiff.hunks.map((hunk, hIdx) => (
          <div key={hIdx} className="diff-hunk">
            <div className="diff-hunk-header">{hunk.header}</div>

            {layout === "unified" ? (
              <div className="diff-code-block">
                {hunk.lines.map((line, i) => (
                  <div key={i} className={`diff-line ${line.type}`}>
                    <span className="diff-ln">{line.oldLine ?? ""}</span>
                    <span className="diff-ln">{line.newLine ?? ""}</span>
                    <span className="diff-gutter">
                      {line.type === "add" ? "+" : line.type === "del" ? "-" : " "}
                    </span>
                    <code>{line.content}</code>
                  </div>
                ))}
              </div>
            ) : (
              <div className="diff-split-grid">
                <div className="diff-split-col">
                  <div className="diff-split-head">Original</div>
                  {hunk.lines
                    .filter((l) => l.type !== "add")
                    .map((line, i) => (
                      <div key={i} className={`diff-line ${line.type}`}>
                        <span className="diff-ln">{line.oldLine ?? ""}</span>
                        <span className="diff-gutter">{line.type === "del" ? "-" : " "}</span>
                        <code>{line.content}</code>
                      </div>
                    ))}
                </div>
                <div className="diff-split-col">
                  <div className="diff-split-head">Updated</div>
                  {hunk.lines
                    .filter((l) => l.type !== "del")
                    .map((line, i) => (
                      <div key={i} className={`diff-line ${line.type}`}>
                        <span className="diff-ln">{line.newLine ?? ""}</span>
                        <span className="diff-gutter">{line.type === "add" ? "+" : " "}</span>
                        <code>{line.content}</code>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
