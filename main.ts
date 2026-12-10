import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon's four-star review of Earth. The stars earn their characters:
// "Docked a star" turns the rating into the review's verdict, and the
// complaint explains the missing fifth star — Earth has never asked about
// the far side the Moon, tidally locked, can never show it. The service
// being rated is concrete: twice-daily tides and a 3.8 cm-a-year retreat.
// The sting is the paradox at the end — even leaving, it moves Earth.
const ENTRY_TEXT: string =
  "★★★★☆ Docked a star: you've never asked about my far side. I haul your oceans twice daily, drift 3.8 cm yearly — even leaving, I move you.";

const problems: string[] = [];
const charCount: number = [...ENTRY_TEXT].length;

if (charCount < 1 || charCount > 140) {
  problems.push(`must be 1-140 characters (got ${charCount})`);
}
if (ENTRY_TEXT.trim().length === 0) {
  problems.push("must not be only whitespace");
}
if (ENTRY_TEXT !== ENTRY_TEXT.trim()) {
  problems.push("must not have leading or trailing whitespace");
}
if (/[\r\n\u2028\u2029]/.test(ENTRY_TEXT)) {
  problems.push("must be exactly one line (no line breaks)");
}
if (/[\u0000-\u001f\u007f-\u009f]/.test(ENTRY_TEXT)) {
  problems.push("must not contain control characters");
}

if (problems.length > 0) {
  console.error(`Invalid ENTRY_TEXT: ${problems.join("; ")}.`);
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT + "\n", "utf8");

console.log(outputPath);
