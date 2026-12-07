// End-to-end smoke test against a running server.
const BASE = process.env.BASE || "http://localhost:3100";
const post = (p, b) => fetch(BASE + p, { method: "POST",
  headers: { "content-type": "application/json" }, body: JSON.stringify(b) }).then(r => r.json());
const get = (p) => fetch(BASE + p).then(r => r.json());

const run = async () => {
  console.log("1. normalisation (case, padding, alias)");
  const r1 = await post("/api/run", {
    deviceId: "testdevice000003", nick: "Kemal", mode: "run",
    answers: [
      { qid: "q10", answer: "KAKAPO" },
      { qid: "q1", answer: "  czech republic  " },
      { qid: "q30", answer: "unreal engine" },
    ],
  });
  console.log("   score", r1.score);
  for (const b of r1.breakdown)
    console.log("   ", b.qid, "->", b.name ?? "MISS", b.pts, b.tier ?? "");

  console.log("2. rarity turns live once enough people answer");
  for (let i = 0; i < 26; i++)
    await post("/api/run", { deviceId: "seeddevice" + String(i).padStart(6, "0"),
      mode: "practice", answers: [{ qid: "q0", answer: "Brazil" }] });
  const r2 = await post("/api/run", { deviceId: "testdevice000004", mode: "practice",
    answers: [{ qid: "q0", answer: "Brazil" }] });
  const b2 = r2.breakdown[0];
  console.log("   Brazil:", b2.pct.toFixed(2) + "%", "->", b2.pts, "pts, live =", b2.live);

  console.log("3. a rare answer in the same question is now worth relatively more");
  const r3 = await post("/api/run", { deviceId: "testdevice000005", mode: "practice",
    answers: [{ qid: "q0", answer: "Suriname" }] });
  console.log("   Suriname:", r3.breakdown[0].pct.toFixed(2) + "%", "->", r3.breakdown[0].pts, "pts");

  console.log("4. guards");
  const bad = await post("/api/run", { deviceId: "short" });
  console.log("   bad device id ->", bad.error);
  const miss = await fetch(BASE + "/api/group/NOPE00").then(r => r.status);
  console.log("   unknown group ->", miss);
  const dup = await post("/api/run", { deviceId: "testdevice000006", mode: "run",
    answers: [{ qid: "q0", answer: "Brazil" }, { qid: "q0", answer: "Peru" }] });
  console.log("   same question twice ->", dup.breakdown.map(x => x.rejected ? "rejected" : x.pts).join(", "));

  console.log("5. boards");
  const lb = await get("/api/leaderboard?kind=best");
  console.log("   all-time:", lb.rows.map(r => (r.nick || "anon") + " " + r.score).join(" | "));
  const day = await get("/api/leaderboard?kind=daily");
  console.log("   today:   ", day.rows.map(r => (r.nick || "anon") + " " + r.score).join(" | "));
};
run().catch(e => { console.error("FAILED", e); process.exit(1); });
