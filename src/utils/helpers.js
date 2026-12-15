import { social } from "../data/social.js";

export const hasText = (v) => typeof v === "string" && v.trim().length > 0;

export const isPlaceholderText = (v) => hasText(v) && /^TODO/i.test(v.trim());

export function getGithubUsername() {
  return (social.github.username || "").trim();
}

export function getGithubProfileUrl() {
  const u = getGithubUsername();
  if (hasText(social.github.profileUrl)) return social.github.profileUrl;
  return u ? `https://github.com/${u}` : "";
}

// Visible social links (empty URLs are dropped). GitHub falls back to the
// profile URL derived from the configured username.
export function getVisibleSocialLinks() {
  return social.links
    .map((l) =>
      l.id === "github" && !hasText(l.url) ? { ...l, url: getGithubProfileUrl() } : l
    )
    .filter((l) => hasText(l.url));
}

export const cn = (...parts) => parts.filter(Boolean).join(" ");

export const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((value || "").trim());
