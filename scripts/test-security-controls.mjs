import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { incidentBlock } from "../worker/incident-guard.js";

// The deploy job also runs validation before generating the index policy.
const generated = new URL("../worker/index-policy-routes.js", import.meta.url);
const stub = existsSync(generated) ? null : registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "./index-policy-routes.js") {
      return { url: "data:text/javascript,export const NOINDEX_PATHS = new Set()", shortCircuit: true };
    }
    return next(specifier, context);
  },
});
const { default: gate } = await import("../worker/security-gate.js");
stub?.deregister();

const ordinaryIp = "192.0.2.12";
const watched = "195.178.110.242";
const watched2 = "35.195.59.238";
const basic = "Basic " + Buffer.from("admin:local-test").toString("base64");
const blocked = { limit: async () => ({ success: false }) };
const normal = {
  ASSETS: { fetch: async () => new Response("public page") },
  ADMIN_USERNAME: "admin", ADMIN_PASSWORD: "local-test",
};
const analytics = { CLOUDFLARE_ANALYTICS_TOKEN: "test", CLOUDFLARE_ZONE_ID: "test" };

function run(path, options = {}, bindings = {}, ctx = {}) {
  const request = new Request("https://oltaatlasi.com" + path, {
    method: options.method || "GET",
    headers: { "CF-Connecting-IP": options.ip || ordinaryIp, ...options.headers },
  });
  if (options.verified !== undefined) request.cf = { botManagement: { verifiedBot: options.verified } };
  return gate.fetch(request, { ...normal, ...bindings }, ctx);
}

function useIncidentCache(t) {
  const now = Date.parse("2026-12-17T21:00:00Z");
  t.mock.method(Date, "now", () => now);
  const saved = new Map();
  const original = globalThis.caches;
  t.after(() => { globalThis.caches = original; });
  globalThis.caches = { open: async () => ({
    async match(key) { return saved.get(key.url)?.clone(); },
    async put(key, value) { saved.set(key.url, value.clone()); },
  }) };
  return now;
}

test("content, contact, sitemap and robots stay available", async () => {
  for (const path of ["/", "/meralar/", "/iller/kocaeli/", "/iletisim/", "/sitemap-index.xml", "/sitemap-images.xml", "/robots.txt"]) {
    const result = await run(path);
    assert.equal(result.status, 200);
    assert.equal(result.headers.get("x-frame-options"), "DENY");
  }
  const robots = readFileSync("public/robots.txt", "utf8");
  assert.match(robots, /User-agent: RiverBot\nDisallow: \/\n/);
  assert.match(robots, /User-agent: \*\nAllow: \/\nDisallow: \/admin\//);
  assert.doesNotMatch(robots, /User-agent: (Googlebot|Bingbot|OAI-SearchBot)\nDisallow: \//i);
});

test("config denials are not cached and include normalized backup names", async () => {
  for (const path of ["/wp-config.php", "/wp-config.php.swp", "/WP-CONFIG.PHP~", "/wp-config%2Ephp.bak"]) {
    const result = await run(path, { verified: true });
    assert.equal(result.status, 403);
    assert.equal(result.headers.get("cache-control"), "private, no-store");
    assert.equal(await result.text(), "");
  }
  assert.equal((await run("/.env")).status, 404);
  assert.equal((await run("/.env", {}, { SUSPICIOUS_RATE_LIMITER: blocked })).status, 429);
});

test("only the verified search agent can skip the contact limiter", async () => {
  const headers = { "User-Agent": "Googlebot", "X-Verified-Bot": "true" };
  const env = { CONTACT_RATE_LIMITER: blocked, WEATHER_RATE_LIMITER: blocked };
  for (const path of ["/iletisim/", "/iletisim", "/iletisim/index.html"]) {
    const limited = await run(path, { headers }, env);
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get("retry-after"), "60");
    assert.equal(limited.headers.get("x-olta-rate-limit"), "contact-page");
    assert.equal((await run(path, { headers, verified: true }, env)).status, 200);
  }
  assert.equal((await run("/iletisim/", { verified: true, headers: { "User-Agent": "RiverBot/1.0" } }, env)).status, 429);
  assert.equal((await run("/api/weather", { headers, verified: true }, env)).status, 429);
  assert.equal((await run("/", { headers }, env)).status, 200);
});

test("administrative limits apply before auth and never exempt a bot", async () => {
  const headers = { Authorization: basic };
  for (const path of ["/admin", "/admin/dashboard/", "/admin/api/traffic-diagnostics"]) {
    const denied = await run(path, { verified: true });
    assert.equal(denied.status, 401);
    assert.match(denied.headers.get("www-authenticate"), /^Basic/);
    assert.equal(denied.headers.get("cache-control"), "private, no-store");
    assert.equal((await run(path, { headers }, { ADMIN_RATE_LIMITER: blocked })).status, 429);
    assert.equal((await run(path, { headers }, { ADMIN_PASSWORD: "" })).status, 503);
  }
  assert.equal((await run("/admin/dashboard/", { headers })).status, 200);
  assert.equal((await run("/", {}, { ADMIN_RATE_LIMITER: blocked })).status, 200);
});

test("no preemptive ban, separate IPs, automatic expiry, no extension on hits", async (t) => {
  const now = useIncidentCache(t);
  const day = 86_400_000;
  assert.equal((await run("/", { ip: watched })).status, 200);
  assert.equal((await run("/wp-config.php.old", { ip: watched })).status, 403);
  assert.equal((await run("/", { ip: watched })).status, 403);
  assert.equal((await run("/", { ip: watched, verified: true })).status, 200);
  assert.equal((await run("/", { ip: watched2 })).status, 200);
  assert.equal(await incidentBlock(watched, "/", {}, {}, now + day - 1), true);
  assert.equal(await incidentBlock(watched, "/", {}, {}, now + day), false);
  assert.equal(await incidentBlock(watched2, "/wp-config.php", {}, {}, now + 4 * day), false);
  assert.equal((await run("/wp-config.php", { ip: ordinaryIp })).status, 403);
  assert.equal((await run("/", { ip: ordinaryIp })).status, 200);
});

test("a fresh matching WAF event alone can trigger the 24-hour decision", async (t) => {
  const now = useIncidentCache(t);
  const pending = [];
  const ctx = { waitUntil: (work) => pending.push(work) };
  const event = { action: "block", clientIp: watched2, clientRequestPath: "/wp-config.php.swp", datetime: new Date(now - 60_000).toISOString() };
  t.mock.method(globalThis, "fetch", async (_, init) => {
    const { variables } = JSON.parse(init.body);
    assert.equal(variables.filter.clientIp, watched2);
    const firewallEventsAdaptive = [{ ...event, clientIp: watched }, { ...event, clientRequestPath: "/" }, event];
    return Response.json({ data: { viewer: { zones: [{ firewallEventsAdaptive }] } } });
  });
  await run("/", { ip: watched2 }, analytics, ctx);
  await Promise.all(pending);
  assert.equal((await run("/", { ip: watched2 })).status, 403);
  assert.equal((await run("/", { ip: watched })).status, 200);
  assert.equal(await incidentBlock(watched2, "/", {}, {}, now + 86_400_000 - 60_000), false);
});

async function diagnostics(t, days, failAt = -1, capAt = -1) {
  const periods = [];
  const traffic = [];
  t.mock.method(globalThis, "fetch", async (_, init) => {
    const { query, variables: v } = JSON.parse(init.body);
    const result = (zone) => Response.json({ data: { viewer: { zones: [zone] } } });
    if (query.includes("query TrafficDiagnostics")) {
      traffic.push([v.start, v.end]);
      assert.match(query, /edgeResponseStatus: 429/);
      return result({
        statuses: [{ count: 3, dimensions: { edgeResponseStatus: 429 } }],
        rateLimited: [{ count: 3, dimensions: { clientRequestPath: "/iletisim/" } }],
      });
    }
    const i = periods.length;
    periods.push([v.filter.datetime_geq, v.filter.datetime_lt]);
    if (i === failAt) return Response.json({ errors: [{ message: "partial" }] });
    const event = { datetime: v.filter.datetime_geq, action: "block", clientIp: ordinaryIp, clientRequestPath: "/", clientRequestQuery: "private" };
    return result({ firewallEventsAdaptive: Array(i === capAt ? 500 : 1).fill(event) });
  });
  const response = await run("/admin/api/traffic-diagnostics?days=" + days, { headers: { Authorization: basic } }, analytics);
  assert.equal(response.status, 200);
  assert.deepEqual(traffic, periods);
  assert.equal(periods.length, days);
  periods.forEach(([start, end], i) => {
    assert.equal(Date.parse(end) - Date.parse(start), 86_400_000);
    if (i) assert.equal(start, periods[i - 1][1]);
  });
  return response.json();
}

test("all seven days are aggregated, ordered newest first, without query strings", async (t) => {
  const data = await diagnostics(t, 7);
  assert.equal(data.security.eventCount, 7);
  assert.equal(data.security.covered, 7);
  assert.equal(data.security.topIps[0].requests, 7);
  assert.equal(data.security.topIps[0].ip, ordinaryIp);
  assert.ok(data.security.recentEvents[0].datetime > data.security.recentEvents[6].datetime);
  assert.equal("query" in data.security.recentEvents[0], false);
  assert.equal(data.traffic.summary.limitedRequests, 21);
  assert.deepEqual(data.traffic.rateLimitedPaths, [{ path: "/iletisim/", requests: 21 }]);
});
test("partial and capped days are visible", async (t) => {
  const data = await diagnostics(t, 7, 3, 5);
  assert.equal(data.security.covered, 6);
  assert.equal(data.security.missing.length, 1);
  assert.equal(data.security.capped.length, 1);
  assert.equal(data.security.eventCount, 505);
});
test("unavailable security data does not suppress HTTP data", async (t) => {
  const data = await diagnostics(t, 1, 0);
  assert.equal(data.security.available, false);
  assert.equal(data.traffic.summary.limitedRequests, 3);
});
