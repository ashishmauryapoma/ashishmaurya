// ============================================================================
// siteConfig.js — site-wide settings: title, logo, section visibility, footer.
// ============================================================================

export const siteConfig = {
  title: "Ashish Maurya | Student & Developer",
  description:
    "Explore the portfolio of Ashish Maurya — a student passionate about software development, AI integration, programming, and automation.",
  logo: {
    text: "ASHISH",
    suffix: ".DEV", // rendered in the accent color
  },
  navigation: {
    sticky: true,
    blurOnScroll: true,
  },
  // Set a section to false to hide it from the page AND the navigation.
  sections: {
    about: true,
    skills: true,
    projects: true,
    education: false, // hidden — no education data to display yet
    github: true,
    contact: true,
  },
  // Interactive terminal widget (shown inside the About section).
  terminal: {
    enabled: true,
    prompt: "guest@ashish.dev:~$",
  },
  footer: {
    text: "Built with React, Vite & Tailwind.",
    showYear: true,
    showBackToTop: true,
  },
};
