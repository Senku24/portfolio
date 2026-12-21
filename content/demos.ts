/* DEAD AIR: suspects, intros and lines are taken from the game's Case 001 scenario (demo-mode lines). */
export type DaClueId = "broadcast" | "medical" | "click" | "camera" | "study";
export const daClues: Record<DaClueId, { title: string; detail: string }> = {
  broadcast: { title: "The 9:17 Message", detail: "Silas’s voice came through the mansion speakers at 9:17 PM." },
  medical: { title: "The Medical Window", detail: "Soren places death between 9:04 and 9:09 PM." },
  click: { title: "The Double-Click", detail: "The broadcast shares a double-click and hum with an earlier calibration recording." },
  camera: { title: "Camera Gap", detail: "One camera was intentionally disabled at 9:00." },
  study: { title: "The Study Letter", detail: "Evelyn entered Silas’s study at 8:58 to retrieve a letter." },
};
export type DaSuspect = {
  id: string; name: string; short: string; role: string; location: string; intro: string;
  questions: { q: string; a: string; unlock?: DaClueId }[];
  present: { a: string; unlock?: DaClueId };
};
export const daSuspects: DaSuspect[] = [
  { id: "evelyn", name: "Evelyn Vane", short: "Evelyn", role: "Silas’s estranged daughter", location: "The Study",
    intro: "Detective. I imagine you’ve already been told I hated him. Ask your questions. I’d rather hear them from you than from the hallway.",
    questions: [
      { q: "Did you go into his study tonight?", a: "Yes, I went into his study. At 8:58, if you need the minute. I took a letter my mother wrote. It was hers, and then it was mine. Nothing else.", unlock: "study" },
      { q: "What did you argue about?", a: "He had changed his will. Recently. I was no longer in it. That is what we argued about tonight, since you will hear it from someone eventually." },
    ],
    present: { a: "Ask me something specific, detective. Vague questions in this house tend to get vague lies." } },
  { id: "soren", name: "Dr. Soren Hale", short: "Soren", role: "Family physician", location: "The Grand Hall",
    intro: "Detective Vale. I will tell you what I observed, as precisely as I can. I would ask you to be equally precise about what you conclude from it.",
    questions: [
      { q: "When did Silas die?", a: "Between 9:04 and 9:09. Not later. Whatever played through the speakers at 9:17, it was not a living man speaking.", unlock: "medical" },
      { q: "When did you last see him alive?", a: "I last saw Silas alive at around 8:45. He was conscious, irritable, and entirely himself." },
    ],
    present: { a: "The 9:17 message is not proof of life. My examination places death between 9:04 and 9:09. A voice can be recorded. A body cannot negotiate with time.", unlock: "medical" } },
  { id: "jonah", name: "Jonah Reed", short: "Jonah", role: "Head of security", location: "The Security Office",
    intro: "You’re the detective. Fine. Ask. I’ve got a storm, a dead man and a security system that’s half underwater.",
    questions: [
      { q: "Why was a camera dark?", a: "I kept one camera dark. I didn’t kill the man. Switched it off at 9:00 to hide a courier who’d already left before 8:30. Nothing to do with Silas.", unlock: "camera" },
      { q: "Who found the body?", a: "I was the one who forced that door at 9:24. With Evelyn. Room was sealed tight." },
    ],
    present: { a: "I don’t speculate. Ask me about something I can check." } },
  { id: "celia", name: "Celia March", short: "Celia", role: "Investigative journalist", location: "The Conservatory",
    intro: "So you’re the one they called. Good. I’ve been hoping someone would ask the right questions. Shall we find out whether you will?",
    questions: [
      { q: "Did the 9:17 message sound live?", a: "Live? No, I don’t think it was. There was a faint double-click and a low hum, the same hum as a calibration recording played earlier tonight.", unlock: "click" },
      { q: "What do you make of tonight?", a: "Isn’t it interesting that everyone agrees on the 9:17 message and on almost nothing else?" },
    ],
    present: { a: "That message had a double-click at the start and an identical hum to a calibration tape from earlier. Someone pressed play, detective. Who, I can’t say.", unlock: "click" } },
  { id: "mara", name: "Mara Quill", short: "Mara", role: "Chief archivist", location: "The Archive",
    intro: "Detective. The archive holds a century of irreplaceable sound, and tonight no one is minding it. Still, I will give you whatever time you need.",
    questions: [
      { q: "Where were you after 9:00?", a: "I was in the archive between 9:00 and 9:20, restoring a damaged tape. The work does not pause for storms." },
      { q: "Is anything missing from the archive?", a: "If you have found an error in the catalogue, show me. That is my work. It was always my work." },
    ],
    present: { a: "You have a sequence of events. Whether you have the correct interpretation is another matter." } },
];

/* CodexIQ: a sample repository's import graph and three cited answers. Sample data. */
export type CqLayer = "UI" | "HTTP and routes" | "Core logic" | "Data";
export const cqLayers: { name: CqLayer; color: string }[] = [
  { name: "UI", color: "#B794F6" }, { name: "HTTP and routes", color: "#7AA2FF" },
  { name: "Core logic", color: "#4FD1B8" }, { name: "Data", color: "#E8C27A" },
];
export const cqNodes: { id: string; name: string; layer: CqLayer; col: number; y: number }[] = [
  { id: "page", name: "app/page.tsx", layer: "UI", col: 0, y: 4 },
  { id: "panel", name: "ChatPanel.tsx", layer: "UI", col: 0, y: 58 },
  { id: "view", name: "GraphView.tsx", layer: "UI", col: 0, y: 112 },
  { id: "repos", name: "routes/repos.ts", layer: "HTTP and routes", col: 1, y: 31 },
  { id: "chat", name: "routes/chat.ts", layer: "HTTP and routes", col: 1, y: 85 },
  { id: "hybrid", name: "search/hybrid.ts", layer: "Core logic", col: 2, y: 4 },
  { id: "rag", name: "chat/rag.ts", layer: "Core logic", col: 2, y: 58 },
  { id: "parse", name: "indexer/parse.ts", layer: "Core logic", col: 2, y: 112 },
  { id: "db", name: "lib/db.ts", layer: "Data", col: 3, y: 31 },
  { id: "schema", name: "schema.prisma", layer: "Data", col: 3, y: 85 },
];
/** [importer, imported] */
export const cqEdges: [string, string][] = [
  ["page", "repos"], ["panel", "chat"], ["view", "repos"], ["repos", "hybrid"], ["repos", "parse"],
  ["chat", "rag"], ["rag", "hybrid"], ["hybrid", "db"], ["rag", "db"], ["parse", "db"], ["db", "schema"],
];
export const cqQuestions = [
  { q: "How does chat get context?", a: "chat/rag.ts asks search/hybrid.ts for the closest chunks of code and sends only those to the model, so every answer stays tied to the repo.",
    file: "chat/rag.ts", lines: "L14–L16", highlight: 14, cites: ["rag", "hybrid"],
    code: [[14, "const hits = await hybridSearch(repoId, question)"], [15, "const ctx = hits.slice(0, 6).map(toExcerpt)"], [16, "return answer(question, ctx)"]] },
  { q: "What writes data?", a: "Only the indexer, once per import. It parses each file, then saves the symbols and imports through lib/db.ts.",
    file: "indexer/parse.ts", lines: "L31–L33", highlight: 32, cites: ["parse", "db"],
    code: [[31, "const parsed = parseFile(file.source)"], [32, "await db.symbol.createMany({ data: parsed.symbols })"], [33, "await db.edge.createMany({ data: parsed.imports })"]] },
  { q: "Who imports lib/db.ts?", a: "Three files import it: search/hybrid.ts, chat/rag.ts and indexer/parse.ts. It is the most imported file in this repo, so a change here reaches the most code.",
    file: "lib/db.ts", lines: "L1–L2", highlight: 2, cites: ["db", "hybrid", "rag", "parse"],
    code: [[1, 'import { PrismaClient } from "@prisma/client"'], [2, "export const db = new PrismaClient()"]] },
] as const;

/* DentalOS: one sample patient followed through the clinic. Sample data. */
export type DxStage = {
  id: string; label: string; role: string; title: string;
  rows: [k: string, v: string][];
  ai: { kind: "AI draft" | "AI assist" | "Automation"; text: string; review?: string };
};
export const dxStages: DxStage[] = [
  { id: "enquiry", label: "Enquiry", role: "Receptionist", title: "New enquiry from the website",
    rows: [["Concern", "Tooth pain, lower left"], ["Source", "Website form"], ["Branch", "Gurugram"]],
    ai: { kind: "AI assist", text: "Likely the same patient as Priya S., registered at the Noida branch. One record keeps her history across branches.", review: "Merge needs staff approval and is audited" } },
  { id: "booking", label: "Booking", role: "Receptionist", title: "Booked with Dr. Iyer",
    rows: [["Slot", "Tue 10:30 · Chair 2"], ["Conflicts", "Chair and dentist checked on the server"], ["Status", "Confirmed"]],
    ai: { kind: "Automation", text: "Confirmation sent now, reminder queued 24 hours before the visit." } },
  { id: "chair", label: "Chair", role: "Dentist", title: "Consultation · tooth 36",
    rows: [["Chart", "36 · deep caries"], ["Alert", "Allergic to penicillin"], ["Dictation", "Hindi voice note"]],
    ai: { kind: "AI draft", text: "Clinical note: symptomatic deep caries on 36, tender to percussion. Discussed root canal treatment and a crown.", review: "Draft until Dr. Iyer signs it" } },
  { id: "plan", label: "Plan", role: "Dentist · Patient", title: "Treatment plan and estimate",
    rows: [["Plan", "Root canal on 36, then crown"], ["Sessions", "2"], ["Estimate", "₹18,500"]],
    ai: { kind: "AI draft", text: "Plain-language explanation of the plan for the patient portal.", review: "Shared only after the dentist approves" } },
  { id: "billing", label: "Billing", role: "Accountant", title: "Invoice and collections",
    rows: [["Invoice", "INV-2291"], ["Paid", "₹9,250 today"], ["Due", "₹9,250 after session 2"]],
    ai: { kind: "AI assist", text: "Branch summary: 14 visits today, collections on target, 3 invoices overdue." } },
  { id: "aftercare", label: "Aftercare", role: "Patient portal", title: "Aftercare in the patient portal",
    rows: [["Instructions", "Post-op care for 36"], ["Follow-up", "In 14 days"], ["Recall", "Checkup in 6 months"]],
    ai: { kind: "Automation", text: "Follow-up and recall reminders scheduled. Priya sees her plan, invoices and visits in the portal." } },
];

export const polifyBook: [price: number, shares: number][] = [[0.62, 150], [0.63, 200], [0.65, 300], [0.68, 2000]];
export function priceOrder(dollars: number, forecastLow = 66) {
  let left = dollars, shares = 0, fees = 0;
  for (const [px, qty] of polifyBook) {
    if (left <= 0) break;
    const take = Math.min(qty, left / px);
    shares += take; left -= take * px; fees += take * 0.07 * px * (1 - px);
  }
  const avg = (dollars / shares) * 100, breakEven = ((dollars + fees) / shares) * 100;
  // Compare the edge as displayed (one decimal) so the number and the verdict never disagree.
  const edge = Math.round((forecastLow - breakEven) * 10) / 10;
  return { avg, fees, breakEven, edge, verdict: edge >= 2 ? "BUY YES" : "PASS" } as const;
}

export const notchPromptScript = [
  "Thanks for having me.", "Today I want to show you", "why the best place for notes", "is right under the camera.",
  "You keep eye contact,", "and nobody sees the script.", "It never takes focus,", "and screen sharing skips it.",
];

export const interviewTurns = [
  { at: "0:06", q: "In Polify, why freeze the contract rules up front?", a: "So if the venue edits the rules later, the report shows it changed.",
    feedback: "Clear reason. Add one concrete rule change you would catch, like a new settlement source." },
  { at: "0:24", q: "What happens when a quote goes stale?", a: "The signal pauses until you refresh it, and refreshing reuses the research.",
    feedback: "Correct and specific. Say why reusing research matters: it keeps cost and the evidence cutoff stable." },
  { at: "0:41", q: "How do you keep your API key out of the browser?", a: "The server mints a short-lived token and the browser connects over WebRTC.",
    feedback: "Strong answer. You named the mechanism. Mention what happens when the token expires mid-call." },
];
