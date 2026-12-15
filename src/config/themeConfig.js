// ============================================================================
// themeConfig.js — colors, fonts, radius and shadows.
// These values feed Tailwind (tailwind.config.js) AND CSS variables (see
// src/utils/applyTheme.js), so changing a color here updates the whole site.
// ============================================================================

export const themeConfig = {
  colors: {
    background: "#080B10",
    surface: "#111827",
    accent: "#10B981", // emerald
    accentSecondary: "#38BDF8", // sky
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    border: "rgba(255,255,255,0.08)",
  },
  fonts: {
    sans: "Inter",
    mono: "JetBrains Mono",
    // Google Fonts stylesheet loaded from index.html. If you change the font
    // names above, update the <link> in index.html as well.
  },
  radius: {
    card: "1.25rem",
    button: "0.75rem",
  },
  shadows: {
    glow: "0 0 24px -4px rgba(16,185,129,0.35)",
    glowStrong: "0 0 48px -8px rgba(16,185,129,0.5)",
  },
};
