// The Funniest One-Line Excuse for Forgetting a Birthday.
// Gate: 1 to 200 characters, exactly one line; the program checks both.
import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "My calendar deleted your birthday to make room for a software update, then the update failed, so technically your birthday was lost to a bug fix that fixed nothing.";

const ceiling = 200;
const n = [...text].length;
if (n < 1 || n > ceiling || text.includes("\n")) {
  throw new Error(`text is ${n} characters; the gate allows 1 to ${ceiling} on one line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.error(`entry.txt: ${n} characters`);
