// Client-side Simulated Git History & Illustrative Diffs
// NOTE: This is an illustrative portfolio simulation inspired by Komal's real engineering work.
// Real repository commit histories live on GitHub (linked directly on each branch/project).

export const gitBranches = [
  {
    name: "main",
    label: "main",
    description: "Primary career & portfolio timeline integrating completed engineering milestones.",
    color: "var(--git-branch-main)",
    head: "sim-f9c12a",
    isDefault: true
  },
  {
    name: "feat/appzoy-healthcare",
    label: "feat/appzoy-healthcare",
    description: "Event-driven DICOM/Orthanc pipelines, HL7 V2 parsing, AI services, and Docker Swarm.",
    color: "var(--git-branch-feat)",
    head: "sim-e8b304",
    realRepoUrl: null
  },
  {
    name: "feat/devtron-k8s",
    label: "feat/devtron-k8s",
    description: "Go Kubernetes event watcher, NATS Pub-Sub communication, and Cobra CLI upgrades.",
    color: "var(--git-branch-k8s)",
    head: "sim-b4a910",
    realRepoUrl: null
  },
  {
    name: "fix/persistence-and-cli",
    label: "fix/persistence-and-cli",
    description: "Illustrative bug-fix workflow covering storage persistence and CLI validation.",
    color: "var(--git-branch-fix)",
    head: "sim-d72e19",
    realRepoUrl: null
  },
  {
    name: "feat/portfolio-projects",
    label: "feat/portfolio-projects",
    description: "Public repositories including Attendance-go, MRS1_PD, KeeperApp, and interactive web apps.",
    color: "var(--git-branch-proj)",
    head: "sim-c51d88",
    realRepoUrl: "https://github.com/komalreddy3?tab=repositories"
  }
];

export const gitCommits = [
  {
    hash: "sim-f9c12a",
    shortHash: "sim-f9c12",
    branch: "main",
    parents: ["sim-e8b304", "sim-c51d88"],
    isMerge: true,
    message: "merge: integrate healthcare platform work and public portfolio repositories",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jul 2024 – Present",
    summary:
      "Simulated milestone representing current full-stack and event-driven systems work at AppZoy alongside public GitHub projects.",
    filesChanged: ["experience/appzoy.md", "projects/attendance-go.md", "README.md"],
    diffId: "diff-dicom-event"
  },
  {
    hash: "sim-e8b304",
    shortHash: "sim-e8b30",
    branch: "feat/appzoy-healthcare",
    parents: ["sim-d72e19", "sim-a39f02"],
    isMerge: true,
    message: "feat(appzoy): event-driven DICOM/Orthanc pipeline with NATS, HL7 V2 & Docker Swarm",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jul 2024 – Present",
    summary:
      "Inspired by production work at AppZoy: DICOM event routing with Orthanc, HL7 V2 parsing, dedicated OpenAI service, and Docker Swarm secret management.",
    filesChanged: ["services/dicom-router.js", "deploy/swarm-stack.yml"],
    diffId: "diff-dicom-event"
  },
  {
    hash: "sim-d72e19",
    shortHash: "sim-d72e1",
    branch: "fix/persistence-and-cli",
    parents: ["sim-a39f02"],
    isMerge: false,
    message: "fix(storage): harden containerized persistence volume & secret configuration",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "2024",
    summary:
      "Illustrative bug-fix commit showing how container persistence and secret mounts are stabilized in Swarm deployments.",
    filesChanged: ["deploy/swarm-stack.yml"],
    diffId: "diff-swarm-persistence"
  },
  {
    hash: "sim-a39f02",
    shortHash: "sim-a39f0",
    branch: "feat/appzoy-healthcare",
    parents: ["sim-91c40e"],
    isMerge: false,
    message: "feat(hl7): add HL7 V2 message parser for HMS and LIS integration",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jul 2024",
    summary:
      "Illustrative commit representing HL7 V2 healthcare messaging integration between Hospital Management Systems and LIS.",
    filesChanged: ["parsers/hl7-v2.js"],
    diffId: "diff-dicom-event"
  },
  {
    hash: "sim-c51d88",
    shortHash: "sim-c51d8",
    branch: "feat/portfolio-projects",
    parents: ["sim-91c40e"],
    isMerge: false,
    message: "feat(projects): Attendance-go microservice, MRS1_PD recommender & React apps",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "2023 – 2024",
    summary:
      "Represents Komal's public GitHub repositories. Click the GitHub link below to view real commit history.",
    filesChanged: ["projects/attendance-go.md", "projects/mrs.md", "projects/keeper-app.md"],
    realRepoUrl: "https://github.com/komalreddy3/Attendance-go/commits",
    diffId: "diff-attendance-go"
  },
  {
    hash: "sim-91c40e",
    shortHash: "sim-91c40",
    branch: "main",
    parents: ["sim-b4a910", "sim-70e211"],
    isMerge: true,
    message: "merge: complete Devtron SDE & Intern Kubernetes engineering track",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jun 2024",
    summary:
      "Merges Kubernetes auto-remediation, NATS Pub-Sub orchestration, and Cobra CLI enhancements from Devtron Inc.",
    filesChanged: ["experience/devtron-sde.md", "experience/devtron-intern.md"],
    diffId: "diff-k8s-watcher"
  },
  {
    hash: "sim-b4a910",
    shortHash: "sim-b4a91",
    branch: "feat/devtron-k8s",
    parents: ["sim-52d004"],
    isMerge: false,
    message: "feat(devtron): Go Kubernetes event watcher & NATS Pub-Sub auto-remediation",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jun 2024",
    summary:
      "Inspired by SDE work at Devtron Inc.: monitoring cluster events in Go and decoupling orchestrator/notifier via NATS.",
    filesChanged: ["pkg/watcher/reconcile.go", "pkg/pubsub/nats.go"],
    diffId: "diff-k8s-watcher"
  },
  {
    hash: "sim-52d004",
    shortHash: "sim-52d00",
    branch: "feat/devtron-k8s",
    parents: ["sim-70e211"],
    isMerge: false,
    message: "feat(cli): add update, delete, and notification commands to Devtron Cobra CLI",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "Jan 2024 – May 2024",
    summary:
      "Inspired by SDE Internship at Devtron Inc.: extending the open-source Kubernetes CLI with new management commands.",
    filesChanged: ["cmd/notification.go", "cmd/update.go"],
    diffId: "diff-k8s-watcher"
  },
  {
    hash: "sim-70e211",
    shortHash: "sim-70e21",
    branch: "main",
    parents: [],
    isMerge: false,
    message: "init: B.Tech CSE at NIT Manipur (9.43 CPI · Institute & Chairman's Gold Medals)",
    author: "Komal Reddy <workwithkomalreddy@gmail.com>",
    period: "2020 – 2024",
    summary:
      "Foundational computer science degree covering Data Structures, Algorithms, OS, DBMS, Computer Networks, and C/C++.",
    filesChanged: ["profile/education.md", "profile/about.md"],
    diffId: "diff-attendance-go"
  }
];

export const illustrativeDiffs = [
  {
    id: "diff-dicom-event",
    title: "Event-Driven DICOM Study Routing (Illustrative Example)",
    filePath: "services/dicom-router.js",
    language: "javascript",
    note: "Illustrative example inspired by event-driven Orthanc/NATS workflows — not a real production commit.",
    additions: 6,
    deletions: 2,
    hunks: [
      {
        header: "@@ -14,9 +14,13 @@ async function handleOrthancEvent(event) {",
        lines: [
          { type: "context", oldLine: 14, newLine: 14, content: "  const { studyInstanceUid, eventType } = event;" },
          { type: "del", oldLine: 15, newLine: null, content: "  const instanceNumber = requiredValue;" },
          { type: "add", oldLine: null, newLine: 15, content: "  const instanceNumber = event.instanceNumber ?? null;" },
          { type: "context", oldLine: 16, newLine: 16, content: "  if (!studyInstanceUid) return;" },
          { type: "del", oldLine: 17, newLine: null, content: "  await processStudySync(studyInstanceUid);" },
          { type: "add", oldLine: null, newLine: 17, content: "  await natsClient.publish('dicom.study.ready', {" },
          { type: "add", oldLine: null, newLine: 18, content: "    studyInstanceUid," },
          { type: "add", oldLine: null, newLine: 19, content: "    instanceNumber," },
          { type: "add", oldLine: null, newLine: 20, content: "    eventType," },
          { type: "add", oldLine: null, newLine: 21, content: "  });" },
          { type: "context", oldLine: 18, newLine: 22, content: "}" }
        ]
      }
    ]
  },
  {
    id: "diff-k8s-watcher",
    title: "Kubernetes Event Watcher & NATS Publish (Illustrative Example)",
    filePath: "pkg/watcher/reconcile.go",
    language: "go",
    note: "Illustrative Go snippet inspired by Kubernetes event watching & NATS pub-sub work — not actual Devtron source.",
    additions: 5,
    deletions: 2,
    hunks: [
      {
        header: "@@ -28,8 +28,11 @@ func (w *PodWatcher) OnUpdate(pod *v1.Pod) {",
        lines: [
          { type: "context", oldLine: 28, newLine: 28, content: "  if pod.Status.Phase == v1.PodRunning {" },
          { type: "context", oldLine: 29, newLine: 29, content: "      return" },
          { type: "context", oldLine: 30, newLine: 30, content: "  }" },
          { type: "del", oldLine: 31, newLine: null, content: "  log.Printf(\"pod unhealthy: %s\", pod.Name)" },
          { type: "del", oldLine: 32, newLine: null, content: "  w.remediateSync(pod)" },
          { type: "add", oldLine: null, newLine: 31, content: "  evt := RemediationEvent{Namespace: pod.Namespace, Pod: pod.Name}" },
          { type: "add", oldLine: null, newLine: 32, content: "  if err := w.nats.Publish(\"k8s.remediate\", evt); err != nil {" },
          { type: "add", oldLine: null, newLine: 33, content: "      w.logger.Errorw(\"failed to publish remediation event\", \"err\", err)" },
          { type: "add", oldLine: null, newLine: 34, content: "  }" },
          { type: "context", oldLine: 33, newLine: 35, content: "}" }
        ]
      }
    ]
  },
  {
    id: "diff-swarm-persistence",
    title: "Docker Swarm Volume & Secret Config (Illustrative Example)",
    filePath: "deploy/swarm-stack.yml",
    language: "yaml",
    note: "Illustrative Docker Swarm configuration demonstrating named volume persistence and secret mounting.",
    additions: 5,
    deletions: 1,
    hunks: [
      {
        header: "@@ -8,6 +8,10 @@ services:",
        lines: [
          { type: "context", oldLine: 8, newLine: 8, content: "  orthanc:" },
          { type: "context", oldLine: 9, newLine: 9, content: "    image: orthancteam/orthanc:latest" },
          { type: "del", oldLine: 10, newLine: null, content: "    # ephemeral container storage" },
          { type: "add", oldLine: null, newLine: 10, content: "    volumes:" },
          { type: "add", oldLine: null, newLine: 11, content: "      - orthanc_db:/var/lib/orthanc/db" },
          { type: "add", oldLine: null, newLine: 12, content: "    secrets:" },
          { type: "add", oldLine: null, newLine: 13, content: "      - dicom_service_token" },
          { type: "context", oldLine: 11, newLine: 14, content: "    deploy:" },
          { type: "context", oldLine: 12, newLine: 15, content: "      restart_policy:" }
        ]
      }
    ]
  },
  {
    id: "diff-attendance-go",
    title: "Attendance-go Router & Wire DI (Illustrative Example)",
    filePath: "internal/router/routes.go",
    language: "go",
    note: "Illustrative snippet reflecting Attendance-go's Gorilla Mux + JWT middleware setup. See GitHub for actual code.",
    additions: 4,
    deletions: 1,
    hunks: [
      {
        header: "@@ -10,5 +10,8 @@ func RegisterRoutes(r *mux.Router, h *AttendanceHandler) {",
        lines: [
          { type: "context", oldLine: 10, newLine: 10, content: "  api := r.PathPrefix(\"/api/v1\").Subrouter()" },
          { type: "del", oldLine: 11, newLine: null, content: "  api.HandleFunc(\"/attendance\", h.MarkAttendance).Methods(\"POST\")" },
          { type: "add", oldLine: null, newLine: 11, content: "  protected := api.PathPrefix(\"\").Subrouter()" },
          { type: "add", oldLine: null, newLine: 12, content: "  protected.Use(middleware.JWTAuth)" },
          { type: "add", oldLine: null, newLine: 13, content: "  protected.HandleFunc(\"/attendance\", h.MarkAttendance).Methods(\"POST\")" },
          { type: "add", oldLine: null, newLine: 14, content: "  protected.HandleFunc(\"/attendance\", h.GetSummary).Methods(\"GET\")" },
          { type: "context", oldLine: 12, newLine: 15, content: "}" }
        ]
      }
    ]
  }
];

export const simulatedGitStatus = {
  branch: "main",
  remote: "origin/main",
  remoteUrl: "https://github.com/komalreddy3/Portfolio.git",
  staged: [
    { status: "M", path: "experience/appzoy.md", note: "active role" }
  ],
  unstaged: [
    { status: "M", path: "projects/attendance-go.md", note: "repository view" }
  ],
  untracked: []
};
