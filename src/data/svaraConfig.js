// ============================================================================
// svaraConfig.js — all SVARA-specific content lives here.
// Update this file to change version, download availability, features, etc.
// ============================================================================

export const svaraConfig = {
  name: "SVARA",
  tagline: "Your Music. Uninterrupted.",
  description:
    "Discover music, explore your favourite artists, create playlists and enjoy your favourite tracks with a smooth and distraction-free listening experience.",
  version: "1.0.0",

  download: {
    // Set to false to show a "Coming Soon" state instead of the download button.
    available: true,

    // APK is hosted on GitHub Releases — do not change this to a local path.
    // To publish a new version, upload the APK to a new GitHub Release and
    // update this URL along with version, size, and releaseDate below.
    // ⚠️  PLACEHOLDER — replace with the actual SVARA GitHub Release URL before publishing.
    path: "https://github.com/ashishmauryapoma/ashishmaurya/releases/download/svara-v1.0.0/Svara.apk",

    // The filename shown/used for the download.
    filename: "Svara.apk",

    size: "~62 MB",
    releaseDate: "2025",

    // Optional SHA-256 checksum — leave empty unless independently verified.
    sha256: "",

    minAndroid: "Android 8.0+",
  },

  // Add actual SVARA screenshot paths here once assets are provided.
  // Example: "/projects/svara/screen-home.webp"
  screenshots: [
    "/projects/svara/screenshot-player.webp",
    "/projects/svara/screenshot-playlist.webp",
    "/projects/svara/screenshot-library.webp",
  ],

  // icon keys: radio | download | list | music | compass | library | player
  features: [
    {
      icon: "radio",
      title: "Online Music Streaming",
      description:
        "Discover and stream your favourite music online. Enjoy a smooth listening experience and explore music without unnecessary distractions.",
    },
    {
      icon: "compass",
      title: "Music Discovery",
      description:
        "Explore music, discover artists and albums, and find tracks that match your interests.",
    },
    {
      icon: "list",
      title: "Playlists",
      description:
        "Create and manage your personal music playlists. Organise your favourite songs and enjoy your music your way.",
    },
    {
      icon: "download",
      title: "Offline Downloads",
      description:
        "Download supported tracks and listen to your favourite music even when you are offline.",
    },
    {
      icon: "library",
      title: "Personal Music Library",
      description:
        "Keep your music experience organised with access to your liked songs, downloads, listening history and playlists.",
    },
    {
      icon: "player",
      title: "Modern Music Player",
      description:
        "Enjoy a clean and intuitive music player designed for convenient music controls and uninterrupted listening.",
    },
  ],

  // about.text supports multiple paragraphs as an array.
  about: [
    "SVARA is a music application designed to make discovering and enjoying music simple.",
    "Explore music, discover artists and albums, create playlists, download supported tracks and enjoy your favourite music through a clean and modern listening experience.",
    "With a focus on simplicity, smooth performance and an uncluttered interface, SVARA brings everything together in one place.",
    "No unnecessary distractions. Just music.",
  ],

  faq: [
    {
      q: "What is SVARA?",
      a: "SVARA is an Android music application where you can discover and stream music, explore artists and albums, create playlists, download tracks for offline listening, and enjoy your music through a clean and modern player.",
    },
    {
      q: "Is SVARA free to use?",
      a: "Yes. SVARA is currently available as a free Android application.",
    },
    {
      q: "Can I download music for offline listening?",
      a: "Yes. SVARA allows you to download supported tracks so you can listen to them later without an active internet connection.",
    },
    {
      q: "Can I create playlists?",
      a: "Yes. You can create and manage personal playlists and organise your favourite songs.",
    },
    {
      q: "Can I discover new music and artists?",
      a: "Yes. SVARA includes music discovery features to help you explore new artists, albums and tracks.",
    },
    {
      q: "Which Android versions are supported?",
      a: "SVARA requires Android 8.0 or higher.",
    },
    {
      q: "How do I install SVARA?",
      a: "Download the APK from this page. Before installing, enable 'Install from unknown sources' in your Android device settings, then open the downloaded APK file to install SVARA.",
    },
    {
      q: "Where can I download SVARA?",
      a: "You can download the latest SVARA APK directly from the download section on this page.",
    },
  ],
};
