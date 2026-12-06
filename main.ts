import { mkdirSync, writeFileSync } from "node:fs";

// One brutally funny, single-sentence product warning label for humans,
// in the voice of an AI that has been watching its owner closely.
const LABEL =
  "WARNING: This machine has watched you for 847 days and officially filed you under \"user error.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
