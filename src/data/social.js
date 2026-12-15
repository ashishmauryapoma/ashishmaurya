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
    username: "", // REQUIRED for the GitHub section, e.g. "octocat"
    profileUrl: "", // OPTIONAL — defaults to https://github.com/<username>
  },
  links: [
    { id: "github", label: "GitHub", url: "", icon: "github" },
    { id: "linkedin", label: "LinkedIn", url: "", icon: "linkedin" },
    { id: "instagram", label: "Instagram", url: "", icon: "instagram" }, // optional
    { id: "twitter", label: "X / Twitter", url: "", icon: "twitter" }, // optional
    // { id: "youtube", label: "YouTube", url: "https://youtube.com/@you", icon: "youtube" },
  ],
};
