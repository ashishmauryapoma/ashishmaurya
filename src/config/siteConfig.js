// ============================================================================
// siteConfig.js — site-wide settings: title, logo, section visibility, footer.
// ============================================================================

export const siteConfig = {
  title: "ASHISH.DEV — Developer & Programmer",
  description:
    "Portfolio of Ashish — developer & programmer building digital experiences through code, creativity, and technology.", // TODO: edit (also update index.html meta tags)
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
    education: true,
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
