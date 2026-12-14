#!/usr/bin/env node
// Weekly refresh for AI Money Board. Node 18+ only, no packages.
//   node scripts/refresh.mjs              mark expired entries + check every link
//   node scripts/refresh.mjs --no-links   only mark expired entries
//   node scripts/refresh.mjs --suggest    also pull open AI hackathons from Devpost's public JSON
//                                         into data/suggested.json for a human to review
import { readFile, writeFile } from "node:fs/promises";

const DATA = new URL("../data/opportunities.json", import.meta.url);
const SUGGEST = new URL("../data/suggested.json", import.meta.url);
const args = new Set(process.argv.slice(2));
const today = process.env.TODAY || new Date().toISOString().slice(0, 10); // TODAY=YYYY-MM-DD to test
const UA = "Mozilla/5.0 (compatible; AIMoneyBoardLinkCheck/1.0; +https://github.com)";

const data = JSON.parse(await readFile(DATA, "utf8"));
const items = data.opportunities;

// 1. Expire anything whose deadline date is before today (UTC). Entries are kept, not deleted.
let expired = 0;
for (const o of items) {
  if (o.deadline && o.deadline < today && o.status !== "expired") { o.status = "expired"; expired++; }
}

// 2. Link check. 200-399 after redirects = ok. 401/403/429 and bot walls = "blocked" (not counted as broken,
//    many sites refuse robots). Anything else (404, 410, 5xx, network error) = broken and shown on the card.
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 20000);
      const r = await fetch(url, { method, redirect: "follow", signal: ctrl.signal, headers: { "user-agent": UA, accept: "text/html,application/json;q=0.9,*/*;q=0.8" } });
      clearTimeout(t);
      if (r.ok) return { code: r.status, verdict: "ok" };
      if (method === "HEAD" && [403, 405, 400, 404, 501].includes(r.status)) continue; // some servers reject HEAD
      if ([401, 403, 429, 503].includes(r.status)) return { code: r.status, verdict: "blocked" };
      return { code: r.status, verdict: "broken" };
    } catch (e) {
      if (method === "GET") return { code: 0, verdict: "broken", error: String(e.message || e) };
    }
  }
  return { code: 0, verdict: "broken" };
}

const report = { ok: 0, blocked: [], broken: [] };
if (!args.has("--no-links")) {
  const open = items.filter((o) => o.status !== "expired");
  for (let i = 0; i < open.length; i += 6) {
    await Promise.all(open.slice(i, i + 6).map(async (o) => {
      const r = await check(o.url);
      o.link_checked = today;
      o.link_status = r.code;
      if (r.verdict === "ok") { o.link_ok = true; report.ok++; }
      else if (r.verdict === "blocked") { delete o.link_ok; report.blocked.push(o.id + " (" + r.code + ")"); }
      else { o.link_ok = false; report.broken.push(o.id + " (" + (r.code || r.error) + ")"); }
    }));
  }
}

// 3. Optional: suggestions from Devpost's public, key-free hackathon JSON (AI theme, open, by deadline).
let suggested = 0;
if (args.has("--suggest")) {
  const known = new Set(items.map((o) => o.url.replace(/\/$/, "")));
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const url = "https://devpost.com/api/hackathons?status[]=open&themes[]=Machine%20Learning%2FAI&order_by=deadline&page=" + page;
    try {
      const r = await fetch(url, { headers: { "user-agent": UA, accept: "application/json" } });
      if (!r.ok) break;
      const j = await r.json();
      if (!j.hackathons || !j.hackathons.length) break;
      for (const h of j.hackathons) {
        const u = String(h.url || "").replace(/\/$/, "");
        if (!u || known.has(u) || h.invite_only) continue;
        out.push({
          title: h.title, organiser: h.organization_name || "", url: h.url + (h.url.endsWith("/") ? "" : "/"),
          payout: String(h.prize_amount || "").replace(/<[^>]+>/g, "").trim(), dates: h.submission_period_dates,
          location: h.displayed_location && h.displayed_location.location, themes: (h.themes || []).map((t) => t.name),
          source: "Devpost API", found: today
        });
      }
    } catch (e) { console.log("Devpost fetch failed:", e.message); break; }
  }
  suggested = out.length;
  await writeFile(SUGGEST, JSON.stringify({ generated: today, note: "Unreviewed. Check each official page, then copy into opportunities.json by hand.", items: out }, null, 1) + "\n");
}

data.updated = today;
await writeFile(DATA, JSON.stringify(data, null, 1) + "\n");

const openCount = items.filter((o) => o.status !== "expired").length;
const lines = [
  "## Weekly refresh " + today,
  "- Open entries: " + openCount + " (newly expired this run: " + expired + ")",
  args.has("--no-links") ? "- Link check skipped" : "- Links OK: " + report.ok + ", blocked bots: " + report.blocked.length + ", broken: " + report.broken.length,
  ...report.broken.map((b) => "  - BROKEN " + b),
  ...report.blocked.map((b) => "  - blocked " + b),
  args.has("--suggest") ? "- New Devpost suggestions to review: " + suggested + " (data/suggested.json)" : ""
].filter(Boolean);
console.log(lines.join("\n"));
if (process.env.GITHUB_STEP_SUMMARY) await writeFile(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n", { flag: "a" });
