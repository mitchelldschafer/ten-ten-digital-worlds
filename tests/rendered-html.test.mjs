import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("defines all ten exhibition worlds and the guide", async () => {
  const [data, lobby, guide] = await Promise.all([
    readFile(new URL("components/experience-data.ts", root), "utf8"),
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/guide/page.tsx", root), "utf8"),
  ]);

  const slugs = [
    "aether", "verdant", "kinetic", "nocturne", "playform",
    "abyss", "chronos", "neon-drift", "paper-moon", "signal-noise",
  ];

  for (const slug of slugs) {
    assert.match(data + lobby + guide, new RegExp(slug.replace("-", "[-\\\"]?")), slug);
  }
  assert.match(guide, /THREE REFINEMENT PASSES/);
  assert.match(lobby, /Ten worlds/);
});

test("uses the native Next.js build required by Vercel", async () => {
  const packageJson = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
  assert.equal(packageJson.scripts.build, "next build");
  assert.equal(packageJson.scripts.dev, "next dev");
  assert.equal(packageJson.engines.node, "22.x");
  assert.equal(packageJson.dependencies.vinext, undefined);
});
