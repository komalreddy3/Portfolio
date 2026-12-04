// Command Registry - Portfolio & Simulated Git Terminal
import { getNode, listDirectory, resolvePath } from "../virtualFS";
import { portfolioData as pd } from "../data/portfolioData";
import {
  gitBranches,
  gitCommits,
  illustrativeDiffs,
  simulatedGitStatus,
} from "../data/gitData";

function pushLines(setState, lines) {
  setState((prev) => ({
    ...prev,
    terminalOutput: [...prev.terminalOutput, ...lines],
  }));
}

function push(setState, text, type = "") {
  setState((prev) => ({
    ...prev,
    terminalOutput: [...prev.terminalOutput, { text: String(text), type }],
  }));
}

function openInEditor(setState, path) {
  setState((prev) => {
    const openTabs = prev.openTabs?.includes(path)
      ? prev.openTabs
      : [...(prev.openTabs || []), path];
    const recentFiles = [
      path,
      ...(prev.recentFiles || []).filter((p) => p !== path),
    ].slice(0, 6);
    return {
      ...prev,
      openTabs,
      activeTab: path,
      recentFiles,
    };
  });
}

function suggestCommand(input) {
  const candidates = Object.keys(commandRegistry);
  const match = candidates.find(
    (c) => c.startsWith(input.slice(0, 2)) || input.startsWith(c.slice(0, 2))
  );
  return match || null;
}

function handleGitCommand({ state, setState }, rawArgs) {
  const args = rawArgs.trim();
  const tokens = args ? args.split(/\s+/) : [];
  const sub = (tokens[0] || "").toLowerCase();

  if (!sub || sub === "help") {
    pushLines(setState, [
      { text: "[ Simulated Git CLI ]  (client-side portfolio simulation)", type: "banner" },
      { text: "  git status                  Show simulated workspace status", type: "muted" },
      { text: "  git log                     Show detailed simulated commit log", type: "muted" },
      { text: "  git log --oneline           Show compact commit history", type: "muted" },
      { text: "  git log --graph --oneline   Show ASCII branch & merge graph", type: "muted" },
      { text: "  git branch                  List simulated branches", type: "muted" },
      { text: "  git checkout <branch>       Switch active branch in workspace", type: "muted" },
      { text: "  git diff [id]               Show illustrative diff & open Diff Viewer", type: "muted" },
      { text: "  git show <hash>             Inspect a simulated commit", type: "muted" },
      { text: "  git remote -v               Show real GitHub repository remote", type: "muted" },
    ]);
    return;
  }

  if (sub === "status") {
    const activeBranch = state.activeGitBranch || simulatedGitStatus.branch;
    pushLines(setState, [
      { text: `On branch ${activeBranch}  [simulated client-side repository]`, type: "banner" },
      { text: `Your branch is tracking '${simulatedGitStatus.remote}'.`, type: "muted" },
      { text: "", type: "" },
      { text: "Changes staged for review:", type: "" },
      ...simulatedGitStatus.staged.map((f) => ({
        text: `  modified:   ${f.path}  (${f.note})`,
        type: "success",
      })),
      { text: "", type: "" },
      { text: "Tracked workspace files:", type: "" },
      ...simulatedGitStatus.unstaged.map((f) => ({
        text: `  modified:   ${f.path}  (${f.note})`,
        type: "warn",
      })),
      { text: "", type: "" },
      { text: "Tip: run 'git log --graph --oneline' or open /git/graph in the editor.", type: "muted" },
    ]);
    return;
  }

  if (sub === "branch") {
    const activeBranch = state.activeGitBranch || "main";
    pushLines(setState, [
      { text: "[ Simulated Branches ]", type: "banner" },
      ...gitBranches.map((b) => ({
        text: `${b.name === activeBranch ? "* " : "  "}${b.name.padEnd(24)} ${b.head}  ${b.description}`,
        type: b.name === activeBranch ? "success" : "muted",
      })),
      { text: "", type: "" },
      { text: "Use 'git checkout <branch>' to filter the Git Graph to a branch.", type: "muted" },
    ]);
    return;
  }

  if (sub === "checkout" || sub === "switch") {
    const target = tokens[1];
    if (!target) {
      push(setState, `git ${sub}: missing branch name. Try 'git branch' to list branches.`, "error");
      return;
    }
    const found = gitBranches.find((b) => b.name === target);
    if (!found) {
      push(setState, `error: pathspec '${target}' did not match any simulated branch.`, "error");
      return;
    }
    setState((prev) => ({ ...prev, activeGitBranch: found.name }));
    push(setState, `Switched to simulated branch '${found.name}'`, "success");
    return;
  }

  if (sub === "log") {
    const hasGraph = tokens.includes("--graph");
    const hasOneline = tokens.includes("--oneline");

    if (hasGraph) {
      const graphLines = [
        { text: "[ Simulated Commit Graph ]  (illustrative timeline)", type: "banner" },
        { text: `*   sim-f9c12a  (HEAD -> main) merge: integrate healthcare platform & public repos`, type: "success" },
        { text: `|\\`, type: "muted" },
        { text: `| * sim-c51d88  (feat/portfolio-projects) Attendance-go, MRS1_PD & React apps`, type: "" },
        { text: `* | sim-e8b304  (feat/appzoy-healthcare) DICOM/Orthanc, NATS, HL7 V2 & Swarm`, type: "" },
        { text: `|\\|`, type: "muted" },
        { text: `| * sim-d72e19  (fix/persistence-and-cli) harden container persistence & secrets`, type: "warn" },
        { text: `| * sim-a39f02  feat(hl7): HL7 V2 parser for HMS & LIS integration`, type: "" },
        { text: `|/`, type: "muted" },
        { text: `*   sim-91c40e  merge: complete Devtron SDE & Intern Kubernetes track`, type: "success" },
        { text: `|\\`, type: "muted" },
        { text: `| * sim-b4a910  (feat/devtron-k8s) Go K8s event watcher & NATS auto-remediation`, type: "" },
        { text: `| * sim-52d004  feat(cli): Devtron Cobra CLI commands`, type: "" },
        { text: `|/`, type: "muted" },
        { text: `*   sim-70e211  init: B.Tech CSE at NIT Manipur (9.43 CPI · Gold Medals)`, type: "muted" },
        { text: "", type: "" },
        { text: "Opening /git/graph in editor...", type: "muted" },
      ];
      pushLines(setState, graphLines);
      openInEditor(setState, "/git/graph");
      return;
    }

    if (hasOneline) {
      pushLines(setState, [
        { text: "[ Simulated Log --oneline ]", type: "banner" },
        ...gitCommits.map((c) => ({
          text: `${c.shortHash}  (${c.branch})  ${c.message}`,
          type: c.isMerge ? "success" : "",
        })),
      ]);
      return;
    }

    pushLines(setState, [
      { text: "[ Simulated Commit Log ]  (real repo history on github.com/komalreddy3)", type: "banner" },
      ...gitCommits.flatMap((c) => [
        { text: `commit ${c.hash} (${c.branch})`, type: "warn" },
        { text: `Author: ${c.author}`, type: "muted" },
        { text: `Period: ${c.period}`, type: "muted" },
        { text: `    ${c.message}`, type: "" },
        { text: "", type: "" },
      ]),
    ]);
    return;
  }

  if (sub === "diff") {
    const query = tokens[1];
    const diff =
      illustrativeDiffs.find((d) => d.id === query || d.filePath.includes(query || "")) ||
      illustrativeDiffs[0];
    const lines = [
      { text: `diff --git a/${diff.filePath} b/${diff.filePath}  [illustrative example]`, type: "banner" },
      { text: `# ${diff.note}`, type: "muted" },
    ];
    diff.hunks.forEach((hunk) => {
      lines.push({ text: hunk.header, type: "warn" });
      hunk.lines.forEach((l) => {
        if (l.type === "add") lines.push({ text: `+${l.content}`, type: "diff-add" });
        else if (l.type === "del") lines.push({ text: `-${l.content}`, type: "diff-del" });
        else lines.push({ text: ` ${l.content}`, type: "muted" });
      });
    });
    lines.push({ text: "Opening /git/diff in editor...", type: "muted" });
    pushLines(setState, lines);
    setState((prev) => ({ ...prev, selectedDiffId: diff.id }));
    openInEditor(setState, "/git/diff");
    return;
  }

  if (sub === "show") {
    const hash = tokens[1] || state.selectedCommitHash || gitCommits[0].hash;
    const commit = gitCommits.find((c) => c.hash.startsWith(hash));
    if (!commit) {
      push(setState, `fatal: bad object '${hash}'. Try 'git log --oneline' to see simulated hashes.`, "error");
      return;
    }
    pushLines(setState, [
      { text: `commit ${commit.hash} (${commit.branch}) [simulated]`, type: "warn" },
      { text: `Author: ${commit.author}`, type: "muted" },
      { text: `Period: ${commit.period}`, type: "muted" },
      { text: "", type: "" },
      { text: `    ${commit.message}`, type: "banner" },
      { text: `    ${commit.summary}`, type: "" },
      { text: "", type: "" },
      { text: `Files: ${commit.filesChanged.join(", ")}`, type: "muted" },
    ]);
    setState((prev) => ({ ...prev, selectedCommitHash: commit.hash }));
    openInEditor(setState, "/git/graph");
    return;
  }

  if (sub === "remote") {
    pushLines(setState, [
      { text: `origin  ${simulatedGitStatus.remoteUrl} (fetch)`, type: "" },
      { text: `origin  ${simulatedGitStatus.remoteUrl} (push)`, type: "" },
    ]);
    return;
  }

  push(setState, `git: '${sub}' is not a supported command. Run 'git help' for supported subcommands.`, "error");
}

export const commandRegistry = {
  help: {
    description: "Show available commands",
    execute({ setState }) {
      pushLines(setState, [
        { text: "Workspace & Portfolio Commands:", type: "banner" },
        { text: "  whoami                      Profile summary", type: "muted" },
        { text: "  projects                    List repositories & projects", type: "muted" },
        { text: "  experience                  Career timeline", type: "muted" },
        { text: "  skills                      Technical stack by category", type: "muted" },
        { text: "  education                   Academic background (NIT Manipur)", type: "muted" },
        { text: "  contact                     Email, GitHub, LinkedIn, Discord", type: "muted" },
        { text: "  bio                         Developer background", type: "muted" },
        { text: "", type: "" },
        { text: "Filesystem & Editor:", type: "banner" },
        { text: "  ls [path]                   List directory contents", type: "muted" },
        { text: "  cd <path>                   Change working directory", type: "muted" },
        { text: "  cat <file>                  Open file in editor", type: "muted" },
        { text: "  pwd                         Print working directory", type: "muted" },
        { text: "  clear                       Clear terminal output", type: "muted" },
        { text: "  history                     Show command history", type: "muted" },
        { text: "", type: "" },
        { text: "Simulated Git Workflow:", type: "banner" },
        { text: "  git status                  Simulated repository status", type: "muted" },
        { text: "  git log [--oneline|--graph] Simulated commit history", type: "muted" },
        { text: "  git branch                  List simulated branches", type: "muted" },
        { text: "  git checkout <branch>       Switch simulated branch", type: "muted" },
        { text: "  git diff                    Open illustrative diff viewer", type: "muted" },
        { text: "  git show <hash>             Inspect simulated commit", type: "muted" },
        { text: "  git remote -v               Show GitHub remote URL", type: "muted" },
      ]);
    },
  },

  whoami: {
    description: "Print developer identity",
    execute({ setState }) {
      const p = pd.profile;
      pushLines(setState, [
        { text: `${p.name} (@${p.handle})`, type: "banner" },
        { text: `Role      : ${p.role} at ${p.currentCompany}`, type: "" },
        { text: `Location  : ${p.location}`, type: "" },
        { text: `Education : ${pd.education.degree}, ${pd.education.shortName} (${pd.education.cpi} CPI)`, type: "" },
        { text: `GitHub    : ${p.github}`, type: "muted" },
      ]);
    },
  },

  bio: {
    description: "Print developer background",
    execute({ setState }) {
      pushLines(setState, [
        { text: "[ Bio ]", type: "banner" },
        ...pd.profile.bio.map((line) => ({ text: line, type: "" })),
      ]);
    },
  },

  education: {
    description: "Show academic background",
    execute({ setState }) {
      const e = pd.education;
      pushLines(setState, [
        { text: "[ Education ]", type: "banner" },
        { text: `  ${e.institution} (${e.period})`, type: "" },
        { text: `  ${e.degree}`, type: "muted" },
        { text: `  CPI: ${e.cpi} · Honors: ${e.honors.join(", ")}`, type: "success" },
      ]);
      openInEditor(setState, "/profile/education.md");
    },
  },

  ls: {
    description: "List directory contents",
    execute({ state, setState }, args) {
      const target = args.trim() || state.cwd || "/";
      const resolved = target.startsWith("/") ? target : resolvePath(state.cwd || "/", target);
      const node = getNode(resolved);
      if (!node) {
        push(setState, `ls: cannot access '${target}': No such file or directory`, "error");
        return;
      }
      if (node !== "DIR") {
        push(setState, `ls: '${target}' is not a directory`, "error");
        return;
      }
      const entries = listDirectory(resolved);
      if (entries.length === 0) {
        push(setState, "(empty directory)", "muted");
        return;
      }
      const line = entries.map((e) => (e.isDir ? `${e.name}/` : e.name)).join("   ");
      push(setState, line);
    },
  },

  cd: {
    description: "Change directory",
    execute({ state, setState }, args) {
      const target = args.trim() || "/";
      const resolved = resolvePath(state.cwd || "/", target);
      const node = getNode(resolved);
      if (node === "DIR") {
        setState((prev) => ({
          ...prev,
          cwd: resolved,
          terminalOutput: [...prev.terminalOutput, { text: resolved, type: "muted" }],
        }));
      } else {
        push(setState, `cd: no such directory: ${target}`, "error");
      }
    },
  },

  pwd: {
    description: "Print working directory",
    execute({ state, setState }) {
      push(setState, state.cwd || "/");
    },
  },

  cat: {
    description: "Open file in editor",
    execute({ state, setState }, args) {
      const target = args.trim();
      if (!target) {
        push(setState, "cat: missing file operand. Try 'cat /README.md'", "error");
        return;
      }
      const resolved = target.startsWith("/") ? target : resolvePath(state.cwd || "/", target);
      const node = getNode(resolved);
      if (!node) {
        push(setState, `cat: ${target}: No such file or directory`, "error");
        return;
      }
      if (node === "DIR") {
        push(setState, `cat: ${target}: Is a directory. Try 'ls ${target}'`, "error");
        return;
      }
      openInEditor(setState, resolved);
      push(setState, `Opened ${resolved} in editor.`, "muted");
    },
  },

  open: {
    description: "Open file in editor",
    execute(ctx, args) {
      commandRegistry.cat.execute(ctx, args);
    },
  },

  skills: {
    description: "Show technical skills",
    execute({ setState }) {
      const lines = [
        { text: "[ Technical Skills ]", type: "banner" },
        ...pd.skillCategories.map((cat) => ({
          text: `  ${cat.title.padEnd(24)} ${cat.skills.map((s) => s.name).join(", ")}`,
          type: "muted",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /profile/skills.md' for detailed production context.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  projects: {
    description: "List all projects",
    execute({ setState }) {
      const lines = [
        { text: "[ Repositories & Projects ]", type: "banner" },
        ...pd.projects.map((p, i) => ({
          text: `  [${String(i + 1).padStart(2, "0")}] ${p.repoName.padEnd(16)} ${p.title} (${p.category})`,
          type: "",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /projects/<id>.md' (e.g. 'cat /projects/attendance-go.md') to inspect.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  experience: {
    description: "Show career timeline",
    execute({ setState }) {
      const lines = [
        { text: "[ Experience ]", type: "banner" },
        ...pd.experience.map((e) => ({
          text: `  ${e.period.padEnd(20)} ${e.role} @ ${e.company}`,
          type: e.isCurrent ? "success" : "",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /experience/appzoy.md' or 'git log --graph --oneline' to explore.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  contact: {
    description: "Show contact information",
    execute({ setState }) {
      const p = pd.profile;
      pushLines(setState, [
        { text: "[ Contact ]", type: "banner" },
        { text: `  Email   : ${p.email}`, type: "" },
        { text: `  GitHub  : ${p.github}`, type: "" },
        { text: `  LinkedIn: ${p.linkedin}`, type: "" },
        { text: `  Discord : ${p.discord}`, type: "" },
        { text: `  Location: ${p.location}`, type: "" },
      ]);
    },
  },

  git: {
    description: "Simulated Git workflow commands",
    execute: handleGitCommand,
  },

  history: {
    description: "Show command history",
    execute({ state, setState }) {
      const h = state.commandHistory || [];
      if (h.length === 0) {
        push(setState, "(no command history yet)", "muted");
        return;
      }
      const lines = h
        .slice()
        .reverse()
        .map((cmd, i) => ({
          text: `  ${String(i + 1).padStart(3)}: ${cmd}`,
          type: "muted",
        }));
      pushLines(setState, [{ text: "[ Command History ]", type: "banner" }, ...lines]);
    },
  },

  clear: {
    description: "Clear terminal",
    execute({ setState }) {
      setState((prev) => ({ ...prev, terminalOutput: [] }));
    },
  },
};

export function runCommand(input, context) {
  const trimmed = input.trim();
  if (!trimmed) return;

  context.setState((prev) => ({
    ...prev,
    commandHistory: [trimmed, ...(prev.commandHistory || []).slice(0, 49)],
    terminalOutput: [
      ...(prev.terminalOutput || []),
      { text: `$ ${trimmed}`, type: "cmd" },
    ],
  }));

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1).join(" ");

  const entry = commandRegistry[cmd];
  if (!entry) {
    const suggestion = suggestCommand(cmd);
    const hint = suggestion ? ` Did you mean '${suggestion}'?` : " Type 'help' for available commands.";
    context.setState((prev) => ({
      ...prev,
      terminalOutput: [
        ...(prev.terminalOutput || []),
        { text: `Command not found: ${cmd}.${hint}`, type: "error" },
      ],
    }));
    return;
  }

  entry.execute(context, args);
}
