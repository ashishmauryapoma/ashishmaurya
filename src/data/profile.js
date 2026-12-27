// ============================================================================
// profile.js — core identity shown in the Hero, footer and terminal.
// ============================================================================

export const profile = {
  name: "Ashish",             // first name shown in the hero ("ASHISH.")
  fullName: "Ashish Maurya",  // used in footer / SEO
  greeting: "HELLO, I'M",
  title: "Student",           // professional title
  tagline: "Turning Ideas Into Reality Through Code",
  location: "India",
  email: "ashishmauryapoma@gmail.com",
  availability: {
    show: false,              // hidden per user request
    available: false,
    text: "Available for opportunities",
    unavailableText: "Currently not available",
  },
  resume: {
    path: "/resume/resume.pdf",
    downloadName: "Ashish-Maurya-Resume.pdf",
    enabled: false,           // disabled until a real resume is provided
  },
};
