export const codexiqCase = {
  slug: "codexiq", title: "CodexIQ", color: "#4B2A4C", label: "Case study · AI · Developer tools",
  pitch: "Ask a repo a question. Get the lines that answer it.",
  facts: [
    { k: "Role", v: "Solo, design to deploy" },
    { k: "Stack", v: "Next.js, TypeScript, Postgres, Prisma" },
    { k: "When", v: "2026" },
    { k: "Live", v: "codexiq.paulnixon.in", href: "https://codexiq.paulnixon.in/" },
    { k: "Links", v: "Source", href: "https://github.com/Senku24/codexIQ" },
  ] as { k: string; v: string; href?: string }[],
  problem: [
    "Joining a codebase means hours of searching before you can change one line. Chat tools answer fast but from memory, so you can't tell a real answer from a confident guess.",
    "CodexIQ answers only from the code it has indexed, and every answer points to the file and lines it came from.",
  ],
  steps: [
    { n: "1", title: "Index the repo", text: "Pull a GitHub repo and split its files into searchable pieces." },
    { n: "2", title: "Map the code", text: "Build a call graph and find the APIs the repo exposes." },
    { n: "3", title: "Retrieve", text: "For each question, fetch only the code that matters." },
    { n: "4", title: "Answer with citations", text: "Every claim links to a file and line range you can open." },
  ],
  decisions: [{ title: "Citations are required, not optional", text: "If the retriever finds nothing, the answer says so." }],
  next: { title: "DentalOS", pitch: "Two receptionists. One open chair. One confirmed booking.", href: "/#work" },
};
