
export const gitBranches = [
  {
    name: "main",
    label: "main",
    description: "My overall career timeline from NIT Manipur through Devtron and AppZoy.",
    color: "var(--git-branch-main)",
    head: "8f21a9c",
    isDefault: true,
    linkedFile: "/profile/about.md",
  },
  {
    name: "career/appzoy",
    label: "career/appzoy",
    description: "Software Engineer at AppZoy (Jul 2024 – Present).",
    color: "var(--git-branch-feat)",
    head: "8f21a9c",
    linkedFile: "/experience/appzoy.md",
  },
  {
    name: "career/devtron",
    label: "career/devtron",
    description: "SDE and SDE Intern at Devtron Inc. (Jan 2024 – Jun 2024).",
    color: "var(--git-branch-k8s)",
    head: "3d84b10",
    linkedFile: "/experience/devtron-sde.md",
  },
  {
    name: "projects/personal-projects",
    label: "projects/personal-projects",
    description: "My public repositories: Attendance-go, MRS1_PD, and SimonGame.",
    color: "var(--git-branch-proj)",
    head: "5e19a02",
    realRepoUrl: "https://github.com/komalreddy3?tab=repositories",
    linkedFile: "/projects/attendance-go.md",
  },
];

// Newest first, like git log
export const gitCommits = [
  {
    hash: "8f21a9c",
    branch: "career/appzoy",
    parents: ["3d84b10"],
    isMerge: false,
    message: "Joined AppZoy as a Software Engineer",
    period: "Jul 2024 – Present",
    summary:
      "Working with Orthanc and OHIF. Before that, worked with HL7 and ASTM to improve communication between healthcare systems.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy",
    diffPresetId: "career-progression",
  },
  {
    hash: "3d84b10",
    branch: "career/devtron",
    parents: ["7c41e22"],
    isMerge: true,
    message: "Worked on Kubernetes auto-remediation and NATS Pub-Sub in Go at Devtron",
    period: "Jun 2024",
    summary:
      "Worked on a Go watcher that fixes common Kubernetes problems on its own, and on NATS messaging between the orchestrator and notifier.",
    linkedFile: "/experience/devtron-sde.md",
    linkedLabel: "Open Devtron SDE",
    diffPresetId: "devtron-growth",
  },
  {
    hash: "7c41e22",
    branch: "career/devtron",
    parents: ["5e19a02"],
    isMerge: false,
    message: "Added commands to Devtron's CLI as an intern",
    period: "Jan 2024 – May 2024",
    summary:
      "Added update, delete and notification-settings commands to the Go CLI, and tested them against real Kubernetes clusters.",
    linkedFile: "/experience/devtron-intern.md",
    linkedLabel: "Open Devtron intern",
    diffPresetId: "devtron-growth",
  },
  {
    hash: "5e19a02",
    branch: "projects/personal-projects",
    parents: ["1a08f3d"],
    isMerge: false,
    message: "Built Attendance-go, a movie recommender and Simon",
    period: "2023 – 2024",
    summary:
      "A Go API, a movie recommender and a Simon game. All on my GitHub.",
    linkedFile: "/projects/attendance-go.md",
    linkedLabel: "Open Attendance-go",
    realRepoUrl: "https://github.com/komalreddy3?tab=repositories",
    diffPresetId: "project-evolution",
  },
  {
    hash: "1a08f3d",
    branch: "main",
    parents: [],
    isMerge: false,
    message: "B.Tech CSE at NIT Manipur, 9.43 CPI, two gold medals",
    period: "2020 – 2024",
    summary:
      "B.Tech in CSE with a 9.43 CPI, plus the Institute Gold Medal and the Chairman's Gold Medal.",
    linkedFile: "/profile/education.md",
    linkedLabel: "Open Education",
    diffPresetId: "career-progression",
  },
];

export const careerMilestones = [
  {
    id: "nit-manipur",
    label: "NIT Manipur (B.Tech CSE · 2020–2024)",
    role: "Computer Science Student",
    focus: "Core CS fundamentals, algorithms, and early web/ML projects",
    technologies: ["C", "C++", "Data Structures", "Algorithms", "OS", "DBMS", "Computer Networks"],
    responsibilities: [
      "Completed B.Tech in Computer Science and Engineering with 9.43 CPI",
      "Received Institute Gold Medal and Chairman's Gold Medal",
      "Built foundational projects in Python, React, and Go",
    ],
  },
  {
    id: "devtron-intern",
    label: "Devtron Inc. (SDE Intern · Jan–May 2024)",
    role: "SDE Intern",
    focus: "CLI development in Go, Linux systems, and Git workflows",
    technologies: ["Go", "Cobra CLI", "Kubernetes", "Linux", "Git"],
    responsibilities: [
      "Added update, deletion, and notification commands to Devtron's Cobra CLI",
      "Tested CLI integrations against Kubernetes clusters",
      "Worked with Linux permissions, processes, and Git rebasing",
    ],
  },
  {
    id: "devtron-sde",
    label: "Devtron Inc. (SDE · Jun 2024)",
    role: "Software Development Engineer",
    focus: "Kubernetes event watching, auto-remediation, and NATS Pub-Sub",
    technologies: ["Go", "Kubernetes", "Helm", "NATS Pub-Sub", "Linux"],
    responsibilities: [
      "Contributed to an auto-remediation system in Go using a Kubernetes event watcher",
      "Worked on NATS Pub-Sub communication between orchestrator and notifier services",
      "Worked with Kubernetes pods, services, networking, and documentation",
    ],
  },
  {
    id: "appzoy",
    label: "AppZoy (Software Engineer · Jul 2024–Present)",
    role: "Software Engineer",
    focus: "Backend, HL7 and ASTM, and keeping docs up to date",
    technologies: ["Node.js", "DICOM", "Orthanc", "OHIF", "HL7 V2", "OpenAI APIs", "GCP Pub/Sub", "Docker Swarm", "React"],
    responsibilities: [
      "Work mostly on the backend",
      "Write and maintain technical documentation",
    ],
  },
  {
    id: "proj-simon",
    label: "Project: Simon Game (Frontend)",
    role: "Frontend App (React)",
    focus: "Client-side state management and browser audio cues",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks"],
    responsibilities: [
      "Built random sequence generation with progressive difficulty",
      "Synchronized visual highlights and audio cues",
    ],
  },
  {
    id: "proj-attendance",
    label: "Project: Attendance-go (Backend & K8s)",
    role: "Backend Microservice (Go)",
    focus: "REST APIs, PostgreSQL persistence, JWT auth, and container deployment",
    technologies: ["Go", "Docker", "Kubernetes", "PostgreSQL", "JWT", "Wire", "Mux Router", "Go-PG"],
    responsibilities: [
      "Built REST endpoints with Gorilla Mux and dependency injection via Wire",
      "Added JWT authentication and PostgreSQL persistence using Go-PG",
      "Configured Docker and Kubernetes deployment manifests",
    ],
  },
];

export const diffPresets = [
  {
    id: "career-progression",
    label: "Intern → Software Engineer",
    fromId: "devtron-intern",
    toId: "appzoy",
  },
  {
    id: "tech-focus",
    label: "College → Backend",
    fromId: "nit-manipur",
    toId: "appzoy",
  },
  {
    id: "devtron-growth",
    label: "Devtron: Intern → SDE",
    fromId: "devtron-intern",
    toId: "devtron-sde",
  },
  {
    id: "project-evolution",
    label: "Projects: Frontend → Go Backend",
    fromId: "proj-simon",
    toId: "proj-attendance",
  },
];
