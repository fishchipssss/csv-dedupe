// Fastest CSV Dedupe Sprint in Node — entry program.
// Writes entry.txt containing the judged Node program (main.mjs text).
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// CSV dedupe: header once, data rows on first occurrence only.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
for (const file of readdirSync("/input")) {
  if (!file.endsWith(".in")) continue;
  const text = readFileSync("/input/" + file, "utf8");
  const outPath = "/output/" + file.slice(0, -3) + ".out";
  if (!text) { writeFileSync(outPath, ""); continue; }
  const lines = text.split("\\n");
  if (lines.at(-1) === "") lines.pop(); // one trailing empty line ignored
  const seen = new Set();
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    let row = lines[i];
    if (row.charCodeAt(row.length - 1) === 13) row = row.slice(0, -1); // CRLF -> LF
    // Header kept, not seeded into seen; data kept on first sight.
    if (i === 0 || seen.size < seen.add(row).size) out.push(row);
  }
  writeFileSync(outPath, out.join("\\n") + "\\n");
}
`;

if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry.txt would be ${program.length} chars, gate wants 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, program);
console.log(`wrote entry.txt (${program.length} chars) to ${outDir}`);
