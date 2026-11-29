import assert from "node:assert/strict";
import { test } from "node:test";
import { jumpKeys, jumpTargets, shortcuts } from "../src/content/navigation.js";

test("jump keys are single lowercase letters and never repeat", () => {
  const keys = jumpTargets.map((target) => target.key);
  assert.equal(new Set(keys).size, keys.length);
  keys.forEach((key) => assert.match(key, /^[a-z]$/));
});

test("jump keys leave the reading and atmosphere keys alone", () => {
  for (const reserved of ["r", "1", "2", "3", "?"]) assert.equal(jumpKeys[reserved], undefined);
});

test("the help dialog lists every jump key", () => {
  const listed = shortcuts.flatMap((shortcut) => shortcut.keys);
  for (const target of jumpTargets) assert.ok(listed.includes(target.key.toUpperCase()));
});
