// Centralized Portfolio Data Layer for Komal Reddy Koukuntla
// Single source of truth shared across Workspace, Terminal, Git Simulation, and Recruiter Mode.

export const portfolioData = {
  profile: {
    name: "Komal Reddy Koukuntla",
    displayName: "Komal Reddy",
    handle: "komalreddy3",
    role: "Full-Stack Engineer",
    location: "Hyderabad, India",
    currentCompany: "AppZoy",
    currentCompanyUrl: "https://appzoy.com",
    status: "Software Engineer at AppZoy — Event-Driven Healthcare Systems",
    tagline:
      "Full-stack software engineer building event-driven medical imaging pipelines, Go & Kubernetes tooling, and React/Node.js web applications.",
    avatar: "/profile.png",
    email: "workwithkomalreddy@gmail.com",
    discord: "!KomalReddyK",
    discordUrl: "https://discord.com/users/880422564332208168",
    github: "https://github.com/komalreddy3",
    linkedin: "https://www.linkedin.com/in/komalreddyk/",
    resumeAvailable: false,
    bio: [
      "I'm Komal Reddy Koukuntla from Hyderabad, India — a Computer Science & Engineering graduate from NIT Manipur (9.43 CPI, Institute & Chairman's Gold Medalist).",
      "Currently working as a Software Engineer at AppZoy, where I build event-driven healthcare imaging pipelines, HL7 V2 integrations, dedicated AI services, and containerized systems with Docker Swarm.",
      "Outside of engineering, I enjoy reading books, watching K-dramas, and keeping both my codebases and workspace organized."
    ],
    interests: [
      "Distributed Systems & Event-Driven Architecture",
      "Healthcare Informatics (DICOM, Orthanc, HL7 V2)",
      "Cloud & Container Orchestration (Kubernetes, Docker Swarm)",
      "Go Microservices & Full-Stack Web Engineering"
    ],
    coreFocus: [
      {
        title: "Distributed Systems & Event Streams",
        desc: "Event-driven DICOM pipelines with Orthanc, NATS Pub-Sub messaging, and GCP Pub/Sub."
      },
      {
        title: "Cloud & Container Orchestration",
        desc: "Docker Swarm, Kubernetes event watchers, Helm charts, and Linux systems."
      },
      {
        title: "Healthcare Informatics",
        desc: "DICOM imaging protocols, Orthanc servers, OHIF viewers, and HL7 V2 parsers."
      },
      {
        title: "Full-Stack Web & Go Engineering",
        desc: "React.js frontends paired with Node.js APIs and dedicated Go backend services."
      }
    ]
  },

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
      "Graduated with a 9.43 CPI in Computer Science and Engineering, receiving both the Institute Gold Medal and the Chairman's Gold Medal.",
    coursework: [
      "Data Structures",
      "Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems",
      "C++",
      "C"
    ]
  },

  experience: [
    {
      id: "appzoy",
      role: "Software Engineer",
      company: "AppZoy",
      period: "Jul 2024 – Present",
      logo: "/appzoy.png",
      location: "Hyderabad, India",
      isCurrent: true,
      summary:
        "Engineering event-driven medical imaging (DICOM/Orthanc) pipelines with NATS and GCP Pub/Sub, HL7 V2 healthcare messaging, dedicated AI microservices, and containerized components deployed with Docker Swarm.",
      contributions: [
        "Built event-driven DICOM processing workflows with Orthanc, NATS Pub-Sub, and GCP Pub/Sub.",
        "Integrated HL7 V2 parser pipelines for Hospital Management Systems (HMS) and LIS data exchange.",
        "Developed AI integrations in a dedicated service using OpenAI APIs.",
        "Resolved data-persistence issues across storage and service layers.",
        "Containerized core system components using Docker Swarm with secret management.",
        "Authored detailed feature and debugging documentation for engineering workflows."
      ],
      techStack: [
        "React",
        "Node.js",
        "Docker Swarm",
        "Python",
        "DICOM",
        "Orthanc",
        "OHIF",
        "HL7 V2",
        "NATS Pub-Sub",
        "GCP Pub/Sub",
        "OpenAI APIs"
      ]
    },
    {
      id: "devtron-sde",
      role: "Software Development Engineer",
      company: "Devtron Inc.",
      period: "Jun 2024",
      logo: "/devtron.png",
      location: "Gurugram / Remote",
      isCurrent: false,
      summary:
        "Designed auto-remediation mechanisms in Go and engineered event-driven communication using NATS Pub-Sub for Kubernetes orchestration.",
      contributions: [
        "Contributed to an auto-remediation system in Go using a watcher mechanism to monitor Kubernetes events and reduce manual intervention.",
        "Implemented a NATS Pub-Sub communication model between orchestrator and notifier services.",
        "Worked across Kubernetes networking primitives including pods, services, and Helm configurations.",
        "Documented platform architecture and operational workflows."
      ],
      techStack: ["Go", "Kubernetes", "Helm", "NATS Pub-Sub", "Linux"]
    },
    {
      id: "devtron-intern",
      role: "SDE Intern",
      company: "Devtron Inc.",
      period: "Jan 2024 – May 2024",
      logo: "/devtron.png",
      location: "Gurugram / Remote",
      isCurrent: false,
      summary:
        "Enhanced Devtron's open-source Kubernetes management platform CLI and cluster integrations.",
      contributions: [
        "Upgraded Devtron's Cobra CLI in Go with commands for update, deletion, and notification settings.",
        "Built and verified CLI integrations against live Kubernetes clusters on Linux.",
        "Worked with Linux process management, permissions, and Git rebasing workflows."
      ],
      techStack: ["Go", "Cobra CLI", "Kubernetes", "Linux", "Git"]
    }
  ],

  projects: [
    {
      id: "attendance-go",
      repoName: "Attendance-go",
      title: "School Attendance Management",
      category: "Backend & Orchestration",
      status: "Repository Available",
      description:
        "Attendance management microservice backend built in Go with PostgreSQL persistence, JWT-authenticated role management, and Kubernetes deployment manifests.",
      implementationDetails:
        "Configured dependency injection using Wire, structured REST routes with Gorilla Mux, integrated Go-PG for PostgreSQL, and packaged containerized Kubernetes deployment manifests.",
      features: [
        "REST API built in Go with Gorilla Mux routing",
        "JWT authentication and CORS middleware",
        "PostgreSQL persistence via Go-PG",
        "Dependency injection wired with Google Wire",
        "Docker and Kubernetes deployment configuration"
      ],
      techStack: ["Go", "Docker", "Kubernetes", "PostgreSQL", "JWT", "Wire", "Mux Router", "Go-PG"],
      modules: ["Go REST API (Mux + Wire)", "JWT Auth & CORS", "Go-PG PostgreSQL Layer", "Docker & Kubernetes Configs"],
      screenshot: "",
      liveUrl: "",
      repoUrl: "https://github.com/komalreddy3/Attendance-go"
    },
    {
      id: "mrs",
      repoName: "MRS1_PD",
      title: "Movie Recommendation System",
      category: "Machine Learning & UI",
      status: "Live",
      description:
        "Movie recommendation engine combining popularity-based, content-based (TF-IDF), and collaborative filtering (KNN) approaches.",
      implementationDetails:
        "Processed sparse movie metadata matrices using TF-IDF vectorization and KNN classification, served through an interactive Streamlit web application.",
      features: [
        "Popularity-based, content-based, and collaborative filtering recommendations",
        "TF-IDF vectorization and KNN similarity matching",
        "Interactive web interface deployed on Streamlit Cloud"
      ],
      techStack: ["Python", "Machine Learning", "KNN", "TF-IDF", "Streamlit", "Pandas"],
      modules: ["Recommendation Models (KNN + TF-IDF)", "Dataset Processing (Pandas)", "Streamlit Web UI"],
      screenshot: "/mrimage.png",
      liveUrl: "https://komalreddy3-mrs1-pd-about-dcybs2.streamlit.app/",
      repoUrl: "https://github.com/komalreddy3/MRS1_PD"
    },
    {
      id: "keeper-app",
      repoName: "KeeperApp",
      title: "Keeper App",
      category: "Frontend",
      status: "Live",
      description:
        "Note-keeping web application allowing users to create, view, and remove note cards with immediate client-side state updates.",
      implementationDetails:
        "Built with modular React components and hooks for predictable unidirectional state updates.",
      features: [
        "Create and delete note cards dynamically",
        "Modular React component hierarchy with hooks",
        "Deployed statically on GitHub Pages"
      ],
      techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks"],
      modules: ["React Components", "Hooks State Management", "CSS Styling"],
      screenshot: "/noteimage.png",
      liveUrl: "https://komalreddy3.github.io/KeeperApp/",
      repoUrl: "https://github.com/komalreddy3/KeeperApp"
    },
    {
      id: "simon-game",
      repoName: "SimonGame",
      title: "Simon Game",
      category: "Frontend",
      status: "Live",
      description:
        "Electronic memory sequence game with synchronized light and audio cues where players repeat progressively longer patterns.",
      implementationDetails:
        "Synchronized state machine intervals with procedural audio playback and responsive button event handling.",
      features: [
        "Randomized sequence generation with progressive difficulty",
        "Synchronized visual and audio cues",
        "Responsive keyboard and click interactions"
      ],
      techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks", "Audio Synthesis"],
      modules: ["Sequence State Machine", "Audio Feedback", "Interactive Pad UI"],
      screenshot: "/simonimage.png",
      liveUrl: "https://komalreddy3.github.io/SimonGame/",
      repoUrl: "https://github.com/komalreddy3/SimonGame"
    },
    {
      id: "drum-kit",
      repoName: "DrumKit",
      title: "Drum Kit",
      category: "Frontend",
      status: "Live",
      description:
        "Interactive drum synthesizer triggering acoustic drum samples via keyboard shortcuts (W, A, S, D, J, K, L) or pointer clicks.",
      implementationDetails:
        "Handled concurrent audio playback and immediate keyboard event listeners with visual press feedback.",
      features: [
        "Keyboard (W, A, S, D, J, K, L) and click/tap triggers",
        "Real-time audio sample playback",
        "Responsive button press animations"
      ],
      techStack: ["JavaScript", "HTML5", "CSS3", "DOM Events", "Audio"],
      modules: ["Keyboard & Click Listeners", "Audio Trigger Engine", "Drum Pad Layout"],
      screenshot: "/drumimage.png",
      liveUrl: "https://komalreddy3.github.io/DrumKit/",
      repoUrl: "https://github.com/komalreddy3/DrumKit"
    },
    {
      id: "dice-game",
      repoName: "dice",
      title: "Dice Game",
      category: "Frontend",
      status: "Live",
      description:
        "Two-player randomized dice game that renders dice faces and determines the round winner.",
      implementationDetails:
        "Implemented clean DOM manipulation and randomized dice face rendering.",
      features: [
        "Two-player randomized dice rolls",
        "Dynamic dice face image updates",
        "Instant winner announcement"
      ],
      techStack: ["JavaScript", "HTML5", "CSS3", "DOM Manipulation"],
      modules: ["Random Roll Logic", "DOM Face Renderer"],
      screenshot: "/dcimage.png",
      liveUrl: "https://komalreddy3.github.io/dice/",
      repoUrl: "https://github.com/komalreddy3/dice"
    },
    {
      id: "counter-app",
      repoName: "CounterApp",
      title: "Counter App",
      category: "Frontend",
      status: "Live",
      description:
        "Minimalist counter application supporting increment, decrement, and reset operations with React hooks.",
      implementationDetails:
        "Implemented atomic React state transitions with a clean, focused interface.",
      features: [
        "Increment, decrement, and reset controls",
        "React Hooks state management"
      ],
      techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks"],
      modules: ["Counter State Hook", "Control Interface"],
      screenshot: "/counterimage.png",
      liveUrl: "https://komalreddy3.github.io/CounterApp/",
      repoUrl: "https://github.com/komalreddy3/CounterApp"
    }
  ],

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      skills: [
        { name: "Go", context: "CLI tools, microservices, and Kubernetes event watchers at Devtron & personal projects" },
        { name: "JavaScript (ES6+)", context: "Daily full-stack development across React frontends and Node.js APIs" },
        { name: "Python", context: "DICOM integration scripting, ML recommender models, and automation" },
        { name: "C++", context: "Algorithms, data structures, and academic coursework at NIT Manipur" },
        { name: "C", context: "Systems programming, memory management, and operating systems labs" }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", context: "Component architecture, custom hooks, SPA routing, and state management" },
        { name: "HTML5", context: "Semantic markup, accessibility, and modern DOM APIs" },
        { name: "CSS3", context: "Flexbox, CSS Grid, responsive layouts, and design systems" }
      ]
    },
    {
      id: "backend",
      title: "Backend & Messaging",
      skills: [
        { name: "Node.js", context: "REST APIs, asynchronous event processing, and backend services" },
        { name: "NATS Pub-Sub", context: "Event-driven communication between orchestrators, notifiers, and imaging pipelines" },
        { name: "GCP Pub/Sub", context: "Cloud event streaming for healthcare imaging workflows" }
      ]
    },
    {
      id: "databases",
      title: "Databases & Storage",
      skills: [
        { name: "PostgreSQL", context: "Relational modeling, indexing, foreign keys, and Go-PG integration" },
        { name: "MySQL", context: "Relational schema design and transactional queries" },
        { name: "MongoDB", context: "Document persistence and flexible schema collections" }
      ]
    },
    {
      id: "devops-cloud",
      title: "DevOps, Cloud & Tools",
      skills: [
        { name: "Kubernetes", context: "Pods, services, event watching, and controller patterns at Devtron" },
        { name: "Docker & Docker Swarm", context: "Containerization, secret management, and multi-service orchestration" },
        { name: "Helm", context: "Kubernetes package and release configuration" },
        { name: "Linux", context: "Process control, permissions, shell scripting, and system diagnostics" },
        { name: "Git & GitHub", context: "Branching workflows, rebasing, code reviews, and GitHub Pages" }
      ]
    },
    {
      id: "healthcare",
      title: "Healthcare Informatics",
      skills: [
        { name: "DICOM", context: "Radiology imaging protocol standard, metadata tags, and image routing" },
        { name: "Orthanc", context: "Open-source DICOM server configuration and event-driven processing" },
        { name: "OHIF Viewer", context: "Web-based zero-footprint medical imaging viewer integration" },
        { name: "HL7 V2", context: "Healthcare messaging parser bridging Hospital Management Systems (HMS) and LIS" }
      ]
    }
  ]
};
