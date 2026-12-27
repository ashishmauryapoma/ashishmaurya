// ============================================================================
// social.js — social links and GitHub settings.
//
// Links with an empty `url` are hidden automatically everywhere (hero, contact,
// footer). Add your real URLs to show them.
//
// To add another platform: add an object with { id, label, url, icon }.
//   icon must be one of: github, linkedin, instagram, twitter, youtube, mail, globe
// ============================================================================

export const social = {
  github: {
    username: "ashishmauryapoma",
    profileUrl: "https://github.com/ashishmauryapoma",
  },
  links: [
    { id: "github",    label: "GitHub",    url: "https://github.com/ashishmauryapoma",             icon: "github" },
    { id: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/ashishmauryapoma",    icon: "linkedin" },
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/ashishmauryapoma/",     icon: "instagram" },
    { id: "twitter",   label: "X",         url: "https://x.com/ashishmauryapoma",                  icon: "twitter" },
  ],
};
