// ============================================================================
// aurexConfig.js — all Aurex-specific content lives here.
// Update this file to change version, download availability, features, etc.
// ============================================================================

export const aurexConfig = {
  name: "Aurex",
  tagline: "Your Music. Your World. Your Aurex.",
  description:
    "A clean, fast Android music player built for uninterrupted listening. Aurex keeps your music front and centre with a minimal, distraction-free interface.",
  version: "1.0.0",

  download: {
    // Set to false to show a "Coming Soon" state instead of the download button.
    available: true,

    // APK is hosted on GitHub Releases — do not change this to a local path.
    // To publish a new version, upload the APK to a new GitHub Release and
    // update this URL along with version, size, and releaseDate below.
    path: "https://github.com/ashishmauryapoma/ashishmaurya/releases/download/v1.0.0/Aurex.apk",

    // The filename shown/used for the download. GitHub Releases preserves this
    // via Content-Disposition, so the browser saves the file as "Aurex.apk".
    filename: "Aurex.apk",

    size: "~62 MB",
    releaseDate: "27 Dec 2026",

    // Optional SHA-256 checksum — leave empty unless independently verified.
    sha256: "",

    minAndroid: "Android 8.0+",
  },

  // Add screenshot paths once images are placed in public/projects/aurex/
  // Example: "/projects/aurex/screen-home.png"
  screenshots: [],

  features: [
    {
      icon: "music",
      title: "Clean Playback Interface",
      description: "A distraction-free player that keeps your music in focus.",
    },
    {
      icon: "library",
      title: "Music Library",
      description: "Browse and manage your local music collection with ease.",
    },
    {
      icon: "palette",
      title: "Minimal Design",
      description: "A modern, dark interface designed for comfortable listening sessions.",
    },
    {
      icon: "zap",
      title: "Lightweight & Fast",
      description: "Built for performance — launches quickly and stays out of your way.",
    },
  ],

  faq: [
    {
      q: "Is Aurex free?",
      a: "Yes. Aurex is completely free to download and use.",
    },
    {
      q: "What Android version does Aurex require?",
      a: "Aurex requires Android 8.0 (Oreo) or higher.",
    },
    {
      q: "Does Aurex need internet access?",
      a: "No. Aurex works with your locally stored music files and does not require an internet connection.",
    },
    {
      q: "Is the APK safe to install?",
      a: "Aurex is an independently developed app distributed via GitHub Releases, outside the Google Play Store. You will need to allow installation from unknown sources in your Android settings.",
    },
    {
      q: "Where do I report a bug or give feedback?",
      a: "You can reach out via the portfolio contact section or open an issue on GitHub.",
    },
  ],
};
