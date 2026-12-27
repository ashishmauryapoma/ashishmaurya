// ============================================================================
// aurexConfig.js — all Aurex-specific content lives here.
// Update this file to change version, download availability, features, etc.
// ============================================================================

export const aurexConfig = {
  name: "Aurex",
  tagline: "Your Music. Your World. Your Aurex.",
  description:
    "Stream music online, discover trending tracks, download songs for offline listening, and create Joint Rooms to share the experience across multiple devices.",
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
  screenshots: [
  "/projects/aurex/screen-home.png",
  "/projects/aurex/screen-library.png",
  "/projects/aurex/screen-rooms.png",
],

  // icon keys: radio | download | users | trending | compass | music
  features: [
    {
      icon: "radio",
      title: "Online Music Streaming",
      description:
        "Stream your favourite music online and enjoy a seamless, uninterrupted listening experience.",
    },
    {
      icon: "download",
      title: "Offline Downloads",
      description:
        "Download available tracks and listen to your favourite music even without an internet connection.",
    },
    {
      icon: "users",
      title: "Joint Rooms",
      description:
        "Create a custom Joint Room and connect multiple devices for a shared, synchronised listening experience.",
    },
    {
      icon: "trending",
      title: "Trending Music",
      description:
        "Explore what's popular right now — discover trending songs and stay up to date with the latest hits.",
    },
    {
      icon: "compass",
      title: "Music Discovery",
      description:
        "Find new tracks and explore music that matches your taste through Aurex's discovery features.",
    },
  ],

  // about.text supports multiple paragraphs as an array.
  about: [
    "Aurex is more than just a music player — it's a place to discover, stream, and experience music together.",
    "Explore trending tracks, enjoy your favourite music online, download songs for offline listening, and create custom Joint Rooms to connect multiple devices for a shared listening experience.",
    "Whether you're discovering something new or listening together with friends, Aurex brings your music experience closer.",
  ],

  faq: [
    {
      q: "What is Aurex?",
      a: "Aurex is an online music streaming application where you can explore trending songs, stream music, download tracks for offline listening, and enjoy music together through custom Joint Rooms.",
    },
    {
      q: "Can I download music in Aurex?",
      a: "Yes. Aurex allows you to download available music so you can listen to it later without needing an active internet connection.",
    },
    {
      q: "What are Joint Rooms?",
      a: "Joint Rooms let you create a custom listening room and connect multiple devices for a shared music experience.",
    },
    {
      q: "Can I explore trending songs?",
      a: "Yes. Aurex includes a trending music section where you can discover popular songs.",
    },
    {
      q: "Is Aurex free?",
      a: "Aurex is currently available as a free Android application.",
    },
    {
      q: "Which Android versions are supported?",
      a: "Aurex requires Android 8.0 or higher, subject to the application's actual compatibility.",
    },
    {
      q: "Where can I download Aurex?",
      a: "You can download the latest Aurex APK directly from the official Aurex download page on this website.",
    },
  ],
};
