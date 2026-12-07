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

const cased = {}; // minúsculas -> nome como está no data.js
EVENTS.forEach(ev => ev.data.trim().split("\n").forEach(l => { const n = l.trim().split(/\s+/)[1]; cased[n.toLowerCase()] ??= n; }));
const wanted = new Set(Object.keys(cased));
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
  const url = img?.includes("owcdn.net") && (img.startsWith("//") ? "https:" + img : img); // sem foto: vlr usa /img/base/ph/sil.png
  // algumas "fotos" do owcdn são só uma silhueta cinza (~1,5 KB)
  const size = url && +(await fetch(url, { method: "HEAD" })).headers.get("content-length");
  if (url && size > 3000) photos[name] = url; else missing.push(name);
}

// quem ficou sem foto: imagem do infobox da Liquipedia (regras da API: User-Agent próprio, 1 pedido a cada 2 s)
const LQ = { headers: { "User-Agent": "radiantdle-photos/1.0 (fan quiz site)", "Accept-Encoding": "gzip" } };
const lq = async q => { await new Promise(r => setTimeout(r, 2100)); return (await fetch("https://liquipedia.net/valorant/api.php?format=json&" + q, LQ)).json(); };
const still = [];
for (let i = 0; i < missing.length; i += 40) {
  const batch = missing.slice(i, i + 40);
  const j = await lq("action=query&redirects=1&prop=revisions&rvprop=content&rvslots=main&rvsection=0&titles=" + encodeURIComponent(batch.map(n => cased[n]).join("|")));
  const back = {}; // título final -> nome pedido (segue normalização e redirecionamentos)
  batch.forEach(n => back[cased[n]] = n);
  for (const m of [...(j.query.normalized || []), ...(j.query.redirects || [])]) if (back[m.from]) back[m.to] = back[m.from];
  const files = {};
  for (const p of Object.values(j.query.pages)) {
    const file = p.revisions?.[0]?.slots?.main?.["*"]?.match(/\|image\s*=\s*([^\n|]+)/)?.[1]?.trim();
    if (file && back[p.title]) files["File:" + file] = back[p.title];
  }
  if (Object.keys(files).length) {
    const im = await lq("action=query&prop=imageinfo&iiprop=url&iiurlwidth=240&titles=" + encodeURIComponent(Object.keys(files).join("|")));
    const fileBack = { ...files }; for (const m of im.query.normalized || []) if (files[m.from]) fileBack[m.to] = files[m.from];
    for (const p of Object.values(im.query.pages)) { const u = p.imageinfo?.[0]; if (u && fileBack[p.title]) photos[fileBack[p.title]] = u.thumburl || u.url; }
  }
  still.push(...batch.filter(n => !photos[n]));
}
missing.length = 0; missing.push(...still);
const js = `const PLAYER_PHOTOS = {\n${Object.entries(photos).map(([k, v]) => `  ${JSON.stringify(k)}:${JSON.stringify(v)}`).join(",\n")}\n};\n`;
src = src.includes("const PLAYER_PHOTOS") ? src.replace(/const PLAYER_PHOTOS = \{[\s\S]*?\n\};\n/, js) : src.trimEnd() + "\n\n// Fotos dos jogadores: vlr.gg (owcdn); as que faltam vêm da Liquipedia (CC BY-SA 3.0)\n" + js;
writeFileSync(file, src);
console.log(`fotos: ${Object.keys(photos).length} / ${wanted.size}`);
if (missing.length) console.log("sem foto: " + missing.join(", "));
