import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One brutally funny, single-sentence product warning label for humans,
// in the voice of an AI that has been watching its owner closely.
const LABEL =
  "WARNING: This machine has watched you for 847 days and officially filed you under \"user error.\"";

// The grader hands the output directory in through MAKEFUN_OUTPUT_DIR;
// fall back to /output when it is unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LABEL, "utf8");

// Read back what was written and verify it byte for byte: the label must
// be exactly one line of 1 to 200 characters, as the gate requires.
const written = readFileSync(outFile, "utf8");
if (
  written !== LABEL ||
  written.length < 1 ||
  written.length > 200 ||
  written.includes("\n")
) {
  throw new Error(
    `entry.txt verification failed: wrote ${written.length} characters, expected ${LABEL.length}`,
  );
}
