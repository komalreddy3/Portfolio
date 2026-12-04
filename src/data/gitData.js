// Career-Inspired Simulated Git Data
// Represents my professional journey and projects as a Git repository.
// Note: This is a client-side career visualization, not a live repository history.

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
    name: "projects/medical-imaging",
    label: "projects/medical-imaging",
    description: "DICOM workflows with Orthanc, GCP Pub/Sub messaging, and Docker Swarm deployments.",
    color: "var(--git-branch-proj)",
    head: "6b12d4e",
    linkedFile: "/experience/appzoy.md",
  },
  {
    name: "projects/healthcare-integrations",
    label: "projects/healthcare-integrations",
    description: "HL7 V2 support for HMS and LIS integrations, plus dedicated AI service integrations.",
    color: "var(--git-branch-fix)",
    head: "4a92e1b",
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

// Newest first (default git log order)
export const gitCommits = [
  {
    hash: "8f21a9c",
    branch: "career/appzoy",
    parents: ["6b12d4e", "4a92e1b"],
    isMerge: true,
    message: "Started working on medical imaging systems at AppZoy",
    period: "Jul 2024 – Present",
    summary:
      "I joined AppZoy as a Software Engineer, working on medical imaging systems, backend services, healthcare integrations, and containerized deployments.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy Experience",
    diffPresetId: "career-progression",
  },
  {
    hash: "6b12d4e",
    branch: "projects/medical-imaging",
    parents: ["2d71c8f"],
    isMerge: false,
    message: "Contributed to Orthanc-based DICOM workflows",
    period: "Jul 2024 – Present",
    summary:
      "I contributed to DICOM processing workflows with Orthanc and debugged medical imaging data pipelines.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy Experience",
    diffPresetId: "tech-focus",
  },
  {
    hash: "2d71c8f",
    branch: "projects/medical-imaging",
    parents: ["9c31f5a"],
    isMerge: false,
    message: "Contributed to GCP Pub/Sub integrations",
    period: "Jul 2024 – Present",
    summary:
      "I contributed to messaging and event communication across services using Google Cloud Pub/Sub.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy Experience",
    diffPresetId: "tech-focus",
  },
  {
    hash: "9c31f5a",
    branch: "projects/medical-imaging",
    parents: ["3d84b10"],
    isMerge: false,
    message: "Worked on Docker Swarm deployments and debugging docs",
    period: "Jul 2024 – Present",
    summary:
      "I contributed to containerizing and deploying system components with Docker Swarm, debugging service issues, and maintaining technical documentation.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy Experience",
    diffPresetId: "tech-focus",
  },
  {
    hash: "4a92e1b",
    branch: "projects/healthcare-integrations",
    parents: ["3d84b10"],
    isMerge: false,
    message: "Worked on HL7 V2 support for HMS and LIS and AI integrations",
    period: "Jul 2024 – Present",
    summary:
      "I worked on HL7 V2 support for HMS and LIS integrations and contributed to integrating AI capabilities through dedicated service integrations and OpenAI APIs.",
    linkedFile: "/experience/appzoy.md",
    linkedLabel: "Open AppZoy Experience",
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
      "As an SDE at Devtron Inc., I contributed to an auto-remediation watcher in Go and NATS Pub-Sub communication between orchestrator and notifier services.",
    linkedFile: "/experience/devtron-sde.md",
    linkedLabel: "Open Devtron SDE Experience",
    diffPresetId: "devtron-growth",
  },
  {
    hash: "7c41e22",
    branch: "career/devtron",
    parents: ["5e19a02"],
    isMerge: false,
    message: "Upgraded Devtron Cobra CLI commands as SDE Intern",
    period: "Jan 2024 – May 2024",
    summary:
      "As an SDE Intern at Devtron Inc., I added update, deletion, and notification commands to the Go CLI and worked with Linux and Kubernetes clusters.",
    linkedFile: "/experience/devtron-intern.md",
    linkedLabel: "Open Devtron Intern Experience",
    diffPresetId: "devtron-growth",
  },
  {
    hash: "5e19a02",
    branch: "projects/personal-projects",
    parents: ["1a08f3d"],
    isMerge: false,
    message: "Built Attendance-go, Movie Recommendation System, and Simon Game",
    period: "2023 – 2024",
    summary:
      "I built backend, machine learning, and frontend projects available on my GitHub.",
    linkedFile: "/projects/attendance-go.md",
    linkedLabel: "Open Attendance-go Repo",
    realRepoUrl: "https://github.com/komalreddy3?tab=repositories",
    diffPresetId: "project-evolution",
  },
  {
    hash: "1a08f3d",
    branch: "main",
    parents: [],
    isMerge: false,
    message: "Completed B.Tech in CSE at NIT Manipur (9.43 CPI · Gold Medals)",
    period: "2020 – 2024",
    summary:
      "I graduated in Computer Science and Engineering from NIT Manipur with a 9.43 CPI and received the Institute Gold Medal and Chairman's Gold Medal.",
    linkedFile: "/profile/education.md",
    linkedLabel: "Open Education",
    diffPresetId: "career-progression",
  },
];

// Milestones for interactive Career & Project Diff comparison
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
    focus: "Backend engineering, medical imaging systems, healthcare integrations, and cloud infrastructure",
    technologies: [
      "Node.js",
      "Python",
      "React",
      "Docker Swarm",
      "DICOM",
      "Orthanc",
      "OHIF",
      "HL7 V2",
      "GCP Pub/Sub",
      "OpenAI APIs",
    ],
    responsibilities: [
      "Contributed to DICOM processing workflows involving Orthanc",
      "Contributed to messaging and event communication using GCP Pub/Sub",
      "Worked on HL7 V2 support for HMS and LIS integrations",
      "Contributed to dedicated AI service integrations using OpenAI APIs",
      "Contributed to containerizing and deploying components with Docker Swarm",
      "Debugged cross-service issues and wrote technical documentation",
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
    label: "CS Foundation → Backend & Cloud",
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
