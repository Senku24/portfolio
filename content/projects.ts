export type Project = {
  slug: string; title: string; color: string; category: string; pitch: string; description: string;
  chips: string[]; github: string; live?: string; caseStudy?: string; notch: [fact: string, position: string];
  demo: "deadair" | "codex" | "dental" | "polify" | "notchprompt" | "interview";
};

export const projects: Project[] = [
  { slug: "dead-air", title: "DEAD AIR", color: "#262330", category: "AI agents · Detective thriller",
    pitch: "Five suspects. Nine minutes. Who’s lying?",
    description: "A murder mystery where each suspect is an independent AI agent in its own sandbox, with shared facts, private memory and rules it can’t break. Question them by voice or text, then name the killer.",
    chips: ["AI agents", "Voice AI", "Next.js", "Bun"], github: "https://github.com/Senku24/DEAD_AI",
    notch: ["Case 001 · 9-minute clock", "1 of 6"], demo: "deadair" },
  { slug: "codexiq", title: "CodexIQ", color: "#4B2A4C", category: "Code intelligence",
    pitch: "Open any repo and see how it fits together.",
    description: "Paste a public GitHub URL. CodexIQ maps the architecture, traces every import and endpoint, and answers questions with links to the exact lines. Imported code is deleted after 24 hours.",
    chips: ["Code intelligence", "Dependency graph", "TypeScript", "pgvector"], github: "https://github.com/Senku24/codexIQ",
    live: "https://codexiq.paulnixon.in/", caseStudy: "/work/codexiq", notch: ["Code deleted after 24 hours", "2 of 6"], demo: "codex" },
  { slug: "dentalos", title: "DentalOS", color: "#1F3A2E", category: "AI-native clinic platform",
    pitch: "The whole clinic, one AI system.",
    description: "Practice management, patient CRM and a patient portal in one multi-tenant platform. It runs every step from first enquiry to treatment to aftercare, plus the clinic’s own operations, with AI built into each workflow.",
    chips: ["AI-native", "Multi-tenant SaaS", "NestJS", "PostgreSQL"], github: "https://github.com/Senku24/DentalOS",
    notch: ["Row-level tenant isolation", "3 of 6"], demo: "dental" },
  { slug: "polify", title: "Polify", color: "#1C2452", category: "Applied AI · Market data",
    pitch: "What does 62¢ actually buy you?",
    description: "Paste a prediction-market link to see exactly what settles the contract, which sources support the forecast, and what your order would cost after fees. Sometimes the answer is pass.",
    chips: ["Applied AI", "Market data", "TypeScript"], github: "https://github.com/Senku24/polify",
    notch: ["Immutable, reproducible reports", "4 of 6"], demo: "polify" },
  { slug: "notchprompt", title: "NotchPrompt", color: "#6E2F16", category: "macOS",
    pitch: "The best place for speaker notes is where you’re already looking.",
    description: "A native Mac teleprompter that tucks your script beneath the camera. Hover to slow down, tap to pause, and keep your eyes on the audience when you find your place.",
    chips: ["macOS", "SwiftUI", "AppKit"], github: "https://github.com/Senku24/notch-prompter",
    notch: ["Hidden from screen sharing", "5 of 6"], demo: "notchprompt" },
  { slug: "interview", title: "GitHub AI Interview Practice", color: "#33302A", category: "Realtime AI",
    pitch: "You built it. Can you explain it?",
    description: "A live voice interviewer turns your GitHub projects into technical questions. Talk through a design decision, then replay the reasoning on paper with a transcript and targeted feedback.",
    chips: ["Realtime AI", "WebRTC", "TypeScript"], github: "https://github.com/Senku24/mercor-AI_interviewer", live: "https://mercor.paulnixon.in/",
    notch: ["Short-lived Realtime tokens", "6 of 6"], demo: "interview" },
];
