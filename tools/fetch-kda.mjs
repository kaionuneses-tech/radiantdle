// Busca K/D/A e logos dos times no vlr.gg e grava em data.js. Uso: node tools/fetch-kda.mjs
// Rodar de novo é seguro: linhas que já têm KDA são reescritas com o valor atual.
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../data.js", import.meta.url);
let src = readFileSync(file, "utf8");
const { EVENTS, TEAM_NAMES } = new Function(src + ";return {EVENTS, TEAM_NAMES};")();

const VLR_IDS = { // evento em data.js -> id do evento no vlr.gg
  "Champions 2026": 2766, "Masters London 2026": 2765, "Champions 2025": 2283, "Champions 2024": 2097,
  "Champions 2023": 1657, "Champions 2022": 1015, "Champions 2021": 449,
};
const H = { headers: { "User-Agent": "Mozilla/5.0" } };
const get = async url => { await new Promise(r => setTimeout(r, 1000)); const r = await fetch(url, H); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.text(); };
const strip = s => s.replace(/<[^>]+>/g, "").trim();
const key = (tag, name) => `${tag}|${name}`.toLowerCase();

const logos = {}; let matched = 0, total = 0; const missing = [];
for (const ev of EVENTS) {
  const id = VLR_IDS[ev.name]; if (!id) { console.warn("sem id vlr:", ev.name); continue; }
  // estatísticas: uma <tr> por jogador; time = st-pl-country
  const stats = await get(`https://www.vlr.gg/event/stats/${id}`);
  const kda = {}, byName = {};
  for (const tr of stats.split("<tr").slice(1)) {
    const name = tr.match(/st-pl-name[^>]*>([^<]+)/)?.[1]?.trim(), team = tr.match(/st-pl-country[^>]*>([^<]+)/)?.[1]?.trim();
    const col = c => tr.match(new RegExp(`data-col="${c}"[^>]*>([^<]*)<`))?.[1]?.trim();
    const [k, d, a] = ["k", "d", "a"].map(col);
    if (!name || ![k, d, a].every(v => /^\d+$/.test(v))) continue;
    kda[key(team, name)] = `${k} ${d} ${a}`;
    (byName[name.toLowerCase()] ??= []).push(`${k} ${d} ${a}`);
  }
  // linhas do data.js: TAG jogador agente rating [K D A]
  const rows = ev.data.trim().split("\n").map(l => l.trim().split(/\s+/).slice(0, 4));
  const newData = rows.map(([tag, name, agent, rating]) => {
    total++;
    // nome do jogador é único no evento quase sempre; tag do vlr às vezes difere da nossa
    const hit = kda[key(tag, name)] ?? (byName[name.toLowerCase()]?.length === 1 ? byName[name.toLowerCase()][0] : null);
    if (hit) matched++; else missing.push(`${ev.name} ${tag} ${name}`);
    return [tag, name, agent, rating, hit].filter(Boolean).join(" ");
  }).join("\n");
  src = src.replace(ev.data, "\n" + newData + "\n");

  // logos: cada cartão de time traz a logo e o elenco; casa pelo elenco
  const page = await get(`https://www.vlr.gg/event/${id}`);
  for (const card of page.split('class="wf-card event-team"').slice(1)) {
    const logo = card.match(/<img src="([^"]+)"/)?.[1];
    const players = [...card.matchAll(/href="\/player\/\d+\/[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map(m => strip(m[1]).toLowerCase());
    const teamName = strip(card.match(/event-team-name[^>]*>([\s\S]*?)<\/a>/)?.[1] ?? "").toLowerCase();
    const tag = Object.entries(Object.groupBy(rows, r => r[0])).find(([, rs]) => rs.some(r => players.includes(r[1].toLowerCase())))?.[0]
      ?? Object.keys(TEAM_NAMES).find(t => TEAM_NAMES[t].toLowerCase() === teamName && rows.some(r => r[0] === t));
    if (tag && logo && !logo.includes("/img/vlr/tmp/") && !logos[tag]) logos[tag] = logo.startsWith("//") ? "https:" + logo : logo;
  }
  console.log(`${ev.name}: ok`);
}

// times que a página do evento não lista: primeiro resultado da busca de times com o nome exato
for (const tag of new Set(EVENTS.flatMap(ev => ev.data.trim().split("\n").map(l => l.trim().split(/\s+/)[0])))) {
  if (logos[tag] || !TEAM_NAMES[tag]) continue;
  const s = await get(`https://www.vlr.gg/search/?q=${encodeURIComponent(TEAM_NAMES[tag])}&type=teams`);
  const hit = s.split("search-item-thumb").slice(1).find(b => strip(b.match(/search-item-title">([\s\S]*?)<(?:span|\/div)/)?.[1] ?? "").toLowerCase() === TEAM_NAMES[tag].toLowerCase());
  const logo = hit?.match(/<img src="([^"]+)"/)?.[1];
  if (logo && !logo.includes("/img/vlr/tmp/")) logos[tag] = logo.startsWith("//") ? "https:" + logo : logo;
  else console.log("sem logo:", tag, TEAM_NAMES[tag]);
}

const logosJs = `const TEAM_LOGOS = ${JSON.stringify(logos, null, 0).replace(/","/g, '",\n  "').replace("{", "{\n  ").replace(/}$/, "\n}")};\n`;
src = src.includes("const TEAM_LOGOS") ? src.replace(/const TEAM_LOGOS = \{[\s\S]*?\n\};\n/, logosJs) : src.trimEnd() + "\n\n// Logos: vlr.gg (owcdn)\n" + logosJs;
writeFileSync(file, src);
console.log(`KDA: ${matched} / ${total}; logos: ${Object.keys(logos).length}`);
if (missing.length) console.log("sem KDA:\n" + missing.join("\n"));
