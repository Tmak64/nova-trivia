import express from "express";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { openDb, makeStore } from "./db.js";
import { questionById, norm, packIds, BANK } from "./catalogue.js";
import { scoreAnswer } from "./score.js";

const here = dirname(fileURLToPath(import.meta.url));
const app = express();
const store = makeStore(openDb());
await store.init();

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

const ORIGINS = (process.env.CORS_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
app.use((req, res, next) => {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) {
    res.setHeader("Access-Control-Allow-Origin", o);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "content-type");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

/* ---- small in-memory rate limiter (per IP, resets hourly) ---- */
const hits = new Map();
setInterval(() => hits.clear(), 60 * 60 * 1000).unref?.();
const limit = (max) => (req, res, next) => {
  const k = req.ip + ":" + req.path;
  const n = (hits.get(k) || 0) + 1;
  hits.set(k, n);
  if (n > max) return res.status(429).json({ error: "Too many requests, slow down." });
  next();
};

const today = () => new Date().toISOString().slice(0, 10);
const cleanId = (v) => (typeof v === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(v) ? v : null);
const cleanNick = (v) => String(v ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 16);
const asRow = (r) => ({ id: r.device_id, nick: r.nick || "", score: Number(r.score) || 0, games: Number(r.games) || 0 });

/* ---- bootstrap: live rarity + this device's player record ---- */
app.get("/api/bootstrap", limit(600), async (req, res) => {
  const id = cleanId(req.query.deviceId);
  const [stats, player, groups] = await Promise.all([
    store.allStats(),
    id ? store.getPlayer(id) : null,
    id ? store.groupsOf(id) : [],
  ]);
  res.json({ ok: true, day: today(), stats, groups, questions: BANK.length,
    player: player ? {
      nick: player.nick, xp: player.xp, best: player.best, points: player.points,
      games: player.games, todayDate: player.today_date, todayScore: player.today_score,
      rarest: player.rarest_name ? { name: player.rarest_name, pct: player.rarest_pct } : null,
    } : null });
});

/* ---- submit a run. The client sends ANSWERS, never a score. ---- */
app.post("/api/run", limit(400), async (req, res) => {
  const b = req.body || {};
  const id = cleanId(b.deviceId);
  if (!id) return res.status(400).json({ error: "Bad device id." });
  if (await store.runsSince(id, new Date(Date.now() - 3600e3).toISOString()) > 40)
    return res.status(429).json({ error: "That is a lot of games in an hour. Try again later." });

  const answers = Array.isArray(b.answers) ? b.answers.slice(0, 10) : [];
  const mode = ["daily", "run", "practice"].includes(b.mode) ? b.mode : "run";
  const pack = packIds.has(b.pack) ? b.pack : "all";
  const stats = await store.allStats();

  let total = 0;
  const breakdown = [];
  const seen = new Set();
  for (const a of answers) {
    const qid = String(a?.qid ?? "");
    const entry = questionById(qid);
    if (!entry || seen.has(qid)) { breakdown.push({ qid, pts: 0, rejected: true }); continue; }
    seen.add(qid);
    const canonical = entry.byKey.get(norm(a?.answer ?? ""));
    if (!canonical) { breakdown.push({ qid, pts: 0, miss: true }); continue; }
    const s = stats[qid] || { counts: {}, total: 0 };
    const r = scoreAnswer(entry.base.get(canonical), s.counts[canonical] || 0, s.total);
    total += r.pts;
    breakdown.push({ qid, name: canonical, pct: r.pct, mag: r.mag, pts: r.pts, tier: r.tier, live: r.live });
  }

  for (const row of breakdown) if (row.name) await store.bumpAnswer(row.qid, row.name);

  const prev = (await store.getPlayer(id)) || {
    device_id: id, nick: "", xp: 0, best: 0, points: 0, games: 0,
    today_date: "", today_score: 0, rarest_name: "", rarest_pct: 100,
  };
  const nick = b.nick !== undefined ? cleanNick(b.nick) : prev.nick;
  const scored = breakdown.filter((r) => r.pts > 0);
  const rarest = scored.slice().sort((x, y) => x.pct - y.pct)[0];
  const counted = mode !== "practice";
  const day = today();
  const player = {
    device_id: id,
    nick,
    xp: prev.xp + total,
    points: prev.points + total,
    games: prev.games + (counted ? 1 : 0),
    best: counted ? Math.max(prev.best, total) : prev.best,
    today_date: counted ? day : prev.today_date,
    today_score: counted ? (prev.today_date === day ? Math.max(prev.today_score, total) : total) : prev.today_score,
    rarest_name: rarest && rarest.pct < prev.rarest_pct ? rarest.name : prev.rarest_name,
    rarest_pct: rarest && rarest.pct < prev.rarest_pct ? rarest.pct : prev.rarest_pct,
  };
  await store.savePlayer(player);
  if (counted) await store.addRun({ id: randomUUID(), device_id: id, mode, pack, day, score: total });

  res.json({ ok: true, score: total, breakdown,
    player: { nick: player.nick, xp: player.xp, best: player.best, points: player.points,
      games: player.games, todayDate: player.today_date, todayScore: player.today_score,
      rarest: player.rarest_name ? { name: player.rarest_name, pct: player.rarest_pct } : null } });
});

app.post("/api/nick", limit(200), async (req, res) => {
  const id = cleanId(req.body?.deviceId);
  if (!id) return res.status(400).json({ error: "Bad device id." });
  await store.setNick(id, cleanNick(req.body?.nick));
  res.json({ ok: true });
});

app.get("/api/leaderboard", limit(1200), async (req, res) => {
  const kind = req.query.kind === "daily" ? "daily" : "best";
  const rows = await store.leaderboard(kind, today(), 25);
  res.json({ ok: true, kind, day: today(), rows: rows.map(asRow) });
});

const CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const mkCode = () => Array.from({ length: 6 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join("");

app.post("/api/group", limit(60), async (req, res) => {
  const id = cleanId(req.body?.deviceId);
  const name = cleanNick(req.body?.name).slice(0, 24);
  if (!id || !name) return res.status(400).json({ error: "Need a device id and a group name." });
  let code;
  for (let i = 0; i < 6; i++) { const c = mkCode(); if (!(await store.getGroup(c))) { code = c; break; } }
  if (!code) return res.status(503).json({ error: "Could not allocate a code, try again." });
  await store.createGroup(code, name, id);
  res.json({ ok: true, code, name });
});

app.post("/api/group/join", limit(200), async (req, res) => {
  const id = cleanId(req.body?.deviceId);
  const code = String(req.body?.code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  if (!id || !code) return res.status(400).json({ error: "Need a device id and a code." });
  const g = await store.getGroup(code);
  if (!g) return res.status(404).json({ error: "No group with that code." });
  await store.joinGroup(code, id);
  res.json({ ok: true, code, name: g.name });
});

app.get("/api/group/:code", limit(600), async (req, res) => {
  const code = String(req.params.code).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  const g = await store.getGroup(code);
  if (!g) return res.status(404).json({ error: "No group with that code." });
  const rows = await store.groupBoard(code);
  res.json({ ok: true, code, name: g.name,
    rows: rows.map((r) => ({ ...asRow(r), today: r.today_date === today() ? Number(r.today_score) : null })) });
});

app.get("/api/health", (_req, res) => res.json({ ok: true, questions: BANK.length }));

// Everything lives at the repo root, so serve the browser files by name rather
// than exposing the directory (which would publish server.js and friends).
const SERVE = { "/": ["index.html", "text/html; charset=utf-8"],
                "/index.html": ["index.html", "text/html; charset=utf-8"],
                "/app.js": ["app.js", "text/javascript; charset=utf-8"],
                "/data.js": ["data.js", "text/javascript; charset=utf-8"] };
app.get(Object.keys(SERVE), (req, res) => {
  const [file, type] = SERVE[req.path];
  res.type(type).sendFile(join(here, file), { maxAge: "1h" });
});
app.use((_req, res) => res.status(404).json({ error: "Not found." }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error." });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Nova listening on http://localhost:${port}`));
