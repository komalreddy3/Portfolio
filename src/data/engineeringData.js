// Structured Engineering Journal Data & Approach Principles
// Note: Articles array is intentionally kept empty of fake posts until real articles are published.
// Add new articles to `engineeringArticles` following the documented schema below.

export const engineeringPrinciples = [
  {
    id: "boundaries",
    number: "01",
    title: "Keep service boundaries explicit",
    summary:
      "Separate core domain flows from external integrations—such as HL7 hospital interfaces or AI model calls—so failures or protocol quirks stay isolated.",
  },
  {
    id: "async-events",
    number: "02",
    title: "Decouple heavy work with events",
    summary:
      "Use messaging systems like GCP Pub/Sub and NATS Pub-Sub to pass work cleanly between imaging, orchestrator, and notification services without tight coupling.",
  },
  {
    id: "debug-first",
    number: "03",
    title: "Trace the actual data flow when debugging",
    summary:
      "In multi-service pipelines—like DICOM ingestion through Orthanc or Kubernetes event watchers—reproduce and inspect logs and state transitions across boundaries before patching.",
  },
  {
    id: "write-it-down",
    number: "04",
    title: "Document workflows while they are fresh",
    summary:
      "Operational notes, integration steps, and debugging checklists save hours for the next engineer—including my future self.",
  },
];

/**
 * Planned topics queue — clearly marked as not yet published.
 * Move an entry to `engineeringArticles` once the full write-up is ready.
 */
export const plannedTopics = [
  {
    slug: "dicom-orthanc-pubsub-notes",
    title: "Handling DICOM Workflows with Orthanc and Event Messaging",
    summary:
      "Architectural notes on structuring DICOM ingestion, processing stages, and asynchronous messaging across backend services.",
    tags: ["DICOM", "Orthanc", "GCP Pub/Sub", "Backend"],
    status: "Planned",
  },
  {
    slug: "hl7-v2-integrations",
    title: "Practical Notes on HL7 V2 for HMS and LIS Integrations",
    summary:
      "Working through healthcare message formats, interoperability edge cases, and service boundaries.",
    tags: ["HL7 V2", "Healthcare", "Integrations"],
    status: "Planned",
  },
  {
    slug: "go-k8s-event-watchers",
    title: "Building Kubernetes Event Watchers and Auto-Remediation in Go",
    summary:
      "Lessons from monitoring cluster state changes and coordinating orchestrator and notifier services with NATS Pub-Sub.",
    tags: ["Go", "Kubernetes", "NATS Pub-Sub"],
    status: "Planned",
  },
];

/**
 * Published articles list.
 * Schema for adding a new article:
 * {
 *   slug: "my-article-slug",
 *   title: "Article Title",
 *   summary: "One or two sentence summary.",
 *   publishedAt: "YYYY-MM-DD",
 *   readingTime: "6 min read",
 *   tags: ["Backend", "Go"],
 *   sections: [
 *     { type: "heading", text: "Section Heading" },
 *     { type: "paragraph", text: "Paragraph copy..." },
 *     { type: "code", language: "go", caption: "optional caption", code: "..." },
 *     { type: "callout", label: "Note", text: "..." },
 *     { type: "list", items: ["Point 1", "Point 2"] }
 *   ]
 * }
 */
export const engineeringArticles = [];

/**
 * Reader layout template preview — explicitly marked as a formatting & layout preview,
 * NOT a published article, so the reading experience can be verified and reused easily.
 */
export const articleReaderTemplate = {
  slug: "reader-layout-preview",
  isTemplatePreview: true,
  title: "Article Reader Layout & Formatting Reference",
  summary:
    "This page demonstrates the typography, line width, code formatting, and diagram blocks used when I publish technical notes here.",
  publishedAt: "Template Preview",
  readingTime: "Layout Reference",
  tags: ["Architecture", "Markdown Structure", "Code Blocks"],
  sections: [
    {
      type: "callout",
      label: "Status",
      text: "No published essays are live yet. This view is a structural preview of the article reader template so future write-ups only require adding an entry to src/data/engineeringData.js.",
    },
    {
      type: "heading",
      text: "1. Readable Measure and Visual Rhythm",
    },
    {
      type: "paragraph",
      text: "Technical write-ups are set at a constrained line length (~68 characters) with clear heading hierarchy, generous vertical spacing, and subtle contrast so longer explanations stay easy to scan.",
    },
    {
      type: "heading",
      text: "2. Code Snippets & System Notes",
    },
    {
      type: "paragraph",
      text: "Articles support structured blocks for code examples, system diagrams, bullet lists, and callouts for production lessons or postmortem takeaways.",
    },
    {
      type: "code",
      language: "go",
      caption: "Example article code block styling",
      code: `// Example: decoupling event intake from downstream workers
type EventMessage struct {
    Source    string
    StudyUID  string
    Timestamp int64
}

func HandleEvent(msg EventMessage) error {
    // Validate payload at the boundary before publishing
    return nil
}`,
    },
    {
      type: "heading",
      text: "3. Publishing a New Article",
    },
    {
      type: "list",
      items: [
        "Add a new object to engineeringArticles in src/data/engineeringData.js.",
        "Include slug, title, summary, publishedAt, tags, and sections.",
        "The article automatically appears in the Engineering index and resolves at /engineering/<slug>.",
      ],
    },
  ],
};
