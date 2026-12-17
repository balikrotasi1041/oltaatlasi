// Only these sources had confirmed wp-config backup probes in the 17 December report.
// A fresh matching probe is required. Cached decisions are local to a Cloudflare location.
const WATCH = new Map([
  ["195.178.110.242", "a"],
  ["35.195.59.238", "b"],
]);
const START = Date.parse("2026-12-17T19:45:00Z");
const DAY = 86_400_000;
const WATCH_END = START + 3 * DAY;

const securityQuery = `query RepeatProbes($zoneTag: string, $filter: FirewallEventsAdaptiveFilter_InputObject) {
  viewer { zones(filter: { zoneTag: $zoneTag }) {
    firewallEventsAdaptive(filter: $filter, limit: 100, orderBy: [datetime_ASC]) {
      action clientIp clientRequestPath datetime
    }
  } }
}`;

export const isConfigProbe = (path) => /^\/wp-config\.php/i.test(path);

const remember = async (cache, key, until) => {
  const seconds = Math.ceil((until - Date.now()) / 1000);
  if (seconds < 1) return;
  await cache.put(key, new Response(String(until), {
    headers: { "Cache-Control": "max-age=" + Math.min(seconds, 86400) },
  }));
};

// A managed WAF block happens before the Worker. Only check for those events for
// a watched source. No analytics calls on the normal public traffic path.
async function checkFirewall(cache, key, env, ip, now) {
  const token = env.CLOUDFLARE_ANALYTICS_TOKEN;
  const zoneTag = env.CLOUDFLARE_ZONE_ID;
  if (!token || !zoneTag) return;
  const checked = new Request(key.url + "/checked");
  if (await cache.match(checked)) return;
  await remember(cache, checked, now + 300_000);
  const filter = {
    clientIp: ip, action: "block",
    datetime_geq: new Date(Math.max(START, now - DAY)).toISOString(),
    datetime_lt: new Date(Math.min(now, WATCH_END)).toISOString(),
  };
  const response = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST", headers: { Authorization: "Bearer " + token, "content-type": "application/json" },
    body: JSON.stringify({ query: securityQuery, variables: { zoneTag, filter } }),
  });
  const payload = await response.json();
  const events = payload.data?.viewer?.zones?.[0]?.firewallEventsAdaptive;
  if (!response.ok || payload.errors?.length || !Array.isArray(events)) {
    console.warn({ event: "incident-check-unavailable" });
    return;
  }
  for (const event of events) {
    if (event.clientIp !== ip || event.action !== "block" || !isConfigProbe(event.clientRequestPath)) continue;
    const at = Date.parse(event.datetime);
    if (at >= START && at < WATCH_END && at <= now && at + DAY > now) {
      await remember(cache, key, at + DAY);
      return;
    }
  }
}

export async function incidentBlock(ip, path, env, ctx, now = Date.now()) {
  const slot = WATCH.get(ip);
  if (!slot || now < START || now >= WATCH_END + DAY) return false;
  const repeat = now < WATCH_END && isConfigProbe(path);
  try {
    const cache = await caches.open("olta-incident-20261217");
    const key = new Request("https://oltaatlasi.com/__incident/20261217/" + slot);
    const prior = await cache.match(key);
    const until = prior ? Number(await prior.text()) : 0;
    if (until > now && until <= now + DAY) return true;
    if (repeat) {
      await remember(cache, key, now + DAY);
      console.log({ event: "incident-block", expiresAt: new Date(now + DAY).toISOString() });
      return true;
    }
    if (ctx?.waitUntil) {
      ctx.waitUntil(checkFirewall(cache, key, env, ip, now).catch(() => {
        console.warn({ event: "incident-check-unavailable" });
      }));
    }
  } catch {
    console.warn({ event: "incident-cache-unavailable" });
  }
  return repeat;
}
