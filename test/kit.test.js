import assert from "node:assert";
import { describe, it } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(process.cwd(), "templates");
const TOOLS = [
  "shift-planner",
  "ce-hours-log",
  "report-sheet",
  "rest-checklist",
];

describe("free nurse shift kit", () => {
  for (const tool of TOOLS) {
    describe(tool, () => {
      it("has a fillable HTML file", () => {
        const html = readFileSync(join(ROOT, `${tool}.html`), "utf8");
        assert.ok(html.includes("<!DOCTYPE html>"), `${tool}.html: doctype missing`);
        assert.ok(html.includes("<title>"), `${tool}.html: title missing`);
        assert.ok(html.includes('class="fill"'), `${tool}.html: fillable inputs missing`);
        assert.ok(html.includes("@media print"), `${tool}.html: print styles missing`);
        assert.ok(html.includes("window.print()"), `${tool}.html: print button missing`);
        assert.ok(html.includes("Asdale Dynamics, LLC"), `${tool}.html: credit missing`);
        assert.ok(html.includes("Not medical advice"), `${tool}.html: disclaimer missing`);
      });

      it("has a Markdown source file", () => {
        const md = readFileSync(join(ROOT, `${tool}.md`), "utf8");
        assert.ok(md.includes("#"), `${tool}.md: heading missing`);
        assert.ok(md.includes("Asdale Dynamics, LLC"), `${tool}.md: credit missing`);
        assert.ok(md.includes("No account needed"), `${tool}.md: no-account claim missing`);
      });
    });
  }

  it("ships exactly four tool pairs", () => {
    assert.strictEqual(TOOLS.length, 4);
    for (const tool of TOOLS) {
      assert.ok(existsSync(join(ROOT, `${tool}.html`)));
      assert.ok(existsSync(join(ROOT, `${tool}.md`)));
    }
  });
});
