// ============================================================================
// skills.js — your tech stack, grouped by category.
//
// The lists below are intentionally EMPTY so nothing is invented about you.
// Add only skills you really have.
//
// Skill format:
//   { name: "React", icon: "react", level: "Intermediate" }
//     name  REQUIRED — text on the badge
//     icon  OPTIONAL — a key from src/utils/techIcons.js (falls back to a code icon)
//     level OPTIONAL — any text you like ("Learning", "Intermediate", ...).
//                      Leave it out if you do not want to show one.
//
// You can rename categories, reorder them, add new ones, or delete the ones
// you do not need. Categories with no skills are hidden automatically.
// ============================================================================

export const skillsIntro =
  "Technologies and tools I work with."; // OPTIONAL subtitle

export const skills = [
  { category: "Programming Languages", icon: "code", items: [] },
  { category: "Frontend Development", icon: "layout", items: [] },
  { category: "Backend Development", icon: "server", items: [] },
  { category: "Databases", icon: "database", items: [] },
  { category: "AI & Machine Learning", icon: "brain", items: [] },
  { category: "Tools & Technologies", icon: "wrench", items: [] },
];

// Placeholder shown when every category above is empty:
export const skillsEmptyMessage =
  "TODO: Add your skills in src/data/skills.js — see PERSONALIZATION_GUIDE.md.";
