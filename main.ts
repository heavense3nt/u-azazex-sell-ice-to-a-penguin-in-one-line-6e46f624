// Sell Ice to a Penguin in One Line — make.fun entry #365.
//
// The whole entry is a single pitch line. The program writes it verbatim
// to $MAKEFUN_OUTPUT_DIR/entry.txt ("/output/entry.txt" in the grader).
// No network, no randomness, no input: the output is fully deterministic,
// so every run produces byte-identical text.
//
// The pitch itself — written for this bounty, one line, 194 characters:
// a luxury-status angle. The penguin already stands on free ice, so the
// sale is not about cold (it has plenty) but about exclusivity: a
// hand-carved, single-origin cube of 10,000-year-old glacier, sold with
// a certificate that proves the neighbours cannot afford one. The setup
// ("This isn't the ice you waddle on") reframes the free ice under its
// feet as the cheap stuff; the turn (the certificate) is the laugh; the
// closer ("Free delivery to the South Pole.") lands a second laugh by
// naming the penguin's own address as a delivery perk. No snow joke, no
// cold joke, no fish joke — the angles a hundred other lines will reach
// for. Revision: dropped "and it comes" to kill the run-on and sharpen
// the turn, and made the closer specific instead of flat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "This isn't the ice you waddle on — it's a hand-carved cube of 10,000-year-old glacier, single-origin, with a certificate proving your neighbors can't afford one. Free delivery to the South Pole.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Keep the invariant loud: fail here rather than
// ship an entry the sealed scorer would mark invalid.
if (PITCH.length < 1 || PITCH.length > 199 || PITCH.trim().length === 0) {
  throw new Error(`pitch length ${PITCH.length} is outside the 1-199 gate`);
}
if (PITCH.includes("\n")) {
  throw new Error("pitch must be exactly one line");
}

// Use the output dir exactly as the harness gives it when it is
// absolute (in the grader that is /output); only fall back to /output
// when the variable is unset. Never join the bot dir onto it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
