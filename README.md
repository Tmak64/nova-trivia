# Nova

Rare-answer trivia. Every question has dozens of right answers and almost everybody
reaches for the same few — so common answers score almost nothing and obscure ones
score up to 305.

**46 questions, 2,456 accepted answers, 8 themed packs.**

## How scoring works

Each accepted answer carries a percentage: how many players are expected to give it.
Points come from that percentage alone:

```
magnitude = 1 + 3.2 · log10(100 / pct)      clamped to 1..15
points    = round(1.6 · magnitude²)
```

So a 20% answer pays about 17 points and a 0.05% answer pays about 214.

Percentages start as hand-written estimates and move toward **measured reality** as
people play. Once a question has 20+ recorded answers the displayed percentage is a
blend of the estimate and the observed frequency, weighted by sample size, and the
estimate is fully replaced at 300 answers. A percentage shown as `live` is measured.

## Anti-cheat

The browser never submits a score. It submits the **answers** it gave, and
`POST /api/run` recomputes the score server-side from the catalogue. The server also
rejects the same question twice in one run and rate-limits per device and per IP.
A tampered client can lie about what it answered, but not about what an answer is worth.

## Running it

```bash
npm install
npm start           # http://localhost:3000
```

With no `DATABASE_URL` it uses a SQLite file at `data/nova.sqlite` — no setup at all.
Set `DATABASE_URL` to a Postgres connection string on a host without a persistent disk
(Neon, Supabase, Railway, Vercel Postgres). The schema is applied automatically on boot
and is identical on both engines.

| Variable        | Default              | Meaning                                        |
| --------------- | -------------------- | ---------------------------------------------- |
| `PORT`          | `3000`               | Port to listen on                               |
| `DATABASE_URL`  | *(unset)*            | Postgres URL; unset means SQLite                |
| `SQLITE_PATH`   | `data/nova.sqlite`   | Where the SQLite file lives                     |
| `CORS_ORIGINS`  | *(unset)*            | Comma-separated origins allowed to call the API |

## Deploying

**Render (free)** — `render.yaml` is a Blueprint: it creates a free web service plus a
free Postgres database and wires `DATABASE_URL` between them. In Render, choose
**New → Blueprint**, pick this repo, Apply. Note that free web services have an
ephemeral filesystem (so Postgres, not SQLite) and spin down after 15 minutes idle,
meaning the first visitor after a quiet spell waits about a minute.

**Railway / Fly** — point at this repo; build `npm install`, start `npm start`. Both
support volumes, so you can keep SQLite instead by mounting one and setting
`SQLITE_PATH` to a file inside it.

**Docker** — `docker build -t nova . && docker run -p 3000:3000 -v nova-data:/app/data nova`

**Vercel / Netlify** — these do not keep a disk, so set `DATABASE_URL` to a hosted
Postgres and deploy as a Node server.

## Players

No login. Each browser gets a random device id in `localStorage`, and a nickname that
can be changed any time. Scores follow the device, so clearing site data starts a new
player. That is the deliberate trade: no sign-up wall, at the cost of cross-device
progress.

## API

| Method | Path                      | Purpose                                          |
| ------ | ------------------------- | ------------------------------------------------ |
| `GET`  | `/api/bootstrap?deviceId` | Live rarity data, this player, their groups       |
| `POST` | `/api/run`                | Submit answers; server scores and stores the run  |
| `POST` | `/api/nick`               | Set a nickname                                    |
| `GET`  | `/api/leaderboard?kind=`  | `daily` or `best`, top 25                         |
| `POST` | `/api/group`              | Create a group, returns a 6-character code        |
| `POST` | `/api/group/join`         | Join by code                                      |
| `GET`  | `/api/group/:code`        | That group's board                                |
| `GET`  | `/api/health`             | Liveness                                          |

## Layout

```
server.js            API + static hosting
lib/catalogue.js     loads public/data.js so client and server share one catalogue
lib/score.js         scoring and the rarity blend (the authority)
lib/db.js            SQLite and Postgres behind one interface
migrations/schema.sql
public/index.html    markup and styles
public/app.js        game; talks to REST here, or to the Claude artifact database when embedded
public/data.js       the catalogue
```

`public/app.js` detects its backend at runtime, so the same frontend runs both as this
self-hosted site and as a Claude artifact.

## Adding questions

Append to `public/data.js`:

```js
{p:"science", c:"Astronomy", q:"Name a constellation.", a:[
  ["Orion", 20], ["Lacerta", 0.3], ["Caelum", 0.15, "alias|another alias"]
]}
```

`p` must be one of the pack ids in `PACKS`. The second number is the percentage of
players expected to give that answer — it only seeds the estimate, since real play
overwrites it. Server and client both pick the change up on restart.
