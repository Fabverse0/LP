import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

function walk(folder, extensions) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return walk(path, extensions);
    return extensions.some((extension) => name.endsWith(extension)) ? [path] : [];
  });
}

test("no em dash appears in text the page shows", () => {
  const files = [
    join(root, "index.html"),
    join(root, "public", "site.webmanifest"),
    ...walk(join(root, "src"), [".js", ".jsx", ".css"]),
  ];
  for (const file of files) {
    assert.ok(!readFileSync(file, "utf8").includes("—"), `em dash in ${file}`);
  }
});
