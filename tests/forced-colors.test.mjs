import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const block = css.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n\}/)?.[1] ?? "";

test("forced-colors mode styles every attribute the page uses for a chosen option", () => {
  for (const marker of ['[aria-pressed="true"]', '[aria-selected="true"]', '[aria-current="true"]', ".is-active"]) {
    assert.ok(block.includes(marker), `forced-colors block lacks ${marker}`);
  }
});

test("forced-colors mode uses system colours, not the page palette", () => {
  assert.match(block, /Highlight/);
  assert.doesNotMatch(block, /var\(--/);
});
