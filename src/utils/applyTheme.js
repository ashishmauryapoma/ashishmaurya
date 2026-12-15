import { themeConfig } from "../config/themeConfig.js";

// Writes theme values from themeConfig.js into CSS variables on <html>,
// so plain CSS (src/styles/index.css) and Tailwind share one source of truth.
export function applyTheme() {
  const root = document.documentElement;
  const { colors, radius, shadows, fonts } = themeConfig;
  root.style.setProperty("--c-bg", colors.background);
  root.style.setProperty("--c-surface", colors.surface);
  root.style.setProperty("--c-accent", colors.accent);
  root.style.setProperty("--c-accent2", colors.accentSecondary);
  root.style.setProperty("--c-text", colors.text);
  root.style.setProperty("--c-muted", colors.textMuted);
  root.style.setProperty("--c-border", colors.border);
  root.style.setProperty("--r-card", radius.card);
  root.style.setProperty("--r-button", radius.button);
  root.style.setProperty("--shadow-glow", shadows.glow);
  root.style.setProperty("--shadow-glow-strong", shadows.glowStrong);
  root.style.setProperty("--font-sans", `"${fonts.sans}"`);
  root.style.setProperty("--font-mono", `"${fonts.mono}"`);
}
