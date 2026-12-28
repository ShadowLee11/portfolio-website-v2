import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "fs";
const src = readFileSync(new URL("../data/projects.ts", import.meta.url), "utf8");
test("18 projects listed", () => {
  const names = [...src.matchAll(/name:"([a-z0-9-]+)"/g)].map(m=>m[1]);
  assert.equal(names.length, 18);
  assert.equal(new Set(names).size, 18);
  assert.ok(names.includes("redis-from-scratch"));
});
test("3 featured flagships", () => assert.equal([...src.matchAll(/featured:true/g)].length, 3));
