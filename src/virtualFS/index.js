// Virtual Filesystem - mirrors portfolioData and gitData as a navigable workspace tree
import { portfolioData as pd } from "../data/portfolioData";
import { gitBranches, gitCommits, simulatedGitStatus } from "../data/gitData";

const { profile, education, experience, projects, skillCategories } = pd;

function buildFS() {
  const files = {};

  files["/README.md"] = `# ${profile.name}

${profile.role} · ${profile.location} · Currently at ${profile.currentCompany}

${profile.tagline}

## Workspace Guide
- **Explorer** (left): Browse \`experience/\`, \`projects/\`, \`profile/\`, and \`git/\`
- **Git Graph**: Open \`/git/graph\` to inspect the simulated career commit graph, branches, and illustrative diffs
- **Terminal** (bottom): Run \`help\`, \`git status\`, \`git log --graph --oneline\`, \`projects\`, \`whoami\`, or \`cat <file>\`
- **Command Palette**: Press \`Ctrl+K\` for commands or \`Ctrl+P\` to jump to any file

## Quick Links
- [GitHub](${profile.github})
- [LinkedIn](${profile.linkedin})
- Email: \`${profile.email}\`
`;

  files["/contact.md"] = `# Contact

- **Email**: ${profile.email}
- **GitHub**: [${profile.github}](${profile.github})
- **LinkedIn**: [${profile.linkedin}](${profile.linkedin})
- **Discord**: ${profile.discord}
- **Location**: ${profile.location}
`;

  files["/profile/about.md"] = `# About ${profile.name}

**${profile.role}** · ${profile.location}  
Current Role: Software Engineer at **${profile.currentCompany}**

${profile.bio.join("\n\n")}

## Technical Focus
${profile.coreFocus.map((f) => `- **${f.title}**: ${f.desc}`).join("\n")}
`;

  files["/profile/skills.md"] = `# Technical Skills

${skillCategories
  .map(
    (cat) =>
      `## ${cat.title}\n${cat.skills
        .map((s) => `- **${s.name}**: ${s.context}`)
        .join("\n")}`
  )
  .join("\n\n")}
`;

  files["/profile/education.md"] = `# Education

## ${education.institution} (${education.shortName})
- **Degree**: ${education.degree}
- **Period**: ${education.period}
- **Location**: ${education.location}
- **CPI**: ${education.cpi}
- **Honors**: ${education.honors.join(", ")}

${education.summary}

## Core Coursework
${education.coursework.map((c) => `- ${c}`).join("\n")}
`;

  experience.forEach((exp) => {
    files[`/experience/${exp.id}.md`] = `# ${exp.role}
**${exp.company}** · ${exp.period} · ${exp.location}

${exp.summary}

## Contributions
${exp.contributions.map((c) => `- ${c}`).join("\n")}

## Tech Stack
${exp.techStack.map((t) => `- ${t}`).join("\n")}
`;
  });

  projects.forEach((proj) => {
    files[`/projects/${proj.id}.md`] = `# ${proj.title}

**Repository**: \`${proj.repoName}\` · **Category**: ${proj.category} · **Status**: ${proj.status}

${proj.description}

## Features
${proj.features.map((f) => `- ${f}`).join("\n")}

## Implementation Details
${proj.implementationDetails}

## Tech Stack
${proj.techStack.join(", ")}

## Links
${proj.repoUrl ? `- GitHub Repository: [${proj.repoUrl}](${proj.repoUrl})` : ""}
${proj.liveUrl ? `- Live Deployment: [${proj.liveUrl}](${proj.liveUrl})` : ""}
`;
  });

  // Simulated Git files (interactive views in EditorPanel + readable text in terminal)
  files["/git/graph"] = "SPECIAL_VIEW:GIT_GRAPH";
  files["/git/diff"] = "SPECIAL_VIEW:GIT_DIFF";

  files["/git/log"] = [
    "# Simulated Portfolio Git Log (Illustrative Timeline)",
    "# Real repository histories are hosted on GitHub: https://github.com/komalreddy3",
    "",
    ...gitCommits.map(
      (c) =>
        `commit ${c.hash} (${c.branch})${c.isMerge ? " [merge]" : ""}\nAuthor: ${c.author}\nPeriod: ${c.period}\n\n    ${c.message}\n    ${c.summary}\n`
    ),
  ].join("\n");

  files["/git/branches"] = [
    "# Simulated Git Branches",
    "",
    ...gitBranches.map(
      (b) =>
        `${b.isDefault ? "*" : " "} ${b.name.padEnd(24)} ${b.head}  ${b.description}${
          b.realRepoUrl ? `\n    GitHub: ${b.realRepoUrl}` : ""
        }`
    ),
  ].join("\n");

  files["/git/status"] = [
    `On branch ${simulatedGitStatus.branch} (simulated client-side workspace)`,
    `Remote: ${simulatedGitStatus.remote} (${simulatedGitStatus.remoteUrl})`,
    "",
    "Changes staged for review:",
    ...simulatedGitStatus.staged.map((f) => `  modified:   ${f.path} (${f.note})`),
    "",
    "Tracked workspace files:",
    ...simulatedGitStatus.unstaged.map((f) => `  modified:   ${f.path} (${f.note})`),
    "",
    "Tip: Open /git/graph for the interactive commit graph or /git/diff for diffs.",
  ].join("\n");

  const dirs = new Set(["/", "/experience", "/projects", "/profile", "/git"]);
  Object.keys(files).forEach((p) => {
    const parts = p.split("/").filter(Boolean);
    let cur = "";
    for (let i = 0; i < parts.length - 1; i++) {
      cur = cur + "/" + parts[i];
      dirs.add(cur);
    }
  });

  const fs = {};
  dirs.forEach((d) => {
    fs[d] = "DIR";
  });
  Object.assign(fs, files);
  return fs;
}

const VFS = buildFS();

export function getNode(path) {
  let p = (path || "/").trim().replace(/\/+$/, "") || "/";
  return VFS[p] ?? null;
}

export function listDirectory(path) {
  let p = (path || "/").trim().replace(/\/+$/, "") || "/";
  const prefix = p === "/" ? "/" : p + "/";
  const results = [];
  const seen = new Set();

  Object.keys(VFS).forEach((key) => {
    if (key === p) return;
    if (!key.startsWith(prefix)) return;
    const rest = key.slice(prefix.length);
    if (!rest) return;
    const segment = rest.split("/")[0];
    if (seen.has(segment)) return;
    seen.add(segment);
    const childPath = p === "/" ? "/" + segment : p + "/" + segment;
    results.push({
      name: segment,
      path: childPath,
      isDir: VFS[childPath] === "DIR",
      isHidden: segment.startsWith("."),
    });
  });

  return results.sort((a, b) => {
    if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function resolvePath(cwd, target) {
  if (!target || target === "~") return "/";
  const cleaned = target.replace(/\/+$/, "") || "/";
  if (cleaned.startsWith("/")) return cleaned;
  const parts = (cwd === "/" ? [] : cwd.split("/").filter(Boolean));
  target.split("/").filter(Boolean).forEach((seg) => {
    if (seg === "..") parts.pop();
    else if (seg !== ".") parts.push(seg);
  });
  return "/" + parts.join("/");
}

export function getAllFiles() {
  return Object.keys(VFS)
    .filter((k) => VFS[k] !== "DIR")
    .map((path) => ({
      path,
      name: path.split("/").pop(),
      folder: path.slice(0, path.lastIndexOf("/")) || "/",
      content: VFS[path],
    }));
}
