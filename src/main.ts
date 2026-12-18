
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, chart, demo } from "./core.ts";
import { serve } from "./servidor.ts";
const argv = process.argv.slice(2);
let lang = "en"; const rest: string[] = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--lang" && argv[i + 1]) { lang = argv[++i]; } else rest.push(argv[i]);
}
if (!["en", "pt", "es"].includes(lang)) { console.error("--lang en|pt|es"); process.exit(2); }
const cmd = rest[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1697 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
  else if (cmd === "track") console.log(JSON.stringify(analyze(JSON.parse(readFileSync(rest[1] ?? "exemplo/replications.json", "utf8"))), null, 2));
  else if (cmd === "grafico") { if (rest[1]) writeFileSync(rest[1], chart()); else process.stdout.write(chart()); }
  else if (cmd === "serve") serve();
  else { console.error("usage: ara1697 [demo|track <file>|grafico [path]|serve|--version] [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error("error:", (e as Error).message); process.exit(1); }
