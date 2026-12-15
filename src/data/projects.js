// ============================================================================
// projects.js — your projects.
//
// The entries below are clearly marked PLACEHOLDERS (isPlaceholder: true).
// They show how the cards look. Replace them with real projects, or delete
// them. Placeholder cards display a "Placeholder" badge until you remove
// `isPlaceholder`.
//
// Project format:
//   id            REQUIRED unique string (used in the URL hash, e.g. #project-my-app)
//   name          REQUIRED
//   description   REQUIRED (short summary for the card)
//   details       OPTIONAL longer text shown in the details modal
//   category      OPTIONAL used for the filter chips, e.g. "Web", "AI", "Tools"
//   technologies  OPTIONAL array of strings, also used for filters
//   thumbnail     OPTIONAL image path, e.g. "/projects/my-app.png" (in public/projects/)
//   screenshots   OPTIONAL array of image paths for the details modal
//   github        OPTIONAL repository URL
//   demo          OPTIONAL live demo URL
//   status        OPTIONAL "Completed" | "In Progress" | "Planned" | "Archived"
//   featured      OPTIONAL true = larger card at the top
// ============================================================================

export const projectsIntro = "A selection of things I have built.";

export const projects = [
  {
    id: "placeholder-featured",
    isPlaceholder: true,
    name: "Your Featured Project",
    description:
      "TODO: Describe your most important project here — what it does and why you built it.",
    details:
      "TODO: Add a longer write-up for the details window: the problem, your approach, what you learned.",
    category: "Web",
    technologies: [],
    thumbnail: "",
    screenshots: [],
    github: "",
    demo: "",
    status: "Planned",
    featured: true,
  },
  {
    id: "placeholder-two",
    isPlaceholder: true,
    name: "Project Name",
    description: "TODO: One or two sentences about this project.",
    category: "Web",
    technologies: [],
    github: "",
    demo: "",
    status: "Planned",
    featured: false,
  },
  {
    id: "placeholder-three",
    isPlaceholder: true,
    name: "Another Project",
    description: "TODO: One or two sentences about this project.",
    category: "Tools",
    technologies: [],
    github: "",
    demo: "",
    status: "Planned",
    featured: false,
  },
];
