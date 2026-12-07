// Two drivers behind one interface. No DATABASE_URL -> SQLite file (local, Fly, Render
// with a disk). DATABASE_URL set -> Postgres (Neon, Supabase, Railway, Vercel).
import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const SCHEMA = readFileSync(join(here, "..", "migrations", "schema.sql"), "utf8");
const now = () => new Date().toISOString();

// Queries are written with ? placeholders and rewritten for Postgres.
const toPg = (sql) => { let i = 0; return sql.replace(/\?/g, () => "$" + ++i); };

class Sqlite {
  constructor(file) {
    mkdirSync(dirname(file), { recursive: true });
    const Database = require("better-sqlite3");
    this.db = new Database(file);
    this.db.pragma("journal_mode = WAL");
  }
  async init() { this.db.exec(SCHEMA); }
  async all(sql, p = []) { return this.db.prepare(sql).all(...p); }
  async get(sql, p = []) { return this.db.prepare(sql).get(...p) ?? null; }
  async run(sql, p = []) { this.db.prepare(sql).run(...p); }
  async tx(fn) { const t = this.db.transaction(() => {}); t(); return fn(); }
}

class Postgres {
  constructor(url) {
    const { Pool } = require("pg");
    this.pool = new Pool({
      connectionString: url,
      ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false },
    });
  }
  async init() { await this.pool.query(SCHEMA); }
  async all(sql, p = []) { return (await this.pool.query(toPg(sql), p)).rows; }
  async get(sql, p = []) { return (await this.pool.query(toPg(sql), p)).rows[0] ?? null; }
  async run(sql, p = []) { await this.pool.query(toPg(sql), p); }
  async tx(fn) { return fn(); }
}

export function openDb() {
  const url = process.env.DATABASE_URL;
  return url ? new Postgres(url) : new Sqlite(process.env.SQLITE_PATH || "data/nova.sqlite");
}

export function makeStore(db) {
  return {
    init: () => db.init(),

    async getPlayer(id) { return db.get("SELECT * FROM players WHERE device_id = ?", [id]); },

    async savePlayer(p) {
      const t = now();
      await db.run(
        `INSERT INTO players (device_id,nick,xp,best,points,games,today_date,today_score,
           rarest_name,rarest_pct,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
         ON CONFLICT (device_id) DO UPDATE SET
           nick=excluded.nick, xp=excluded.xp, best=excluded.best, points=excluded.points,
           games=excluded.games, today_date=excluded.today_date, today_score=excluded.today_score,
           rarest_name=excluded.rarest_name, rarest_pct=excluded.rarest_pct, updated_at=excluded.updated_at`,
        [p.device_id, p.nick || "", p.xp | 0, p.best | 0, p.points | 0, p.games | 0,
         p.today_date || "", p.today_score | 0, p.rarest_name || "", p.rarest_pct ?? 100, t, t]
      );
    },

    async setNick(id, nick) {
      const t = now();
      await db.run(
        `INSERT INTO players (device_id,nick,created_at,updated_at) VALUES (?,?,?,?)
         ON CONFLICT (device_id) DO UPDATE SET nick=excluded.nick, updated_at=excluded.updated_at`,
        [id, nick, t, t]
      );
    },

    async addRun(r) {
      await db.run(
        "INSERT INTO runs (id,device_id,mode,pack,day,score,created_at) VALUES (?,?,?,?,?,?,?)",
        [r.id, r.device_id, r.mode, r.pack, r.day, r.score, now()]
      );
    },

    async runsSince(id, isoSince) {
      const row = await db.get(
        "SELECT COUNT(*) AS n FROM runs WHERE device_id = ? AND created_at > ?", [id, isoSince]);
      return Number(row?.n || 0);
    },

    async bumpAnswer(qid, answer) {
      await db.run(
        `INSERT INTO answer_stats (qid,answer,n) VALUES (?,?,1)
         ON CONFLICT (qid,answer) DO UPDATE SET n = answer_stats.n + 1`,
        [qid, answer]
      );
    },

    async allStats() {
      const rows = await db.all("SELECT qid,answer,n FROM answer_stats", []);
      const out = {};
      for (const r of rows) {
        (out[r.qid] ||= { counts: {}, total: 0 });
        out[r.qid].counts[r.answer] = Number(r.n);
        out[r.qid].total += Number(r.n);
      }
      return out;
    },

    async leaderboard(kind, day, limit = 25) {
      return kind === "daily"
        ? db.all(`SELECT device_id,nick,today_score AS score,games FROM players
                  WHERE today_date = ? AND today_score > 0
                  ORDER BY today_score DESC LIMIT ?`, [day, limit])
        : db.all(`SELECT device_id,nick,best AS score,games FROM players
                  WHERE best > 0 ORDER BY best DESC LIMIT ?`, [limit]);
    },

    async createGroup(code, name, owner) {
      await db.run("INSERT INTO groups (code,name,owner_device,created_at) VALUES (?,?,?,?)",
        [code, name, owner, now()]);
      await db.run("INSERT INTO group_members (code,device_id,joined_at) VALUES (?,?,?)",
        [code, owner, now()]);
    },
    async getGroup(code) { return db.get("SELECT * FROM groups WHERE code = ?", [code]); },
    async joinGroup(code, id) {
      await db.run(`INSERT INTO group_members (code,device_id,joined_at) VALUES (?,?,?)
                    ON CONFLICT (code,device_id) DO NOTHING`, [code, id, now()]);
    },
    async groupBoard(code, limit = 50) {
      return db.all(
        `SELECT p.device_id, p.nick, p.best AS score, p.games, p.today_date, p.today_score
         FROM group_members m JOIN players p ON p.device_id = m.device_id
         WHERE m.code = ? ORDER BY p.best DESC LIMIT ?`, [code, limit]);
    },
    async groupsOf(id) {
      return db.all(`SELECT g.code, g.name FROM group_members m JOIN groups g ON g.code = m.code
                     WHERE m.device_id = ? ORDER BY m.joined_at`, [id]);
    },
  };
}
