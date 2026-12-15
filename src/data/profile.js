// ============================================================================
// profile.js — core identity shown in the Hero, footer and terminal.
// Fields marked REQUIRED should be replaced with your real details.
// Anything still containing "TODO" is a placeholder.
// ============================================================================

export const profile = {
  name: "Ashish", // REQUIRED — first name shown in the hero ("ASHISH.")
  fullName: "TODO: Your Full Name", // REQUIRED — used in footer / SEO
  greeting: "HELLO, I'M",
  title: "Developer & Programmer", // REQUIRED — professional title
  tagline:
    "Building digital experiences through code, creativity, and technology.", // REQUIRED — short intro
  location: "", // OPTIONAL — e.g. "City, Country" (hidden when empty)
  email: "", // REQUIRED — e.g. "you@example.com" (hidden when empty)
  availability: {
    show: true,
    available: true, // true = green dot, false = grey dot
    text: "Available for opportunities",
    unavailableText: "Currently not available",
  },
  resume: {
    path: "/resume/resume.pdf", // file lives in public/resume/
    downloadName: "Ashish-Resume.pdf",
    enabled: true,
  },
};
