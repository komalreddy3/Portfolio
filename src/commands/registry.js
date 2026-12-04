// Command Registry - Portfolio & Career Git Terminal
import { getNode, listDirectory, resolvePath } from "../virtualFS";
import { portfolioData as pd } from "../data/portfolioData";
import { gitBranches, gitCommits, careerMilestones } from "../data/gitData";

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
  return (
    candidates.find(
      (c) => c.startsWith(input.slice(0, 2)) || input.startsWith(c.slice(0, 2))
    ) || null
  );
}

function handleGitCommand({ state, setState }, rawArgs) {
  const args = rawArgs.trim();
  const tokens = args ? args.split(/\s+/) : [];
  const sub = (tokens[0] || "").toLowerCase();

  if (!sub || sub === "help") {
    pushLines(setState, [
      { text: "[ Career Git Commands ]", type: "banner" },
      { text: "  git status                  Show portfolio overview", type: "muted" },
      { text: "  git log                     Show career milestones (newest first)", type: "muted" },
      { text: "  git log --oneline           Show compact milestone list", type: "muted" },
      { text: "  git log --graph --oneline   Show career & project branch graph", type: "muted" },
      { text: "  git log --reverse           Show earliest milestone first", type: "muted" },
      { text: "  git branch                  List career and project branches", type: "muted" },
      { text: "  git checkout <branch>       Focus on a career or project branch", type: "muted" },
      { text: "  git diff                    Compare career milestones in Diff Viewer", type: "muted" },
      { text: "  git show <id>               Inspect a milestone and open its entry", type: "muted" },
      { text: "  git remote -v               Show GitHub remote URL", type: "muted" },
    ]);
    return;
  }

  if (sub === "status") {
    const activeBranch = state.activeGitBranch || "main";
    pushLines(setState, [
      { text: `On branch ${activeBranch}`, type: "banner" },
      { text: "", type: "" },
      { text: "Portfolio status:", type: "" },
      { text: `  Career milestones: ${pd.experience.length} roles (+ education)`, type: "muted" },
      { text: `  Projects: ${pd.projects.length} repositories`, type: "muted" },
      { text: `  Experience entries: ${pd.experience.length}`, type: "muted" },
      { text: "", type: "" },
      { text: "Working tree: clean", type: "success" },
      { text: "", type: "" },
      { text: "Explore:", type: "" },
      { text: "  git log", type: "muted" },
      { text: "  git branch", type: "muted" },
      { text: "  git diff", type: "muted" },
    ]);
    return;
  }

  if (sub === "branch") {
    const activeBranch = state.activeGitBranch || "main";
    pushLines(setState, [
      { text: "[ Career & Project Branches ]", type: "banner" },
      ...gitBranches.map((b) => ({
        text: `${b.name === activeBranch ? "* " : "  "}${b.name.padEnd(32)} ${b.head}  ${b.description}`,
        type: b.name === activeBranch ? "success" : "muted",
      })),
      { text: "", type: "" },
      { text: "Run 'git checkout <branch>' to filter the Git Graph.", type: "muted" },
    ]);
    return;
  }

  if (sub === "checkout" || sub === "switch") {
    const target = tokens[1];
    if (!target) {
      push(setState, `git ${sub}: missing branch name. Run 'git branch' to see branches.`, "error");
      return;
    }
    const found = gitBranches.find((b) => b.name === target);
    if (!found) {
      push(setState, `Branch '${target}' not found. Run 'git branch' to list branches.`, "error");
      return;
    }
    setState((prev) => ({
      ...prev,
      activeGitBranch: found.name,
      selectedCommitHash: found.head,
    }));
    push(setState, `Switched to branch '${found.name}'`, "success");
    if (found.linkedFile) {
      openInEditor(setState, found.linkedFile);
    }
    return;
  }

  if (sub === "log") {
    const hasGraph = tokens.includes("--graph");
    const hasOneline = tokens.includes("--oneline");
    const isReverse = tokens.includes("--reverse");
    const ordered = isReverse ? gitCommits.slice().reverse() : gitCommits;

    if (hasGraph) {
      const graphLines = [
        { text: "[ Career & Project Graph ]  (newest first)", type: "banner" },
        { text: "*   8f21a9c  (career/appzoy) Started working on medical imaging systems at AppZoy", type: "success" },
        { text: "|\\", type: "muted" },
        { text: "| * 4a92e1b  (projects/healthcare-integrations) HL7 V2 for HMS/LIS & AI integrations", type: "" },
        { text: "* | 6b12d4e  (projects/medical-imaging) Orthanc-based DICOM workflows", type: "" },
        { text: "* | 2d71c8f  GCP Pub/Sub integrations", type: "" },
        { text: "* | 9c31f5a  Docker Swarm deployments and debugging docs", type: "" },
        { text: "|/", type: "muted" },
        { text: "*   3d84b10  (career/devtron) Kubernetes auto-remediation & NATS Pub-Sub in Go", type: "" },
        { text: "*   7c41e22  Upgraded Devtron Cobra CLI commands as SDE Intern", type: "" },
        { text: "*   5e19a02  (projects/personal-projects) Attendance-go, MRS1_PD, and Simon Game", type: "" },
        { text: "*   1a08f3d  (main) B.Tech CSE at NIT Manipur (9.43 CPI · Gold Medals)", type: "muted" },
        { text: "", type: "" },
        { text: "Opening /git/graph in editor...", type: "muted" },
      ];
      pushLines(setState, graphLines);
      openInEditor(setState, "/git/graph");
      return;
    }

    if (hasOneline) {
      pushLines(setState, [
        {
          text: `[ Career Log --oneline${isReverse ? " --reverse" : ""} ]`,
          type: "banner",
        },
        ...ordered.map((c) => ({
          text: `${c.hash}  (${c.branch})  ${c.message}`,
          type: c.isMerge ? "success" : "",
        })),
      ]);
      return;
    }

    pushLines(setState, [
      {
        text: `[ Career Log${isReverse ? " --reverse" : ""} ]  (run 'git show <id>' to open a milestone)`,
        type: "banner",
      },
      ...ordered.flatMap((c) => [
        { text: `commit ${c.hash} (${c.branch})`, type: "warn" },
        { text: `Period: ${c.period}`, type: "muted" },
        { text: `    ${c.message}`, type: "" },
        { text: "", type: "" },
      ]),
    ]);
    return;
  }

  if (sub === "diff") {
    const from = careerMilestones[1];
    const to = careerMilestones[3];
    pushLines(setState, [
      { text: `git diff ${from.id}..${to.id}  (Career Progression)`, type: "banner" },
      { text: `- Role: ${from.role}`, type: "diff-del" },
      { text: `+ Role: ${to.role}`, type: "diff-add" },
      { text: `- Focus: ${from.focus}`, type: "diff-del" },
      { text: `+ Focus: ${to.focus}`, type: "diff-add" },
      { text: "Opening /git/diff in editor to compare any two milestones...", type: "muted" },
    ]);
    setState((prev) => ({
      ...prev,
      diffFromId: from.id,
      diffToId: to.id,
    }));
    openInEditor(setState, "/git/diff");
    return;
  }

  if (sub === "show") {
    const hash = tokens[1] || state.selectedCommitHash || gitCommits[0].hash;
    const commit = gitCommits.find((c) => c.hash.startsWith(hash));
    if (!commit) {
      push(setState, `Milestone '${hash}' not found. Run 'git log --oneline' to see IDs.`, "error");
      return;
    }
    pushLines(setState, [
      { text: `commit ${commit.hash} (${commit.branch})`, type: "warn" },
      { text: `Period: ${commit.period}`, type: "muted" },
      { text: "", type: "" },
      { text: `    ${commit.message}`, type: "banner" },
      { text: `    ${commit.summary}`, type: "" },
    ]);
    setState((prev) => ({ ...prev, selectedCommitHash: commit.hash }));
    if (commit.linkedFile) {
      openInEditor(setState, commit.linkedFile);
    } else {
      openInEditor(setState, "/git/graph");
    }
    return;
  }

  if (sub === "remote") {
    pushLines(setState, [
      { text: "origin  https://github.com/komalreddy3/Portfolio.git (fetch)", type: "" },
      { text: "origin  https://github.com/komalreddy3/Portfolio.git (push)", type: "" },
    ]);
    return;
  }

  push(setState, `git: '${sub}' is not supported. Run 'git help' to see available commands.`, "error");
}

export const commandRegistry = {
  help: {
    description: "Show available commands",
    execute({ setState }) {
      pushLines(setState, [
        { text: "Portfolio Commands:", type: "banner" },
        { text: "  whoami                      About me", type: "muted" },
        { text: "  experience                  My work experience (newest first)", type: "muted" },
        { text: "  projects                    My projects", type: "muted" },
        { text: "  skills                      My technical skills", type: "muted" },
        { text: "  education                   My degree at NIT Manipur", type: "muted" },
        { text: "  contact                     Email, GitHub, LinkedIn, Discord", type: "muted" },
        { text: "  bio                         Short background", type: "muted" },
        { text: "", type: "" },
        { text: "Files & Terminal:", type: "banner" },
        { text: "  ls [path]                   List files in a folder", type: "muted" },
        { text: "  cd <path>                   Change folder", type: "muted" },
        { text: "  cat <file>                  Open a file in the editor", type: "muted" },
        { text: "  pwd                         Show current folder", type: "muted" },
        { text: "  clear                       Clear terminal screen", type: "muted" },
        { text: "  history                     Show recent commands", type: "muted" },
        { text: "", type: "" },
        { text: "Career Git Commands:", type: "banner" },
        { text: "  git status                  Portfolio overview", type: "muted" },
        { text: "  git log [--oneline|--graph|--reverse]  Career & project milestones", type: "muted" },
        { text: "  git branch                  Career & project branches", type: "muted" },
        { text: "  git checkout <branch>       Focus on a branch", type: "muted" },
        { text: "  git diff                    Compare career milestones", type: "muted" },
        { text: "  git show <id>               Open a milestone", type: "muted" },
        { text: "  git remote -v               Show GitHub remote", type: "muted" },
      ]);
    },
  },

  whoami: {
    description: "Show my profile",
    execute({ setState }) {
      const p = pd.profile;
      pushLines(setState, [
        { text: `${p.name} (@${p.handle})`, type: "banner" },
        { text: `Role      : ${p.role}`, type: "" },
        { text: `Status    : ${p.status}`, type: "" },
        { text: `Focus     : ${p.focusSummary}`, type: "" },
        { text: `Location  : ${p.location}`, type: "" },
        { text: `Education : ${pd.education.degree}, ${pd.education.shortName} (${pd.education.cpi} CPI)`, type: "" },
      ]);
    },
  },

  bio: {
    description: "Show my background",
    execute({ setState }) {
      pushLines(setState, [
        { text: "[ About Me ]", type: "banner" },
        ...pd.profile.bio.map((line) => ({ text: line, type: "" })),
      ]);
    },
  },

  education: {
    description: "Show my education",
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
    description: "List folder contents",
    execute({ state, setState }, args) {
      const target = args.trim() || state.cwd || "/";
      const resolved = target.startsWith("/") ? target : resolvePath(state.cwd || "/", target);
      const node = getNode(resolved);
      if (!node) {
        push(setState, `ls: '${target}' does not exist.`, "error");
        return;
      }
      if (node !== "DIR") {
        push(setState, `ls: '${target}' is a file, not a folder.`, "error");
        return;
      }
      const entries = listDirectory(resolved);
      if (entries.length === 0) {
        push(setState, "(empty folder)", "muted");
        return;
      }
      const line = entries.map((e) => (e.isDir ? `${e.name}/` : e.name)).join("   ");
      push(setState, line);
    },
  },

  cd: {
    description: "Change folder",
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
        push(setState, `cd: folder '${target}' not found.`, "error");
      }
    },
  },

  pwd: {
    description: "Show current folder",
    execute({ state, setState }) {
      push(setState, state.cwd || "/");
    },
  },

  cat: {
    description: "Open a file in the editor",
    execute({ state, setState }, args) {
      const target = args.trim();
      if (!target) {
        push(setState, "Usage: cat <file>  (example: cat /README.md)", "error");
        return;
      }
      const resolved = target.startsWith("/") ? target : resolvePath(state.cwd || "/", target);
      const node = getNode(resolved);
      if (!node) {
        push(setState, `File '${target}' not found.`, "error");
        return;
      }
      if (node === "DIR") {
        push(setState, `'${target}' is a folder. Try 'ls ${target}'.`, "error");
        return;
      }
      openInEditor(setState, resolved);
      push(setState, `Opened ${resolved} in editor.`, "muted");
    },
  },

  open: {
    description: "Open a file in the editor",
    execute(ctx, args) {
      commandRegistry.cat.execute(ctx, args);
    },
  },

  skills: {
    description: "Show my technical skills",
    execute({ setState }) {
      const lines = [
        { text: "[ My Technical Skills ]", type: "banner" },
        ...pd.skillCategories.map((cat) => ({
          text: `  ${cat.title.padEnd(26)} ${cat.skills.map((s) => s.name).join(", ")}`,
          type: "muted",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /profile/skills.md' for more details.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  projects: {
    description: "List my projects",
    execute({ setState }) {
      const lines = [
        { text: "[ My Projects ]", type: "banner" },
        ...pd.projects.map((p, i) => ({
          text: `  [${String(i + 1).padStart(2, "0")}] ${p.repoName.padEnd(16)} ${p.title} (${p.category})`,
          type: "",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /projects/<id>.md' (for example 'cat /projects/attendance-go.md') to open one.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  experience: {
    description: "Show my work experience (newest first)",
    execute({ setState }) {
      const lines = [
        { text: "[ My Experience (Newest First) ]", type: "banner" },
        ...pd.experience.map((e) => ({
          text: `  ${e.period.padEnd(20)} ${e.role} — ${e.company}`,
          type: e.isCurrent ? "success" : "",
        })),
        { text: "", type: "" },
        { text: "Run 'cat /experience/appzoy.md' or 'git log' to explore.", type: "muted" },
      ];
      pushLines(setState, lines);
    },
  },

  contact: {
    description: "Show my contact details",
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
    description: "Career Git commands",
    execute: handleGitCommand,
  },

  history: {
    description: "Show recent commands",
    execute({ state, setState }) {
      const h = state.commandHistory || [];
      if (h.length === 0) {
        push(setState, "No commands run yet.", "muted");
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
    const hint = suggestion ? ` Did you mean '${suggestion}'?` : " Type 'help' to see available commands.";
    context.setState((prev) => ({
      ...prev,
      terminalOutput: [
        ...(prev.terminalOutput || []),
        { text: `Unknown command: ${cmd}.${hint}`, type: "error" },
      ],
    }));
    return;
  }

  entry.execute(context, args);
}
