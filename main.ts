// Placard from 3026 — museum wall card for a 2026 washing machine.
// Writes one deadpan, single-sentence wall card to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
// Self-checks the gate before writing: UTF-8 text, 1–280 characters,
// not only whitespace, exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Washing machine, 2026: a drum that tumbled clothes in soapy water for forty minutes, and ate exactly one sock from every load, without exception.";

const chars = [...PLACARD].length;
if (chars < 1 || chars > 280) {
  throw new Error(`placard is ${chars} characters, gate needs 1–280`);
}
if (!PLACARD.trim() || PLACARD.trim() !== PLACARD) {
  throw new Error("placard must be non-blank with no surrounding whitespace");
}
if ((PLACARD.match(/\./g) ?? []).length !== 1 || !PLACARD.endsWith(".")) {
  throw new Error("placard must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
