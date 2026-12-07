// Busca a foto de cada jogador no vlr.gg e grava PLAYER_PHOTOS em data.js. Uso: node tools/fetch-photos.mjs
// Chave = nome do jogador em minúsculas (a mesma pessoa em anos diferentes usa a foto atual do vlr.gg).
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../data.js", import.meta.url);
let src = readFileSync(file, "utf8");
const { EVENTS } = new Function(src + ";return {EVENTS};")();
const VLR_IDS = { "Champions 2026": 2766, "Masters London 2026": 2765, "Champions 2025": 2283, "Champions 2024": 2097,
  "Champions 2023": 1657, "Champions 2022": 1015, "Champions 2021": 449 };
const H = { headers: { "User-Agent": "Mozilla/5.0" } };
const get = async url => { await new Promise(r => setTimeout(r, 700)); const r = await fetch(url, H); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.text(); };

const wanted = new Set(EVENTS.flatMap(ev => ev.data.trim().split("\n").map(l => l.trim().split(/\s+/)[1].toLowerCase())));
const links = {}; // nome -> /player/id/slug
for (const ev of EVENTS) {
  const stats = await get(`https://www.vlr.gg/event/stats/${VLR_IDS[ev.name]}`);
  for (const tr of stats.split("<tr").slice(1)) {
    const href = tr.match(/href="(\/player\/\d+\/[^"]*)"/)?.[1], name = tr.match(/st-pl-name[^>]*>([^<]+)/)?.[1]?.trim().toLowerCase();
    if (href && wanted.has(name)) links[name] ??= href;
  }
}
const photos = {}, missing = [];
for (const name of [...wanted].sort()) {
  if (!links[name]) { missing.push(name); continue; }
  const page = await get("https://www.vlr.gg" + links[name]);
  const img = page.match(/wf-avatar mod-player[\s\S]*?<img src="([^"]+)"/)?.[1];
  if (img && img.includes("owcdn.net")) photos[name] = img.startsWith("//") ? "https:" + img : img; // sem foto: vlr usa /img/base/ph/sil.png
  else missing.push(name);
}
const js = `const PLAYER_PHOTOS = {\n${Object.entries(photos).map(([k, v]) => `  ${JSON.stringify(k)}:${JSON.stringify(v)}`).join(",\n")}\n};\n`;
src = src.includes("const PLAYER_PHOTOS") ? src.replace(/const PLAYER_PHOTOS = \{[\s\S]*?\n\};\n/, js) : src.trimEnd() + "\n\n// Fotos dos jogadores: vlr.gg (owcdn)\n" + js;
writeFileSync(file, src);
console.log(`fotos: ${Object.keys(photos).length} / ${wanted.size}`);
if (missing.length) console.log("sem foto: " + missing.join(", "));
