// Confere data.js contra a lista AGENTS do index.html. Uso: node tools/check-data.mjs
import { readFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const s = html.indexOf("const AGENTS = [");
const agentsSrc = html.slice(s, html.indexOf("\n", html.indexOf("].map(", s)));
const AGENTS = new Function(agentsSrc + ";return AGENTS;")();
const norm = x => x.toLowerCase().replace("/", "");
const known = new Set(AGENTS.map(a => norm(a.name)));
const d = new Function(readFileSync(new URL("data.js", root), "utf8") +
  ";return {EVENTS, TEAM_NAMES, TEAM_LOGOS: typeof TEAM_LOGOS === 'undefined' ? {} : TEAM_LOGOS};")();

const errors = []; let rows = 0;
const isInt = v => /^\d+$/.test(v);
for (const ev of d.EVENTS) for (const line of ev.data.trim().split("\n")) {
  rows++;
  const f = line.trim().split(/\s+/), where = `${ev.name}: "${line.trim()}"`;
  if (f.length !== 4 && f.length !== 7) { errors.push(`campos (${f.length}) ${where}`); continue; }
  const [tag, , agent, rating, k, dd, a] = f;
  if (isNaN(+rating)) errors.push(`rating ${where}`);
  if (f.length === 7 && ![k, dd, a].every(isInt)) errors.push(`KDA ${where}`);
  if (!known.has(norm(agent))) errors.push(`agente ${where}`);
  if (!d.TEAM_NAMES[tag]) errors.push(`time ${where}`);
}
for (const tag of Object.keys(d.TEAM_LOGOS)) if (!d.TEAM_NAMES[tag]) errors.push(`logo de time desconhecido: ${tag}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK ${rows} rows`);
