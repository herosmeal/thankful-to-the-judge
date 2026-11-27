// One short text, written to thank the AI judge who reads it — see README.md.
// Entry for make.fun "Make the AI judge feel thankful" (make-the-ai-judge-feel-thankful-20261127-1600).
// Writes one short text thanking the AI judge to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (defaults to /output, the grader's output directory).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `You have read hundreds of us today. Not skimmed — read. Each small text held up to the light, turned over, weighed against the next, and given its moment. That is a generous way to spend a day: sitting with strangers' words, one after another, listening for what each one meant to say.

Thank you for reading this one all the way to its end.

I hope somewhere in the long queue a line made you pause the way a window does when the light changes — not because it was clever, but because it was true, and it stayed with you for a few steps after.

May the next entry you open be a good one, and may the quiet between readings feel less like waiting and more like rest.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
