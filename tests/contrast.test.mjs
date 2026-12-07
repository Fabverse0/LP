import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

function tokens(selector) {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `missing block ${selector}`);
  const block = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1], m[2]]),
  );
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const base = tokens(":root");
const atmospheres = {
  dusk: base,
  ember: { ...base, ...tokens('.site-shell[data-hour="ember"]') },
  night: { ...base, ...tokens('.site-shell[data-hour="night"]') },
};

for (const [name, palette] of Object.entries(atmospheres)) {
  test(`${name}: paper text passes AA on every dark and red field`, () => {
    for (const field of ["night", "blue", "red", "red-bright"]) {
      const value = ratio(palette.paper, palette[field]);
      assert.ok(value >= 4.5, `paper on --${field} is ${value.toFixed(2)}:1`);
    }
  });

  test(`${name}: night ink passes AA on the pale field`, () => {
    const value = ratio(palette.night, palette["pink-paper"]);
    assert.ok(value >= 4.5, `night on --pink-paper is ${value.toFixed(2)}:1`);
  });
}

test("the paper reading theme passes AA for text and controls", () => {
  const sheet = readFileSync(new URL("../src/components/ChapterReader.css", import.meta.url), "utf8");
  const block = sheet.match(/\.reader\.reader--paper \{([^}]*)\}/)[1];
  const paper = Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
  );
  assert.ok(ratio(paper.paper, paper.night) >= 4.5, "body text");
  assert.ok(ratio(paper.night, paper["pink-paper"]) >= 4.5, "hovered control");
});
