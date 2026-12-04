// Virtual Filesystem - mirrors portfolioData and gitData as a navigable workspace tree
import { portfolioData as pd } from "../data/portfolioData";
import { gitBranches, gitCommits } from "../data/gitData";

const { profile, education, experience, projects, skillCategories } = pd;

const EXPERIENCE_ORDER = experience.map((e) => `${e.id}.md`);

function buildFS() {
  const files = {};

  files["/README.md"] = `# ${profile.name}

${profile.role} · ${profile.location} · ${profile.status}

${profile.tagline}

## How to Explore This Workspace
- **Explorer** (left): Browse \`experience/\` (newest first), \`projects/\`, \`profile/\`, and \`git/\`.
- **Git Graph**: Open \`/git/graph\` to explore my career timeline and project branches.
- **Git Diff**: Open \`/git/diff\` to compare how my roles, skills, and projects evolved.
- **Terminal** (bottom): Run \`help\`, \`git status\`, \`git log\`, \`projects\`, \`experience\`, or \`whoami\`.
- **Command Palette**: Press \`Ctrl+K\` for quick commands or \`Ctrl+P\` to search files.

## Links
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

  files["/profile/about.md"] = `# About Me

**${profile.name}** — ${profile.role}  
${profile.location} · ${profile.status}

${profile.bio.join("\n\n")}

## Focus Areas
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
    const bodySections = exp.contributionGroups
      ? exp.contributionGroups
          .map(
            (g) =>
              `### ${g.area}\n${g.items.map((item) => `- ${item}`).join("\n")}`
          )
          .join("\n\n")
      : exp.contributions.map((c) => `- ${c}`).join("\n");

    files[`/experience/${exp.id}.md`] = `# ${exp.role} — ${exp.company}
**${exp.period}** · ${exp.location}

${exp.summary}

## Key Contributions
${bodySections}

## Technologies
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

  // Career-inspired Git views
  files["/git/graph"] = "SPECIAL_VIEW:GIT_GRAPH";
  files["/git/diff"] = "SPECIAL_VIEW:GIT_DIFF";

  files["/git/log"] = [
    "# Career & Project Git Log (Newest First)",
    "# Career-inspired visualization based on my actual experience and projects.",
    "",
    ...gitCommits.map(
      (c) =>
        `commit ${c.hash} (${c.branch})${c.isMerge ? " [merge]" : ""}\nPeriod: ${c.period}\n\n    ${c.message}\n    ${c.summary}\n`
    ),
  ].join("\n");

  files["/git/branches"] = [
    "# Career & Project Branches",
    "",
    ...gitBranches.map(
      (b) =>
        `${b.isDefault ? "*" : " "} ${b.name.padEnd(32)} ${b.head}  ${b.description}${
          b.realRepoUrl ? `\n    GitHub: ${b.realRepoUrl}` : ""
        }`
    ),
  ].join("\n");

  files["/git/status"] = [
    "On branch main",
    "",
    "Portfolio status:",
    `  Career milestones: ${experience.length} roles (+ education)`,
    `  Projects: ${projects.length} repositories`,
    `  Experience entries: ${experience.length}`,
    "",
    "Working tree: clean",
    "",
    "Explore:",
    "  /git/graph   Interactive career & project commit graph",
    "  /git/diff    Compare career milestones and project evolution",
    "  git log      View milestones in the terminal",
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
    // Keep /experience in reverse chronological order
    if (p === "/experience") {
      const idxA = EXPERIENCE_ORDER.indexOf(a.name);
      const idxB = EXPERIENCE_ORDER.indexOf(b.name);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    }
    return a.name.localeCompare(b.name);
  });
}

export function resolvePath(cwd, target) {
  if (!target || target === "~") return "/";
  const cleaned = target.replace(/\/+$/, "") || "/";
  if (cleaned.startsWith("/")) return cleaned;
  const parts = cwd === "/" ? [] : cwd.split("/").filter(Boolean);
  target
    .split("/")
    .filter(Boolean)
    .forEach((seg) => {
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
