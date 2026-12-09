export const deadAir = {
  question: "Where were you when the recording stopped?",
  clue: "Generator log, 11:04",
  suspects: [
    { name: "Evelyn", line: "In the library. The storm took the lights, so I stayed where I was.", shown: "That log means nothing to me. I told you, the library." },
    { name: "Soren", line: "Out at the generator, trying to get the power back. Ask Jonah, he saw me go.", shown: "Fine. The log says it never restarted. I wasn’t at the generator.", breaks: true },
    { name: "Mara", line: "Asleep. I didn’t hear a thing until the shouting started.", shown: "A generator log? I was asleep, Detective. Ask the people who were up." },
  ] as { name: string; line: string; shown: string; breaks?: boolean }[],
  defaultSuspect: 1,
};

export const codex = [
  { q: "How does a run get queued?", a: "The API writes the job to Redis and returns an id. A worker pulls it, runs it in a sandbox and stores the result, so the request never waits on the code.",
    file: "src/queue/worker.ts", lines: "L12–L19", highlight: 13,
    code: [[12, 'const job = await queue.pop("runs")'], [13, "const out = await exec(job.lang, job.src)"], [14, "await db.run.update({ where: { id: job.id },"], [15, '  data: { status: "done", out } })']] },
  { q: "Where are languages set up?", a: "Each language is one entry with its image, file name and run command. Adding one means adding an entry; nothing else changes.",
    file: "src/sandbox/langs.ts", lines: "L3–L9", highlight: 4,
    code: [[3, "export const langs = {"], [4, '  python: { image: "py:3.12", run: "python main.py" },'], [5, '  node:   { image: "node:22",  run: "node main.js" },'], [6, "}"]] },
  { q: "What talks to the database?", a: "Only two places: the API creates runs, and the worker updates them. The web client never touches the database directly.",
    file: "src/api/run.ts", lines: "L21–L26", highlight: 21,
    code: [[21, "const run = await db.run.create({"], [22, '  data: { lang, src, status: "queued" }'], [23, "})"], [24, 'await queue.push("runs", run)']] },
] as const;

export type DeskState = "idle" | "confirmed" | "conflict" | "moved";
export const deskCopy: Record<DeskState, { msg: string; btn: string }> = {
  idle: { msg: "Chair 2 looks free at 10:30.", btn: "Book 10:30" },
  confirmed: { msg: "Confirmed for 10:30. Chair 2 is held.", btn: "Booked" },
  conflict: { msg: "Chair 2 was just booked by the other desk. Next free slot: 11:15.", btn: "Book 11:15" },
  moved: { msg: "Confirmed for 11:15 instead. No double booking.", btn: "Booked" },
};
export const desks = [
  { label: "Front desk A", name: "Anika R." },
  { label: "Front desk B", name: "Dev M." },
] as const;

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
