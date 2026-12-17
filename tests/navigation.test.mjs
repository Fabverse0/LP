import assert from "node:assert/strict";
import { test } from "node:test";
import { jumpKeys, jumpTargets, shortcuts } from "../src/content/navigation.js";

test("jump keys are single lowercase letters and never repeat", () => {
  const keys = jumpTargets.map((target) => target.key);
  assert.equal(new Set(keys).size, keys.length);
  keys.forEach((key) => assert.match(key, /^[a-z]$/));
});

test("jump keys leave the reading and atmosphere keys alone", () => {
  for (const reserved of ["r", "1", "2", "3", "?", "m"]) assert.equal(jumpKeys[reserved], undefined);
});

test("the help dialog lists every jump key", () => {
  const listed = shortcuts.flatMap((shortcut) => shortcut.keys);
  for (const target of jumpTargets) assert.ok(listed.includes(target.key.toUpperCase()));
});

test("every jump key lands on an element the page renders", async () => {
  const { readdirSync, readFileSync } = await import("node:fs");
  const folder = new URL("../src/components/", import.meta.url);
  const sources = [readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8")];
  for (const name of readdirSync(folder)) {
    if (name.endsWith(".jsx")) sources.push(readFileSync(new URL(name, folder), "utf8"));
  }
  const text = sources.join("\n");
  for (const target of jumpTargets) {
    assert.ok(text.includes(`id="${target.id}"`), `no element with id ${target.id}`);
  }
});

test("the help dialog lists each shortcut once, with a label", () => {
  const entries = shortcuts.map((shortcut) => `${shortcut.keys.join("+")}:${shortcut.label}`);
  assert.equal(new Set(entries).size, entries.length);
  for (const shortcut of shortcuts) assert.ok(shortcut.label && shortcut.keys.length > 0);
});

test("the sound key is listed for the help dialog", () => {
  const entry = shortcuts.find((shortcut) => shortcut.keys.includes("M"));
  assert.ok(entry, "no entry for M");
  assert.match(entry.label, /suara/i);
});

test("the sound button names the same key the help dialog lists", async () => {
  const { readFileSync } = await import("node:fs");
  const source = readFileSync(new URL("../src/components/AmbientSound.jsx", import.meta.url), "utf8");
  const key = shortcuts.find((shortcut) => /suara/i.test(shortcut.label)).keys[0];
  assert.ok(source.includes(`aria-keyshortcuts="${key}"`));
  assert.ok(source.includes(`(${key})`));
});
