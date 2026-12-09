import {
  siReact, siNextdotjs, siTypescript, siJavascript, siTailwindcss, siSwift, siNodedotjs, siBun, siExpress,
  siPostgresql, siMongodb, siPrisma, siRedis, siPython, siSpacy, siGooglegemini, siOpenrouter, siGit, siDocker,
  siGithubactions, siVercel, siClaude, siCursor,
} from "simple-icons";

const REST = "M8 4c-2 0-2 2-2 4s-1 4-3 4c2 0 3 2 3 4s0 4 2 4M16 4c2 0 2 2 2 4s1 4 3 4c-2 0-3 2-3 4s0 4-2 4";
const RAG = "M13 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21H11M13 3l5 5v2M13 3v5h5M19.5 16.5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M18.6 18.6L21 21";

export type Tool = { name: string; icon?: { path: string; hex: string }; stroke?: string; usedIn: string[] };

/** Brand colour rule: pure black becomes ink; near-white brands become slate so they read on the card. */
function brandHex(hex: string) {
  const h = hex.toUpperCase();
  if (h === "000000") return "#0E0E0D";
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.85 ? "#64748B" : `#${h}`;
}

const t = (name: string, icon: { path: string; hex: string } | null, usedIn: string[], stroke?: string): Tool =>
  ({ name, icon: icon ? { path: icon.path, hex: brandHex(icon.hex) } : undefined, stroke, usedIn });

export const toolColumns: { groups: { name: string; tools: Tool[] }[]; exploring?: boolean }[] = [
  { groups: [
    { name: "Interfaces", tools: [
      t("React", siReact, ["AI Interview Practice", "Mist", "Higgsfield AI", "Kalshi"]),
      t("Next.js", siNextdotjs, ["DEAD AIR", "CodexIQ", "Polify", "Kalshi"]),
      t("TypeScript", siTypescript, ["DEAD AIR", "CodexIQ", "DentalOS", "Polify", "AI Interview Practice"]),
      t("JavaScript", siJavascript, ["Devfolio"]),
      t("Tailwind CSS", siTailwindcss, ["AI Interview Practice", "GreenWallet AI"]),
      t("Swift", siSwift, ["NotchPrompt"]) ] },
    { name: "Servers", tools: [
      t("Node.js", siNodedotjs, ["Kalshi", "Mist"]),
      t("Bun", siBun, ["DEAD AIR", "DentalOS", "Polify", "AI Interview Practice"]),
      t("Express", siExpress, ["Polify", "AI Interview Practice", "Mist"]),
      t("REST APIs", null, ["DEAD AIR", "Polify", "DentalOS"], REST) ] } ] },
  { groups: [
    { name: "Data", tools: [
      t("PostgreSQL", siPostgresql, ["DEAD AIR", "CodexIQ", "DentalOS", "Polify"]),
      t("MongoDB", siMongodb, ["Kalshi"]),
      t("Prisma", siPrisma, ["DEAD AIR", "CodexIQ", "Polify", "AI Interview Practice"]),
      t("Redis", siRedis, ["DEAD AIR", "Mist", "csv-redis"]) ] },
    { name: "AI", tools: [
      t("Python", siPython, ["GreenWallet AI", "Resume analyzer"]),
      t("spaCy", siSpacy, ["Resume analyzer"]),
      t("RAG", null, ["CodexIQ"], RAG),
      t("Gemini", siGooglegemini, ["Higgsfield AI"]),
      t("OpenRouter", siOpenrouter, ["Higgsfield AI"]) ] } ] },
  { groups: [
    { name: "Shipping and daily tools", tools: [
      t("Git", siGit, ["Every project"]),
      t("Docker", siDocker, ["DEAD AIR", "DentalOS"]),
      t("GitHub Actions", siGithubactions, ["Polify", "NotchPrompt", "DentalOS"]),
      t("Vercel", siVercel, ["DEAD AIR"]),
      t("Claude Code", siClaude, ["Daily"]),
      t("Cursor", siCursor, ["Daily"]) ] } ], exploring: true },
];

export const exploring = [["AI agents", "Multimodal agents", "Agentic workflows"], ["LLM observability", "Evals", "AR and VR interfaces"]];
export const usedInLabel = (u: string[]) => (u.length <= 2 ? u.join(", ") : `${u.slice(0, 2).join(", ")} +${u.length - 2}`);
