import assert from "node:assert/strict";
import test from "node:test";

const routes = ["/", "/aether", "/verdant", "/kinetic", "/nocturne", "/playform", "/abyss", "/chronos", "/neon-drift", "/paper-moon", "/signal-noise", "/guide"];

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

test("server-renders every exhibition route", async () => {
  const worker = await getWorker();
  for (const route of routes) {
    const response = await worker.fetch(new Request(`http://localhost${route}`, { headers: { accept: "text/html" } }), env, ctx);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, route);
    const html = await response.text();
    assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i, route);
  }
});

test("ships the lobby, ten worlds and guide content", async () => {
  const worker = await getWorker();
  const lobby = await (await worker.fetch(new Request("http://localhost/"), env, ctx)).text();
  assert.match(lobby, /Ten worlds/);
  assert.match(lobby, /Signal \/ Noise/);
  const guide = await (await worker.fetch(new Request("http://localhost/guide"), env, ctx)).text();
  assert.match(guide, /THREE REFINEMENT PASSES/);
  assert.match(guide, /How the/);
});
