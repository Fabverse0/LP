import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { jumpTargets, navLinks } from "../src/content/navigation.js";

const source = ["src", "src/components"]
  .flatMap((folder) =>
    readdirSync(new URL(`../${folder}`, import.meta.url))
      .filter((name) => name.endsWith(".jsx"))
      .map((name) => readFileSync(new URL(`../${folder}/${name}`, import.meta.url), "utf8")),
  )
  .join("\n");

test("every navigation link and jump key points at a section that exists", () => {
  const ids = [
    ...navLinks.map((link) => link.href.slice(1)),
    ...jumpTargets.map((target) => target.id),
  ];
  for (const id of ids) assert.ok(source.includes(`id="${id}"`), `no element with id "${id}"`);
});
