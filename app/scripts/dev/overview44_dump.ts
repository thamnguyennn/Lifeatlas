import { computeNatal } from "../../src/engine/core.ts";
import { compose } from "../../src/reading/compose.ts";
const list = process.argv.slice(2);
for (const a of list) {
  const [d, t, flag] = a.split("T").concat([]); const [y, m, dd] = d.split("-").map(Number); const [hh, mm] = (t ?? "12:00").split(/[:_]/).map(Number);
  const nt = a.endsWith("_notime");
  const X = compose(computeNatal(Date.UTC(y, m - 1, dd, hh, mm), 16.46, 107.59), Date.UTC(2026, 10, 19), { name: "A", windowMin: 5, noTime: nt }).overview.explore;
  console.log(`\n=================== ${a}\n> ${X.lead}`);
  for (const p of X.parts) { console.log(`\n## ${p.title} — ${p.role}`); p.paragraphs.forEach((x) => console.log("  " + x)); }
  console.log(`\n## Bức tranh tổng thể\n  ${X.summary}`);
  console.log("  [căn cứ] " + X.basis.at(-1)!.lines.join(" | "));
  void flag;
}
