import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("all 5 n8n workflow JSONs parse cleanly and define nodes + connections", () => {
  const files = fs.readdirSync("workflows").filter((f) => f.endsWith(".json"));
  assert.equal(files.length, 5);
  for (const f of files) {
    const wf = JSON.parse(fs.readFileSync(path.join("workflows", f), "utf8"));
    assert.ok(Array.isArray(wf.nodes) && wf.nodes.length >= 2, `${f} missing nodes`);
    assert.ok(wf.connections && typeof wf.connections === "object", `${f} missing connections`);
  }
});
