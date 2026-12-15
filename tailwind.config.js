import { themeConfig } from "./src/config/themeConfig.js";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: themeConfig.colors.background,
        surface: themeConfig.colors.surface,
        accent: themeConfig.colors.accent,
        accent2: themeConfig.colors.accentSecondary,
        ink: themeConfig.colors.text,
        muted: themeConfig.colors.textMuted,
      },
      fontFamily: {
        sans: [themeConfig.fonts.sans, "ui-sans-serif", "system-ui", "sans-serif"],
        mono: [themeConfig.fonts.mono, "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: themeConfig.radius.card,
      },
      boxShadow: {
        glow: themeConfig.shadows.glow,
        "glow-lg": themeConfig.shadows.glowStrong,
      },
    },
  },
  plugins: [],
};
