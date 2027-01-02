// ============================================================================
// projects.js — your projects.
// ============================================================================

export const projectsIntro = "A selection of things I have built.";

export const projects = [
  {
    id: "finance-assistant-bot",
    name: "Finance Assistant Telegram Bot",
    description:
      "A Telegram bot for tracking personal finances — log income and expenses, manage transactions, and get summaries via Google Sheets.",
    details:
      "A Telegram-based financial tracking application that lets users record income and expenses through simple chat commands. Transaction data is stored and managed via Google Sheets integration, enabling financial summaries and history retrieval without a dedicated database setup.",
    category: "Automation",
    technologies: ["Python", "Telegram Bot API", "Google Sheets API"],
    thumbnail: "/projects/finance-assistant-bot.png",
    screenshots: [],
    github: "https://github.com/ashishmauryapoma/finance_bot",
    demo: "",
    status: "Completed",
    featured: false,
  },
  {
    id: "svara-music-app",
    name: "SVARA Music App",
    description:
      "SVARA is a modern music application designed to make discovering and enjoying music simple. Explore music, discover artists and albums, create playlists, download supported tracks and enjoy your favourite music through a clean and intuitive interface.",
    details:
      "SVARA is an Android music application designed for a clean, smooth and enjoyable listening experience. Stream music online, explore artists and albums, create personal playlists, download supported tracks for offline listening, and manage your music library — all in a modern, distraction-free interface.",
    category: "Android",
    technologies: ["Android", "Java"],
    thumbnail: "/projects/svara-music-app.webp",
    thumbnailAlt: "SVARA Music Application Showcase",
    // App logo shown in the modal header
    logo: "/projects/svara/svara-app-logo.webp",
    // Screenshot gallery rendered inside the project modal
    screenshotGallery: {
      heading: "Explore the SVARA Experience",
      subtitle: "Take a closer look at the interface designed around your music.",
      items: [
        { src: "/projects/svara/screenshot-player.webp",   alt: "SVARA Music Player",   label: "Music Player"   },
        { src: "/projects/svara/screenshot-playlist.webp", alt: "SVARA Playlists",       label: "Playlists"      },
        { src: "/projects/svara/screenshot-library.webp",  alt: "SVARA Music Library",   label: "Music Library"  },
      ],
    },
    screenshots: [],
    github: "",
    demo: "/svara",
    status: "Completed",
    featured: false,
  },
  {
    id: "jarvis-ai-assistant",
    name: "Jarvis AI Assistant",
    description:
      "An AI-powered desktop assistant capable of browser automation and intelligent task execution.",
    details:
      "An AI-powered assistant focused on browser automation and intelligent task execution. Jarvis responds to user commands and performs tasks autonomously, reducing manual interaction for repetitive workflows.",
    category: "AI",
    technologies: ["Python", "AI / LLM Integration", "Browser Automation"],
    thumbnail: "/projects/jarvis-ai-assistant.png",
    screenshots: [],
    github: "https://github.com/ashishmauryapoma/jarvis_phase1.3",
    demo: "",
    status: "In Progress",
    featured: false,
  },
  {
    id: "fitness-coach-bot",
    name: "Fitness Coach Telegram Bot",
    description:
      "A Telegram bot that delivers personalised fitness guidance, workout plans, and progress tracking through chat.",
    details:
      "A Telegram-based fitness assistant that provides personalised workout recommendations and helps users track their fitness progress through conversational interactions. Designed to make consistent fitness guidance accessible via a familiar messaging interface.",
    category: "Automation",
    technologies: ["Python", "Telegram Bot API"],
    thumbnail: "/projects/fitness-coach-bot.png",
    screenshots: [],
    github: "https://github.com/ashishmauryapoma/fitness_coach",
    demo: "",
    status: "Completed",
    featured: false,
  },
  {
    id: "diet-tracker-bot",
    name: "Diet Tracker Bot",
    description:
      "A Telegram bot that uses AI to log food and water intake, analyse nutrition, and track daily diet goals via Google Sheets.",
    details:
      "Diet Tracker Bot lets you log meals and water directly through Telegram chat. Send a food description in plain text and the bot uses an AI model (Groq LLM) to extract nutritional data — calories, protein, carbs, fat, and fibre — then saves it to Google Sheets. Water intake is classified intelligently using the same AI, handling typos and multilingual inputs (e.g. 'pani'). Use /goal to view daily progress with visual progress bars, /today to see everything logged, and /analyze for an AI summary of your diet. Daily water reminders are scheduled automatically. Deployed on Render.",
    category: "AI",
    technologies: ["Python", "Telegram Bot API", "Google Sheets API", "AI / LLM Integration"],
    thumbnail: "/projects/diet-tracker-bot.png",
    screenshots: [],
    github: "https://github.com/ashishmauryapoma/diet_tracker_bot",
    demo: "",
    status: "Completed",
    featured: false,
  },
  {
    id: "docvault",
    name: "DocVault",
    description:
      "A document management tool for securely storing, organising, and retrieving important files.",
    details:
      "DocVault is a document management application designed for secure storage and organised retrieval of important files. It provides a structured way to manage documents without relying on third-party cloud services.",
    category: "Tools",
    technologies: ["Python"],
    thumbnail: "",
    screenshots: [],
    github: "",
    demo: "",
    status: "Completed",
    featured: false,
  },
];
