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
    id: "aurex-music-app",
    name: "Aurex Music App",
    description:
      "An online music streaming app — stream music, download tracks for offline listening, explore trending songs, and create Joint Rooms for a shared experience.",
    details:
      "Aurex is an Android music streaming application that lets you stream music online, download tracks for offline listening, explore trending songs, and create custom Joint Rooms to connect multiple devices for a shared listening experience.",
    category: "Android",
    technologies: ["Android", "Java"],
    thumbnail: "/projects/aurex-music-app.png",
    screenshots: [],
    github: "",
    // Opens the dedicated Aurex landing & download page within this portfolio
    demo: "/aurex",
    status: "Completed",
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
