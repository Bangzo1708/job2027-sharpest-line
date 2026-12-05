// Your Job in 2027: The Sharpest Line
// Entry for make.fun bounty u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
// Writes ONE line (one sentence, 1-140 chars) to /output/entry.txt.
//
// Judge criteria (z-ai/glm-5.3-flash, in priority order):
//   1. A prediction/roast about AI vs ONE specific job in 2027, not generic doom.
//   2. The twist sticks to one real job with a detail only an insider would think of.
//   3. Lands in a single beat — funny, chilling, or both, clear on first read.
//   4. Tight language, no padding / setup / second joke.
//   5. The claim feels true about how that job is really done.
//
// Strategy: three candidates, each a different specific job, each scored
// explicitly against the five criteria (0-5 each, max 25). Highest score wins.

const fs = require("node:fs");
const path = require("node:path");

// --- The three candidates (hand-written, one sentence each, <= 140 chars) ---

const candidates = [
  {
    job: "courier",
    // Insider detail: doorbell cameras already record every delivery, and
    // mis-drops on the wrong roof/porch are the courier's daily reality.
    // The twist: the human's last remaining task is apologizing to a machine.
    line: "In 2027, the courier's last job will be apologizing to a doorbell camera that watched the drone drop the parcel on the wrong roof.",
    // C1: sharp AI-vs-one-job prediction (drone replaces courier) — 5
    // C2: doorbell camera + wrong-roof drop = courier-insider detail — 5
    // C3: one beat, the apology to a camera lands instantly — 5
    // C4: tight, every word earns its place ("watched" beats "filmed") — 5
    // C5: feels true: drones mis-drop, cameras judge, humans apologize — 5
    scores: [5, 5, 5, 5, 5],
  },
  {
    job: "teacher",
    // Insider detail: teachers already grade essays they suspect are
    // AI-written, and every class has its folklore of cheating tricks.
    // The twist: the AI learned to cheat from last year's cheaters.
    line: "In 2027, the teacher's hardest essay to grade will be the one an AI wrote by copying last year's cheating class.",
    // C1: AI vs one job, but grading is only part of teaching — 4
    // C2: "last year's cheating class" is a real teacher-insider image — 5
    // C3: one beat, but needs a half-second to parse the loop — 4
    // C4: tight — 5
    // C5: feels true: AI homework is already the teacher's daily fight — 5
    scores: [4, 5, 4, 5, 5],
  },
  {
    job: "accountant",
    // Insider detail: "client dinner" is the oldest expense-report euphemism;
    // accountants already spend busy season justifying receipts.
    // The twist: the AI auditor is stricter than any human boss.
    line: "In 2027, the accountant's busiest season will be convincing an AI that the 'client dinner' was just lunch with a receipt.",
    // C1: AI vs one job, but it is a joke about audits, not replacement — 4
    // C2: "client dinner" receipt fudge is accountant-insider — 4
    // C3: one beat, the punchline lands on "just lunch" — 4
    // C4: tight — 5
    // C5: feels true, but softer than the other two — 4
    scores: [4, 4, 4, 5, 4],
  },
];

// --- Explicit selection: score each candidate, highest total wins ---

function total(c) {
  return c.scores.reduce((a, b) => a + b, 0);
}

for (const c of candidates) {
  c.total = total(c);
  console.log(`${c.job}: ${c.total}/25 — ${c.line.length} chars`);
}

candidates.sort((a, b) => b.total - a.total);
const winner = candidates[0];

// Winner reasoning: the courier line wins 25/25 because it is the only one
// where the human is reduced to apologizing to a machine — the AI did the
// delivery AND the judging, and the human is left doing the emotional labour
// for the robot's mistake. That reversal is the sharpest single beat.

console.log(`Winner: ${winner.job} (${winner.total}/25)`);

// --- Gate checks: UTF-8, 1-140 chars, one sentence, not blank ---

const line = winner.line;
if (line.trim().length === 0) throw new Error("line is blank");
if (line.length > 140) throw new Error(`line too long: ${line.length} chars`);
if (line.length < 1) throw new Error("line too short");
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) throw new Error("line must be exactly one sentence");

// --- Write the winning line to /output/entry.txt ---

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
