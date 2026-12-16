// Centralized Portfolio Data Layer for Komal Reddy
// Single source of truth shared across Workspace, Terminal, Git Simulation, and Recruiter Mode.

export const portfolioData = {
  profile: {
    name: "Komal Reddy",
    fullName: "Komal Reddy Koukuntla",
    handle: "komalreddy3",
    role: "Software Engineer",
    location: "Hyderabad, India",
    currentCompany: "AppZoy",
    currentCompanyUrl: "https://appzoy.com",
    status: "Software Engineer at AppZoy",
    focusSummary: "Backend Engineering | System Design | Cloud & Container Orchestration",
    tagline:
      "I am a Software Engineer currently working on medical imaging systems, contributing to backend development and the engineering of healthcare software.",
    avatar: "/profile.png",
    email: "workwithkomalreddy@gmail.com",
    discord: "!KomalReddyK",
    discordUrl: "https://discord.com/users/880422564332208168",
    github: "https://github.com/komalreddy3",
    linkedin: "https://www.linkedin.com/in/komalreddyk/",
    resumeAvailable: false,
    bio: [
      "I am Komal Reddy from Hyderabad, India. I graduated with a B.Tech in Computer Science and Engineering from NIT Manipur with a 9.43 CPI, receiving both the Institute Gold Medal and the Chairman's Gold Medal.",
      "I currently work as a Software Engineer at AppZoy, where I work on medical imaging systems and contribute to DICOM processing, healthcare integrations, backend services, and containerized infrastructure.",
      "Outside of work, I enjoy reading books, watching K-dramas, and keeping my codebases and workspace clean and organized."
    ],
    interests: [
      "Backend Engineering",
      "System Design",
      "Distributed Systems",
      "Cloud Computing",
      "Container Orchestration",
      "Backend Infrastructure"
    ],
    coreFocus: [
      {
        title: "Backend Engineering",
        desc: "I build and maintain backend services in Go and Node.js, focusing on reliable data flow and clean APIs."
      },
      {
        title: "System Design & Distributed Messaging",
        desc: "I work with event-driven messaging using GCP Pub/Sub and NATS Pub-Sub across decoupled services."
      },
      {
        title: "Cloud & Container Orchestration",
        desc: "I work with Docker Swarm, Kubernetes, Helm charts, and Linux systems to run services reliably."
      },
      {
        title: "Healthcare Integrations & Imaging",
        desc: "I contribute to medical imaging workflows with DICOM, Orthanc, OHIF, and HL7 V2 messaging."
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
      "I graduated in Computer Science and Engineering from NIT Manipur with a 9.43 CPI, receiving both the Institute Gold Medal and the Chairman's Gold Medal.",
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

  // Reverse chronological order: newest role first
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
        "I work on medical imaging systems, contributing to DICOM processing, healthcare integrations, backend services, and containerized infrastructure.",
      contributionGroups: [
        {
          area: "DICOM Processing and Orthanc",
          items: [
            "I contributed to DICOM processing workflows involving Orthanc.",
            "I worked on improving and debugging medical imaging data-processing workflows."
          ]
        },
        {
          area: "GCP Pub/Sub",
          items: [
            "I contributed to messaging and event communication using Google Cloud Pub/Sub."
          ]
        },
        {
          area: "HL7 Healthcare Integrations",
          items: [
            "I worked on HL7 V2 support for HMS and LIS integrations.",
            "I contributed to healthcare messaging and interoperability."
          ]
        },
        {
          area: "AI Integrations",
          items: [
            "I contributed to integrating AI capabilities through dedicated service integrations and OpenAI APIs."
          ]
        },
        {
          area: "Docker Swarm",
          items: [
            "I contributed to containerizing and deploying system components using Docker Swarm."
          ]
        },
        {
          area: "Debugging and Documentation",
          items: [
            "I worked extensively on debugging complex issues across services and integrations.",
            "I wrote and maintained technical documentation covering features, implementation details, and debugging workflows."
          ]
        }
      ],
      contributions: [
        "Contributed to DICOM processing workflows involving Orthanc and debugged medical imaging data pipelines.",
        "Contributed to messaging and event communication using Google Cloud Pub/Sub.",
        "Worked on HL7 V2 support for HMS and LIS integrations and healthcare interoperability.",
        "Contributed to integrating AI capabilities through dedicated service integrations and OpenAI APIs.",
        "Contributed to containerizing and deploying system components using Docker Swarm.",
        "Worked on debugging issues across services and wrote technical documentation for features and workflows."
      ],
      techStack: [
        "Node.js",
        "Python",
        "React",
        "Docker Swarm",
        "DICOM",
        "Orthanc",
        "OHIF",
        "HL7 V2",
        "GCP Pub/Sub",
        "NATS Pub-Sub",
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
        "I worked on auto-remediation mechanisms in Go and event-driven communication using NATS Pub-Sub for Kubernetes orchestration.",
      contributions: [
        "I contributed to an auto-remediation system in Go, using a watcher mechanism to monitor Kubernetes events and reduce manual work.",
        "I worked on a NATS Pub-Sub model so the orchestrator and notifier services could communicate reliably.",
        "I worked with Kubernetes networking concepts including pods, services, and Helm configurations.",
        "I wrote clear documentation for features and operational workflows."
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
        "I worked on Devtron's open-source Kubernetes management platform CLI and cluster integrations.",
      contributions: [
        "I added new commands to Devtron's Cobra CLI in Go for update, deletion, and notification settings.",
        "I worked on CLI integrations against Kubernetes clusters on Linux.",
        "I learned Linux permissions and processes, as well as Git workflows like rebasing."
      ],
      techStack: ["Go", "Cobra CLI", "Kubernetes", "Linux", "Git"]
    }
  ],

  // Engineering contributions attributed to company roles (non-confidential architectural overview)
  engineeringWork: [
    {
      id: "medical-imaging-pipeline",
      title: "Medical Imaging & DICOM Processing Pipeline",
      attribution: "AppZoy · Engineering Contribution",
      domain: "Healthcare Systems & Backend",
      diagramType: "dicom",
      shortDescription:
        "Backend workflows for ingesting, processing, and routing DICOM medical imaging studies across services.",
      problem:
        "Medical imaging workflows involve large DICOM studies and multi-step processing that need reliable coordination between the DICOM server, backend processors, web viewer, and deployed containers.",
      contribution:
        "Contributed to DICOM processing workflows with Orthanc, worked on GCP Pub/Sub event messaging, helped containerize and deploy components with Docker Swarm, and debugged cross-service pipeline issues.",
      approach:
        "Decoupled workflow steps using Google Cloud Pub/Sub events around Orthanc DICOM storage and OHIF viewer integration, keeping components containerized via Docker Swarm.",
      decisions: [
        "Use asynchronous Pub/Sub messaging between stages so processing steps remain decoupled and easier to trace.",
        "Maintain detailed debugging and workflow documentation alongside service changes for faster incident diagnosis."
      ],
      techStack: ["Orthanc", "DICOM", "OHIF", "Node.js", "Python", "GCP Pub/Sub", "Docker Swarm"]
    },
    {
      id: "hms-lis-ai-integrations",
      title: "HL7 V2 Healthcare Interoperability & AI Integrations",
      attribution: "AppZoy · Engineering Contribution",
      domain: "Integrations & AI Services",
      diagramType: "hl7",
      shortDescription:
        "Interoperability support for Hospital and Laboratory Information Systems alongside dedicated AI service integrations.",
      problem:
        "Healthcare software needs to exchange structured clinical and lab messages with external HMS and LIS systems while keeping optional AI capabilities cleanly separated from core clinical paths.",
      contribution:
        "Worked on HL7 V2 support for HMS and LIS integrations, contributed to dedicated AI service integrations using OpenAI APIs, and debugged integration issues across services.",
      approach:
        "Handled HL7 V2 message flows for interoperability and isolated AI capabilities behind dedicated service integrations rather than embedding them directly into core messaging handlers.",
      decisions: [
        "Isolate AI calls inside dedicated service integrations so core healthcare messaging remains predictable and testable."
      ],
      techStack: ["HL7 V2", "Node.js", "Python", "React", "OpenAI APIs"]
    },
    {
      id: "k8s-remediation-cli",
      title: "Kubernetes Auto-Remediation & Developer CLI",
      attribution: "Devtron Inc. · Engineering Contribution",
      domain: "Distributed Systems & Tooling",
      diagramType: "k8s",
      shortDescription:
        "Event-driven Kubernetes remediation watcher and Cobra CLI tooling built in Go.",
      problem:
        "Cluster events that require manual intervention slow down operations, and engineers need direct CLI commands to update, delete, and configure notifications cleanly.",
      contribution:
        "Contributed to an auto-remediation watcher in Go monitoring Kubernetes events, worked on NATS Pub-Sub messaging between orchestrator and notifier services, and added Cobra CLI commands.",
      approach:
        "Watched Kubernetes cluster events in Go and published state changes over NATS Pub-Sub so orchestrator and notifier components remained cleanly decoupled.",
      decisions: [
        "Separate event observation (watcher/orchestrator) from delivery (notifier) over NATS Pub-Sub."
      ],
      techStack: ["Go", "Kubernetes", "NATS Pub-Sub", "Cobra CLI", "Helm", "Linux"]
    }
  ],

  projects: [
    {
      id: "attendance-go",
      repoName: "Attendance-go",
      title: "School Attendance Management",
      category: "Backend & Orchestration",
      status: "Repository Available",
      diagramType: "attendance",
      description:
        "I built this attendance management backend service in Go with PostgreSQL storage, JWT role authentication, and Kubernetes deployment configs.",
      problem:
        "Track student and staff attendance through a structured REST API with role-based access, relational data integrity, and reproducible container deployments.",
      contribution:
        "Designed and implemented the Go service, database layer, authentication middleware, and container orchestration manifests.",
      implementationDetails:
        "I used Wire for dependency injection, Gorilla Mux for REST routing, Go-PG for PostgreSQL queries, and wrote Docker and Kubernetes deployment manifests.",
      engineeringDecisions: [
        "Used compile-time dependency injection with Google Wire to keep handler, service, and repository wiring explicit.",
        "Added both Docker and Kubernetes manifests so the service runs identically locally and in a cluster."
      ],
      features: [
        "REST API in Go with Gorilla Mux routing",
        "JWT authentication and CORS support",
        "PostgreSQL persistence using Go-PG",
        "Dependency injection configured with Wire",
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
        "I built a movie recommendation app that combines popularity-based, content-based (TF-IDF), and collaborative filtering (KNN) methods.",
      problem:
        "Provide relevant film recommendations across different signals—overall popularity, metadata similarity, and user-item patterns.",
      contribution:
        "Built the data preprocessing pipeline, implemented TF-IDF and KNN similarity models in Python, and deployed the interactive Streamlit web app.",
      implementationDetails:
        "I worked with sparse movie metadata matrices using TF-IDF vectorization and KNN classification, and deployed the interface on Streamlit Cloud.",
      engineeringDecisions: [
        "Combined content-based TF-IDF vectors with KNN similarity to handle both metadata matching and neighborhood scoring cleanly."
      ],
      features: [
        "Popularity-based, content-based, and collaborative filtering recommendations",
        "TF-IDF vectorization and KNN similarity matching",
        "Interactive web interface hosted on Streamlit Cloud"
      ],
      techStack: ["Python", "Machine Learning", "KNN", "TF-IDF", "Streamlit", "Pandas"],
      modules: ["Recommendation Models (KNN + TF-IDF)", "Dataset Processing (Pandas)", "Streamlit Web UI"],
      screenshot: "/mrimage.png",
      liveUrl: "https://komalreddy3-mrs1-pd-about-dcybs2.streamlit.app/",
      repoUrl: "https://github.com/komalreddy3/MRS1_PD"
    },
    {
      id: "simon-game",
      repoName: "SimonGame",
      title: "Simon Game",
      category: "Frontend",
      status: "Live",
      description:
        "I built a memory sequence game in React where players repeat random patterns of lights and sounds as levels get harder.",
      problem:
        "Keep animated sequence playback, browser audio cues, and rapid user clicks synchronized without race conditions or input lag.",
      contribution:
        "Implemented the React state machine, audio feedback hooks, and responsive game board.",
      implementationDetails:
        "I synchronized state timers with audio playback and handled fast button clicks without input lag.",
      engineeringDecisions: [
        "Managed sequence progression and timeout cleanup explicitly inside React hooks to avoid overlapping playback states."
      ],
      features: [
        "Random sequence generation with increasing difficulty",
        "Synchronized visual highlights and sound cues",
        "Responsive button interactions"
      ],
      techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks", "Audio Synthesis"],
      modules: ["Sequence State Machine", "Audio Feedback", "Interactive Pad UI"],
      screenshot: "/simonimage.png",
      liveUrl: "https://komalreddy3.github.io/SimonGame/",
      repoUrl: "https://github.com/komalreddy3/SimonGame"
    }
  ],

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      skills: [
        { name: "Go", context: "CLI tools, backend services, and Kubernetes watchers at Devtron and in personal projects" },
        { name: "JavaScript (ES6+)", context: "Backend APIs in Node.js and web interfaces in React" },
        { name: "Python", context: "Integration scripts, ML recommender models, and backend tasks" },
        { name: "C++", context: "Algorithms, data structures, and coursework at NIT Manipur" },
        { name: "C", context: "Systems programming basics, memory management, and OS labs" }
      ]
    },
    {
      id: "backend",
      title: "Backend & Messaging",
      skills: [
        { name: "Node.js", context: "REST APIs, asynchronous event processing, and backend services" },
        { name: "GCP Pub/Sub", context: "Event communication in medical imaging workflows" },
        { name: "NATS Pub-Sub", context: "Service-to-service messaging in Kubernetes and imaging pipelines" }
      ]
    },
    {
      id: "devops-cloud",
      title: "Cloud, Containers & Tools",
      skills: [
        { name: "Docker & Docker Swarm", context: "Containerizing and deploying system components with secrets" },
        { name: "Kubernetes", context: "Pods, services, event watching, and controller patterns at Devtron" },
        { name: "Helm", context: "Packaging and configuring Kubernetes releases" },
        { name: "Linux", context: "Permissions, process management, shell scripts, and debugging" },
        { name: "Git & GitHub", context: "Branching, rebasing, code reviews, and GitHub Pages" }
      ]
    },
    {
      id: "databases",
      title: "Databases & Storage",
      skills: [
        { name: "PostgreSQL", context: "Relational tables, indexing, foreign keys, and Go-PG integration" },
        { name: "MySQL", context: "Relational schema design and transactional queries" },
        { name: "MongoDB", context: "Document storage and flexible schemas" }
      ]
    },
    {
      id: "healthcare",
      title: "Healthcare Informatics",
      skills: [
        { name: "DICOM", context: "Medical imaging standard, metadata handling, and processing workflows" },
        { name: "Orthanc", context: "Open-source DICOM server workflows and debugging" },
        { name: "OHIF Viewer", context: "Web-based medical imaging viewer integration" },
        { name: "HL7 V2", context: "Healthcare messaging support for HMS and LIS integrations" }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", context: "Component architecture, custom hooks, and state management" },
        { name: "HTML5 & CSS3", context: "Semantic markup, accessibility, Flexbox, and CSS Grid" }
      ]
    }
  ]
};
