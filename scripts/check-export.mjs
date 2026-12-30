import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

// existsSync alone accepts the wrong case on most Macs.
function checkPath(path) {
  let dir = "out";
  for (const part of path.split("/").filter(Boolean)) {
    assert(readdirSync(dir).includes(part), `Missing exact export path: ${dir}/${part}`);
    dir = join(dir, part);
  }
}

const home = readFileSync("out/index.html", "utf8");
const routes = [...home.matchAll(/href="(\/projects\/[^"]+\/)"/g)];
assert(routes.length, "No project links found in the exported homepage");
for (const [, route] of routes) {
  checkPath(route + "index.html");
  checkPath(route + "index.txt");
}
console.log(`Verified ${routes.length} exported project routes`);
