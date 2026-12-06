// The Nightshift Tagline Contest.
// This program writes a one-line tagline to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The tagline: Nightshift measures the real x402 economy on-chain, corrections included.
const LINE =
  "Nightshift: the real x402 economy, measured on-chain — and corrected in public.";

// The gate requires 1 to 100 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 100;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
