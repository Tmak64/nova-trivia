// Single source of truth: the browser catalogue is loaded and reused by the server,
// so client and server can never disagree about what counts as a valid answer.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "..", "public", "data.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox, { timeout: 5000 });

export const PACKS = sandbox.window.PACKS;
export const BANK = sandbox.window.BANK;

export const norm = (s) =>
  String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9+#\s]/g, " ")
    .replace(/\b(the|a|an|mount|mt)\b/g, " ").replace(/\s+/g, " ").trim();

// qid -> { question, byKey: Map(normalised -> canonical name), base: Map(name -> pct) }
export const INDEX = new Map();
BANK.forEach((q, i) => {
  q.id = "q" + i;
  const byKey = new Map();
  const base = new Map();
  for (const row of q.a) {
    const [name, pct, aliases] = row;
    base.set(name, pct);
    byKey.set(norm(name), name);
    if (aliases) for (const al of aliases.split("|")) byKey.set(norm(al), name);
  }
  INDEX.set(q.id, { question: q, byKey, base });
});

export const questionById = (qid) => INDEX.get(qid) || null;
export const packIds = new Set(PACKS.map((p) => p.id));
