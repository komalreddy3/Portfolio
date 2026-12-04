import React, { useState, useMemo } from "react";
import { Columns, AlignLeft, Info, ArrowRight } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { careerMilestones, diffPresets } from "../../data/gitData";

function buildComparisonLines(fromMilestone, toMilestone) {
  const lines = [];

  lines.push({
    type: "context",
    label: "Comparing",
    content: `${fromMilestone.label}  →  ${toMilestone.label}`,
  });

  if (fromMilestone.role !== toMilestone.role) {
    lines.push({ type: "del", content: `Role: ${fromMilestone.role}` });
    lines.push({ type: "add", content: `Role: ${toMilestone.role}` });
  } else {
    lines.push({ type: "context", content: `Role: ${toMilestone.role}` });
  }

  if (fromMilestone.focus !== toMilestone.focus) {
    lines.push({ type: "del", content: `Focus: ${fromMilestone.focus}` });
    lines.push({ type: "add", content: `Focus: ${toMilestone.focus}` });
  }

  const fromTech = new Set(fromMilestone.technologies);
  const toTech = new Set(toMilestone.technologies);

  fromMilestone.technologies.forEach((t) => {
    if (!toTech.has(t)) {
      lines.push({ type: "del", content: `Tech: ${t}` });
    }
  });
  toMilestone.technologies.forEach((t) => {
    if (fromTech.has(t)) {
      lines.push({ type: "context", content: `Tech: ${t}` });
    } else {
      lines.push({ type: "add", content: `Tech: ${t}` });
    }
  });

  fromMilestone.responsibilities.forEach((r) => {
    lines.push({ type: "del", content: `Work: ${r}` });
  });
  toMilestone.responsibilities.forEach((r) => {
    lines.push({ type: "add", content: `Work: ${r}` });
  });

  return lines;
}

export default function GitDiffView() {
  const { state, setState } = useAppContext();
  const [layout, setLayout] = useState("unified"); // "unified" | "split"

  const fromId = state.diffFromId || "devtron-intern";
  const toId = state.diffToId || "appzoy";

  const fromMilestone =
    careerMilestones.find((m) => m.id === fromId) || careerMilestones[1];
  const toMilestone =
    careerMilestones.find((m) => m.id === toId) || careerMilestones[3];

  const diffLines = useMemo(
    () => buildComparisonLines(fromMilestone, toMilestone),
    [fromMilestone, toMilestone]
  );

  const additions = diffLines.filter((l) => l.type === "add").length;
  const deletions = diffLines.filter((l) => l.type === "del").length;

  return (
    <div className="diff-view" role="region" aria-label="Career and Project Diff">
      <div className="git-notice-banner">
        <Info size={14} />
        <span>
          <strong>Career &amp; Project Diff</strong> — Pick any two stages below to see how my role, skills, and work changed over time.
        </span>
      </div>

      {/* Quick Presets */}
      <div className="diff-presets" role="group" aria-label="Quick comparisons">
        {diffPresets.map((preset) => {
          const isActive = preset.fromId === fromId && preset.toId === toId;
          return (
            <button
              key={preset.id}
              type="button"
              className={`diff-file-tab${isActive ? " active" : ""}`}
              onClick={() =>
                setState((p) => ({
                  ...p,
                  diffFromId: preset.fromId,
                  diffToId: preset.toId,
                }))
              }
            >
              <span>{preset.label}</span>
            </button>
          );
        })}
      </div>

      {/* Milestone Selectors + Layout Toggle */}
      <div className="diff-toolbar">
        <div className="diff-selectors">
          <label className="diff-select-wrap">
            <span>From</span>
            <select
              value={fromId}
              onChange={(e) =>
                setState((p) => ({ ...p, diffFromId: e.target.value }))
              }
              aria-label="Compare from milestone"
            >
              {careerMilestones.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          <ArrowRight size={14} className="diff-arrow-icon" />

          <label className="diff-select-wrap">
            <span>To</span>
            <select
              value={toId}
              onChange={(e) =>
                setState((p) => ({ ...p, diffToId: e.target.value }))
              }
              aria-label="Compare to milestone"
            >
              {careerMilestones.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="diff-layout-toggle" role="group" aria-label="Diff view layout">
          <button
            type="button"
            className={layout === "unified" ? "active" : ""}
            onClick={() => setLayout("unified")}
          >
            <AlignLeft size={13} />
            <span>Unified</span>
          </button>
          <button
            type="button"
            className={layout === "split" ? "active" : ""}
            onClick={() => setLayout("split")}
          >
            <Columns size={13} />
            <span>Split</span>
          </button>
        </div>
      </div>

      {/* Diff Output */}
      <div className="diff-card">
        <div className="diff-card-header">
          <div>
            <div className="diff-card-title">
              {fromMilestone.role} → {toMilestone.role}
            </div>
            <code className="diff-card-path">
              git diff {fromMilestone.id}..{toMilestone.id}
            </code>
          </div>
          <div className="diff-stats">
            <span className="diff-add-stat">+{additions}</span>
            <span className="diff-del-stat">-{deletions}</span>
          </div>
        </div>

        <div className="diff-hunk-header">
          @@ {fromMilestone.label} .. {toMilestone.label} @@
        </div>

        {layout === "unified" ? (
          <div className="diff-code-block">
            {diffLines.map((line, i) => (
              <div key={i} className={`diff-line ${line.type}`}>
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
              <div className="diff-split-head">{fromMilestone.label}</div>
              {diffLines
                .filter((l) => l.type !== "add")
                .map((line, i) => (
                  <div key={i} className={`diff-line ${line.type}`}>
                    <span className="diff-gutter">
                      {line.type === "del" ? "-" : " "}
                    </span>
                    <code>{line.content}</code>
                  </div>
                ))}
            </div>
            <div className="diff-split-col">
              <div className="diff-split-head">{toMilestone.label}</div>
              {diffLines
                .filter((l) => l.type !== "del")
                .map((line, i) => (
                  <div key={i} className={`diff-line ${line.type}`}>
                    <span className="diff-gutter">
                      {line.type === "add" ? "+" : " "}
                    </span>
                    <code>{line.content}</code>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
