
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, chart, demo } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
import { handle } from "../src/servidor.ts";

test("demo totals and overall rate", () => {
  const d = demo();
  assert.equal(d.total, 5);
  assert.equal(d.total_attempts, 69);
  assert.equal(d.total_successes, 50);
  assert.equal(d.top, "Stroop effect");
});
test("score rewards rate, transparency and sample size", () => {
  const strong = analyze([{ experiment: "A", attempts: 20, successes: 20, preregistered: true, open_data: true }]);
  assert.equal(strong.items[0].score, 100);
  const weak = analyze([{ experiment: "B", attempts: 2, successes: 1 }]);
  assert.ok(weak.items[0].score < 40);
  assert.equal(weak.items[0].category, "Fragile");
});
test("rejects invalid records", () => {
  assert.throws(() => analyze([]));
  assert.throws(() => analyze([{ experiment: "X", attempts: 3, successes: 4 }]));
});
test("chart deterministic", () => { assert.equal(chart(), chart()); assert.match(chart(), /Stroop/); });
test("trilingual page: identical keys en/pt/es", () => {
  for (const k of ["title","subtitle","hero","demo","run","input","result","total","average","top","search","filter","all","privacy","language","score","category","detail","open","port","empty","limit"])
    assert.equal(PAGE.split(`"${k}":`).length - 1, 3, k);
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"]) assert.ok(PAGE.includes(s), s);
});
test("readmes exist and link each other", () => {
  const en = readFileSync("README.md", "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(readFileSync("README.pt-BR.md", "utf8").includes("README.md"));
  assert.ok(readFileSync("README.es.md", "utf8").includes("README.md"));
});
test("api health/demo/error", () => {
  assert.equal(handle("GET", "/api/health", "")[0], 200);
  assert.match(handle("GET", "/api/health", "")[2], /"ok":true/);
  assert.equal(handle("GET", "/api/demo", "")[0], 200);
  assert.equal(handle("POST", "/api/track", "{bad")[0], 400);
});
