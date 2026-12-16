
export const portfolioData = {
  profile: {
    name: "Komal Reddy K",
    handle: "komalreddy3",
    role: "Software Engineer",
    location: "Hyderabad, India",
    timezone: "Asia/Kolkata",
    status: "Software Engineer at AppZoy",
    focusSummary: "Backend engineering · System design · Technical writing",
    tagline: "Software Engineer at AppZoy, mostly on the backend. I like writing docs and keeping them up to date.",
    avatar: "/komal-bw.webp",
    email: "workwithkomalreddy@gmail.com",
    discord: "!KomalReddyK",
    discordUrl: "https://discord.com/users/880422564332208168",
    github: "https://github.com/komalreddy3",
    linkedin: "https://www.linkedin.com/in/komalreddyk/",
    bio: [
      "I'm Komal, a Software Engineer at AppZoy.",
      "I like reading how other companies' systems break. Incident RCAs and engineering blogs are my favourite kind of reading.",
      "In August 2026 I gave my first guest lecture, at RNSIT in Bengaluru.",
      "Lately it's system design, and far too much time on X.",
      "Off the clock it's badminton, which I love, and movies. I'm also very particular about keeping things organised and clean.",
    ],
    // homepage About; the workspace uses the full bio
    intro: [
      "I'm Komal, a Software Engineer at AppZoy.",
      "I like reading how other companies' systems break. Incident RCAs and engineering blogs are my favourite kind of reading.",
      "In August 2026 I gave my first guest lecture, at RNSIT in Bengaluru.",
    ],
    // [label, text]
    notes: [
      ["lately reading", "System design. And far too much X."],
      ["off the clock", "Badminton, which I love, and movies."],
      ["also", "Very particular about keeping things organised and clean."],
    ],
    interests: ["Backend engineering", "System design", "Distributed systems", "Incident write-ups and engineering blogs"],
    coreFocus: [
      { title: "Backend services", desc: "Services and APIs in Node.js and Go." },
      { title: "Healthcare messaging", desc: "HL7 and ASTM, so different healthcare systems can talk to each other." },
      { title: "Messaging", desc: "Event messaging between services with GCP Pub/Sub, and NATS at Devtron." },
      { title: "Containers", desc: "Docker Swarm, Kubernetes, Helm and Linux." },
      { title: "Documentation", desc: "Writing technical docs, and keeping them up to date." },
    ],
  },

  talks: [
    {
      id: "rnsit-2026",
      date: "Aug 2026",
      title: "Engineering Intelligence for Healthcare",
      where: "RNSIT, Bengaluru",
      summary: "A guest session for faculty at RNSIT's week-long programme on AI in healthcare, with IEEE Bangalore Section.",
      topics: "I covered how LLMs work, choosing a model, writing prompts, and keeping a person in the loop.",
      photos: [
        { src: "/talk-poster.webp", thumb: "/talk-poster-thumb.webp", w: 2400, h: 1698, alt: "Event poster for RNSIT's One-Week Faculty Development Programme on Artificial Intelligence in Healthcare, 24 to 29 August 2026, listing the resource persons, including me" },
        { src: "/talk-memento.webp", thumb: "/talk-memento-thumb.webp", w: 800, h: 600, alt: "The RNSIT memento I was given after the session, next to an envelope addressed to Ms. Komal" },
      ],
    },
  ],

  education: {
    id: "nit-manipur",
    institution: "National Institute of Technology Manipur",
    shortName: "NIT Manipur",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2020 – 2024",
    location: "Manipur, India",
    cpi: "9.43",
    honors: ["Institute Gold Medal", "Chairman's Gold Medal"],
    summary:
      "I graduated in Computer Science and Engineering from NIT Manipur with a 9.43 CPI, and received the Institute Gold Medal and the Chairman's Gold Medal.",
    coursework: [
      "Data Structures",
      "Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems",
      "C++",
      "C",
    ],
  },

  experience: [
    {
      id: "appzoy",
      role: "Software Engineer",
      company: "AppZoy",
      period: "Jul 2024 – Present",
      start: "2024-07",
      yearLabel: "2024 — now",
      location: "Remote · Bengaluru-based team, I work from Hyderabad",
      meta: ["Full-time, remote", "Bengaluru-based team", "I work from Hyderabad"],
      isCurrent: true,
      summary: "Backend work, mostly on how healthcare systems talk to each other.",
      contributions: [
        "Working with Orthanc and OHIF.",
        "Worked with HL7 and ASTM to improve communication between healthcare systems.",
      ],
      techStack: ["Node.js", "HL7", "ASTM", "DICOM", "Orthanc", "OHIF", "Frappe", "GCP Pub/Sub", "Docker Swarm", "React"],
    },
    {
      id: "devtron-sde",
      role: "Software Development Engineer",
      company: "Devtron Inc.",
      shortCompany: "Devtron",
      period: "Jun 2024",
      yearLabel: "Jun 2024",
      durationLabel: "1 month · On-site",
      location: "Gurugram, on-site",
      meta: ["Devtron Inc.", "Gurugram, on-site"],
      isCurrent: false,
      summary:
        "I worked on auto-remediation in Go and on NATS Pub-Sub messaging between services on Kubernetes.",
      contributions: [
        "Worked on an auto-remediation system in Go that watches Kubernetes events, to cut down manual work.",
        "Worked on NATS Pub-Sub messaging so the orchestrator and notifier services stay separate.",
        "Worked with pods, services and Helm configuration, and wrote docs for features and operations.",
      ],
      techStack: ["Go", "Kubernetes", "Helm", "NATS", "Linux"],
    },
    {
      id: "devtron-intern",
      role: "SDE Intern",
      company: "Devtron Inc.",
      shortCompany: "Devtron",
      period: "Jan 2024 – May 2024",
      yearLabel: "Jan – May 2024",
      durationLabel: "5 months · On-site",
      location: "Gurugram, on-site",
      meta: ["Devtron Inc.", "Gurugram, on-site"],
      isCurrent: false,
      summary: "I worked on the CLI for Devtron's open-source Kubernetes platform.",
      contributions: [
        "Added update, delete and notification-settings commands to Devtron's open-source Cobra CLI in Go.",
        "Tested the CLI against Kubernetes clusters on Linux.",
        "Learned a lot about Linux permissions, processes and git rebase.",
      ],
      techStack: ["Go", "Cobra", "Kubernetes", "Linux", "Git"],
    },
  ],

  projects: [
    {
      id: "devtron-oss",
      repoName: "devtron",
      title: "Devtron CLI and auto-remediation",
      kind: "Go · Kubernetes · Devtron",
      category: "Open source",
      status: "Open source",
      wide: true,
      cover: { type: "logo", src: "/devtron.png", alt: "Devtron logo", note: "open source, 2024" },
      description:
        "At Devtron I added commands to their open-source Cobra CLI, and worked on a Go watcher that reacts to Kubernetes events and talks to a notifier over NATS.",
      implementationDetails:
        "Cobra commands for update, delete and notification settings, and a Go watcher on Kubernetes events that publishes to a notifier over NATS.",
      features: [
        "New Cobra CLI commands",
        "Kubernetes event watcher in Go",
        "NATS messaging between orchestrator and notifier",
      ],
      techStack: ["Go", "Cobra", "Kubernetes", "NATS", "Helm"],
      links: [
        { label: "Devtron on GitHub", href: "https://github.com/devtron-labs/devtron" },
        { label: "My GitHub", href: "https://github.com/komalreddy3" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/devtron-labs/devtron",
      screenshot: "",
    },
    {
      id: "mrs",
      repoName: "MRS1_PD",
      title: "Movie recommendations",
      kind: "Python · Machine learning",
      category: "Machine learning",
      status: "Live",
      wide: true,
      cover: { type: "shot", src: "/movies.webp", alt: "Screenshot of the movie recommendation app: a film picker over a wall of movie posters" },
      description:
        "Three ways to suggest a film: what's popular, what's similar (TF-IDF), and what people like you watched (KNN). Built in Python and served with Streamlit.",
      implementationDetails:
        "TF-IDF vectors over movie metadata for content similarity, KNN for collaborative filtering, and a Streamlit interface on Streamlit Cloud.",
      features: [
        "Popularity-based, content-based and collaborative filtering recommendations",
        "TF-IDF vectorisation and KNN similarity",
        "Web interface hosted on Streamlit Cloud",
      ],
      techStack: ["Python", "Pandas", "TF-IDF", "KNN", "Streamlit"],
      links: [
        { label: "Try it", href: "https://komalreddy3-mrs1-pd-about-dcybs2.streamlit.app/" },
        { label: "Code", href: "https://github.com/komalreddy3/MRS1_PD" },
      ],
      liveUrl: "https://komalreddy3-mrs1-pd-about-dcybs2.streamlit.app/",
      repoUrl: "https://github.com/komalreddy3/MRS1_PD",
      screenshot: "/movies.webp",
    },
    {
      id: "attendance-go",
      repoName: "Attendance-go",
      title: "Attendance API",
      kind: "Go · Backend",
      category: "Backend",
      status: "Code on GitHub",
      cover: { type: "type", title: "Attendance-go", sub: "Go · PostgreSQL · JWT · Wire · Kubernetes" },
      description:
        "A REST API for student and staff attendance, with role-based JWT auth, PostgreSQL, and Docker and Kubernetes manifests.",
      implementationDetails:
        "Wire for dependency injection, Gorilla Mux for routing, Go-PG for PostgreSQL, and Docker and Kubernetes manifests so it runs the same locally and in a cluster.",
      features: [
        "REST API in Go with Gorilla Mux routing",
        "JWT authentication and CORS",
        "PostgreSQL with Go-PG",
        "Dependency injection with Wire",
        "Docker and Kubernetes configuration",
      ],
      techStack: ["Go", "PostgreSQL", "JWT", "Wire", "Docker", "Kubernetes"],
      links: [{ label: "Code", href: "https://github.com/komalreddy3/Attendance-go" }],
      liveUrl: "",
      repoUrl: "https://github.com/komalreddy3/Attendance-go",
      screenshot: "",
    },
    {
      id: "simon-game",
      repoName: "SimonGame",
      title: "Simon",
      kind: "React · Game",
      category: "Frontend",
      status: "Live",
      cover: { type: "shot", src: "/simon.webp", alt: "Screenshot of the Simon memory game: four coloured pads and \"Press A Key to Start\"" },
      description:
        "The memory game, in React. The fun part was keeping timers, sounds and fast clicks in sync without playbacks overlapping.",
      implementationDetails:
        "Sequence state and timeouts are managed in React hooks and cleaned up explicitly, so playbacks never overlap.",
      features: [
        "Random sequences that get longer each level",
        "Lights and sounds in sync",
        "Responsive buttons",
      ],
      techStack: ["React", "JavaScript", "CSS"],
      links: [
        { label: "Play", href: "https://komalreddy3.github.io/SimonGame/" },
        { label: "Code", href: "https://github.com/komalreddy3/SimonGame" },
      ],
      liveUrl: "https://komalreddy3.github.io/SimonGame/",
      repoUrl: "https://github.com/komalreddy3/SimonGame",
      screenshot: "/simon.webp",
    },
  ],

  tools: ["Go", "Node.js", "Python", "DICOM", "Orthanc", "HL7 V2", "GCP Pub/Sub", "NATS", "Docker Swarm", "Kubernetes", "Helm", "PostgreSQL", "React"],

  skillCategories: [
    {
      id: "languages",
      title: "Languages",
      skills: [
        { name: "Go", context: "CLI tools, services and Kubernetes watchers at Devtron, and personal projects" },
        { name: "JavaScript", context: "Node.js services and React interfaces" },
        { name: "Python", context: "My movie recommendation project" },
        { name: "C++", context: "Algorithms and data structures at NIT Manipur" },
        { name: "C", context: "Systems programming and OS labs" },
      ],
    },
    {
      id: "backend",
      title: "Backend and messaging",
      skills: [
        { name: "Node.js", context: "Backend services and APIs" },
        { name: "GCP Pub/Sub", context: "Event messaging between services" },
        { name: "NATS", context: "Messaging between services at Devtron" },
      ],
    },
    {
      id: "standards",
      title: "Standards and tools",
      skills: [
        { name: "HL7", context: "Parsing, validating and sending messages between systems" },
        { name: "ASTM", context: "Parsing messages from devices" },
        { name: "DICOM", context: "Day-to-day at AppZoy" },
        { name: "Orthanc", context: "Day-to-day at AppZoy" },
        { name: "OHIF", context: "Viewer upgrades and fixes" },
        { name: "Frappe", context: "App modules and reports" },
      ],
    },
    {
      id: "devops",
      title: "Containers and tools",
      skills: [
        { name: "Docker and Docker Swarm", context: "Containerising and deploying services" },
        { name: "Kubernetes", context: "Pods, services and event watchers at Devtron" },
        { name: "Helm", context: "Packaging and configuring releases" },
        { name: "Linux", context: "Permissions, processes and shell" },
        { name: "Git and GitHub", context: "Branching, git rebase and reviews" },
      ],
    },
    {
      id: "databases",
      title: "Databases",
      skills: [
        { name: "PostgreSQL", context: "Schemas, indexes and Go-PG" },
        { name: "MySQL", context: "Relational schemas and queries" },
        { name: "MongoDB", context: "Document storage" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      skills: [
        { name: "React", context: "Components, hooks and state" },
        { name: "HTML and CSS", context: "Semantic markup, accessibility, Flexbox and Grid" },
      ],
    },
  ],
};
