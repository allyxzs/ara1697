
import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export function handle(method: string, path: string, body: string): [number, string, string] {
  const p = path.split("?")[0];
  if (method === "GET" && p === "/") return [200, "text/html; charset=utf-8", PAGE];
  if (method === "GET" && p === "/api/health")
    return [200, "application/json", JSON.stringify({ ok: true, agente: "ara1697", porta: 16970 })];
  if (method === "GET" && p === "/api/demo") return [200, "application/json", JSON.stringify(demo())];
  if (method === "POST" && p === "/api/track") {
    try { return [200, "application/json", JSON.stringify(analyze(JSON.parse(body)))]; }
    catch (e) { return [400, "application/json", JSON.stringify({ error: String((e as Error).message ?? e) })]; }
  }
  return [404, "application/json", JSON.stringify({ error: "not found" })];
}
export function serve(): void {
  createServer((req, res) => {
    let body = ""; req.on("data", (c) => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on("end", () => { const [code, ct, out] = handle(req.method ?? "GET", req.url ?? "/", body);
      res.writeHead(code, { "Content-Type": ct }); res.end(out); });
  }).listen(16970, "127.0.0.1", () => console.log("ARA 1697 at http://127.0.0.1:16970"));
}
