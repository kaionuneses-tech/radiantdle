# Valdle redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Hush, delay the win reveal until the last tile flips, give Champions Mayhem easy/hard modes with real KDA, card-style picks and a map-by-map match broadcast, and publish to GitHub Pages as `radiantdle`.

**Architecture:** Static site stays `index.html` (CSS + one inline script) + `data.js`. A one-off Node script in `tools/` enriches `data.js` with KDA and logos from vlr.gg; a second Node script checks `data.js` integrity. UI behaviour is verified in the browser preview with `javascript_tool` asserts and screenshots.

**Tech Stack:** HTML, CSS, vanilla JS (browser); Node 26 for tools (built-in `fetch`, no dependencies); git + `gh`.

**Spec:** `docs/superpowers/specs/2026-12-04-valdle-redesign-design.md`

## Global Constraints

- No framework, no build, no npm dependencies; the site opens from `index.html` directly.
- All site code stays in `index.html` + `data.js` (no split into more site files).
- Colours only from the existing tokens: `--bg #0f1923`, `--red #ff4655`, `--teal #17d3c4`, `--ok #1f9e5e`, `--part #d4892a`, `--bad #a3303b`, `--gold #f2c94c`. Fonts stay Anton + Barlow.
- `prefers-reduced-motion: reduce` turns off all non-essential motion.
- No animation blocks input for more than ~2 s; the match broadcast has a "Pular" button.
- Hard mode must not leak agent, role, event, rating or KDA through text, `alt`, `title`, colours or role icons, until the final result screen.
- Missing KDA shows "—", never an estimate.
- Copy in Portuguese, sentence case for new labels.
- Repo: public `radiantdle` on account `kaionuneses-tech`; `graphify-out/` and `.claude/` ignored.

## Review Focus

- Reloading the page after today's agent was already guessed: win panel appears immediately, no flip delay, input disabled. (Task 2)
- Rapid typing + Enter during the flip of the winning row: no second guess is accepted. (Task 2)
- Hard mode, player whose role slot and Flex are full: shake + "Sem vaga de <função>", round not spent, other players still clickable. (Task 4)
- Logo URL fails to load: card shows the styled TAG, no broken-image icon. (Task 4)
- Pressing "Pular" mid-broadcast, then "Próxima fase": state advances exactly once (no double `mh.stage++`). (Task 5)

---

### Task 1: Git repo + data integrity check

**Files:**
- Create: `.gitignore`, `tools/check-data.mjs`

**Interfaces:**
- Produces: `node tools/check-data.mjs` exits 0 and prints `OK <rows> rows` when every row has 4 or 7 fields, rating is numeric, K/D/A (if present) are non-negative integers, agent names match `AGENTS` in `index.html`, tags exist in `TEAM_NAMES`, and every key in `TEAM_LOGOS` (if defined) is a known tag. Exits 1 listing offending rows otherwise.

- [ ] **Step 1:** `git init`, `.gitignore` with `graphify-out/` and `.claude/`.
- [ ] **Step 2:** Write `tools/check-data.mjs` (reads `AGENTS` from `index.html` by evaluating the `const AGENTS = [ ... ].map(...)` block, as done in the earlier ad-hoc check; evaluates `data.js` in a `Function` sandbox).
- [ ] **Step 3:** Run `node tools/check-data.mjs`. Expected: `OK 496 rows`.
- [ ] **Step 4:** Temporarily change one agent in a copy of a row to `Foo`, run; expected exit 1 naming that row. Revert.
- [ ] **Step 5:** Commit `chore: init repo and data check` (include spec + plan docs).

### Task 2: Clássico — Hush, reveal after last flip, livelier guesses

**Files:**
- Modify: `index.html` (AGENTS list ~133-162, `addRow`/`guess` ~184-206, CSS ~32-50)

**Interfaces:**
- Produces: `FLIP_STEP = 0.25` (s, delay between tiles), `FLIP_DUR = 0.5` (s); `revealDelay(animate) -> ms` = `animate ? (5 * FLIP_STEP + FLIP_DUR) * 1000 : 0`.

- [ ] **Step 1: Write the failing browser checks** (run via `javascript_tool` after preview load):
```js
console.assert(AGENTS.some(a => a.name === "Hush" && a.role === "Duelista" && a.species === "Radiante" && a.country === "China" && a.continent === "Ásia" && a.year === 2026));
// win guess: panel must be empty right after, filled after revealDelay
guess(answer); console.assert($("win").innerHTML === "" && q.disabled === true);
await new Promise(r => setTimeout(r, revealDelay(true) + 100)); console.assert($("win").innerHTML.includes(answer.name));
```
- [ ] **Step 2:** Run in preview; expected: first and second asserts fail.
- [ ] **Step 3:** Add `["Hush","Feminino","Duelista","Radiante","China","Ásia",2026]`. In `guess`, set `q.disabled = true` immediately on a correct guess and render the win panel inside `setTimeout(…, revealDelay(animate))`. Saved games (`animate=false`) render at 0 ms.
- [ ] **Step 4:** Liveliness for this mode: new row slides in from the input; each tile flips with a slight overshoot; correct tile gets a brief glow; wrong guess shakes the input once; attempt counter under the input; win panel: portrait slides in, title scales in. All under `@media (prefers-reduced-motion: no-preference)`.
- [ ] **Step 5:** Re-run Step 1 checks + reload check (saved win shows instantly). Screenshot.
- [ ] **Step 6:** Commit `feat(classic): add Hush and reveal win after last tile`.

### Task 3: KDA + logos from vlr.gg

**Files:**
- Create: `tools/fetch-kda.mjs`
- Modify: `data.js` (rows get ` K D A`; new `const TEAM_LOGOS = { TAG: "https://owcdn.net/..." }`), `EVENTS` entries gain `vlr: "<event stats URL>"`

**Interfaces:**
- Consumes: `EVENTS`, `TEAM_NAMES` from `data.js`.
- Produces: rows `TAG player agent rating K D A`; `TEAM_LOGOS` map. Parser contract for Task 4: `[tag, name, agent, rating, k, d, a] = line.split(/\s+/)`; `k` undefined ⇒ no KDA.

- [ ] **Step 1:** Look up each event's vlr.gg stats URL (`https://www.vlr.gg/event/stats/<id>/...`), add as `vlr:` to each `EVENTS` entry.
- [ ] **Step 2:** Write the script: fetch each stats page (1 s between requests, generic User-Agent), parse the table rows (player name, team tag, K, D, A columns), match to `data.js` rows by tag + case-insensitive name, rewrite the template string rows. Collect team logo `<img>` src per tag into `TEAM_LOGOS`. Print unmatched rows.
- [ ] **Step 3:** Run it. Expected: summary `matched N / 496`, list of unmatched.
- [ ] **Step 4:** Run `node tools/check-data.mjs`; expected `OK 496 rows`. Spot-check 3 players against vlr.gg in the browser.
- [ ] **Step 5:** Commit `data: add KDA and team logos from vlr.gg`.

### Task 4: Mayhem — mode screen, team cards, reroll, player pick

**Files:**
- Modify: `index.html` (Mayhem section ~225-288, CSS ~51-91)

**Interfaces:**
- Consumes: Task 3 row format, `TEAM_LOGOS`.
- Produces: `mh.mode: "facil" | "dificil"` (saved in localStorage key `valdle-mode`); `renderMode()` (entry screen, called by `newRun`); `hard() -> boolean`; `teamLogo(team) -> html` (img with `onerror` swapping to the styled TAG); `kda(p) -> "K/D/A" | "—"`; player objects gain `k, d, a` (numbers or `null`).

- [ ] **Step 1: Write the failing browser checks:**
```js
newRun(); console.assert(document.querySelector("[data-mode=dificil]"));
mh.mode = "dificil"; renderSpin(); spin();
const html = $("mh").innerHTML;
console.assert(!/Champions|Masters|🏆|Duelista|Controlador|Iniciador|Sentinela|\d\.\d\d/.test(html.replace(/class="[^"]*"/g, "")));
```
(also no agent icon `<img>` from valorant-api in the cards.)
- [ ] **Step 2:** Run; expected fail (no mode screen).
- [ ] **Step 3:** Mode screen: two big cards "Fácil" / "Difícil" with one-line description each, saved mode preselected, "Começar" button.
- [ ] **Step 4:** Team cards: cut-corner frame, logo, team name, year big; easy adds event, 🏆, players with role icon, agent, rating, KDA; hard shows player names only. Cards deal in one by one on spin.
- [ ] **Step 5:** Reroll button: rotate icon + "Sortear de novo", three pips under it showing remaining; icon spins on click; disabled state "Sem sorteios".
- [ ] **Step 6:** Player pick: card rows (big name; easy: agent, role, rating, KDA). Hard: all clickable; on no-slot, shake + inline "Sem vaga de <função>", round not spent. On pick, slot pops in. Filled slot in hard shows name + TAG + year only.
- [ ] **Step 7:** Re-run Step 1 + Review Focus checks (no-slot refusal; logo `onerror`). Screenshots easy + hard.
- [ ] **Step 8:** Commit `feat(mayhem): easy/hard modes and card picks`.

### Task 5: Mayhem — map-by-map broadcast and series screens

**Files:**
- Modify: `index.html` (`renderReady`, `renderMatch`, `playMatch`, `renderEnd` ~299-348, CSS)

**Interfaces:**
- Consumes: `mh.mode`, `hard()`, `kda()`; map names from the existing `api("maps")` call (store `MAPS` = names of maps with `tacticalDescription`).
- Produces: `simulateSeries(opp) -> { maps: [{ name, won, score, lines: string[] }], w, l }` (pure; uses the current logistic `p` and score rules unchanged); `renderSeries(opp, series)` (animated); `LINES = { win: string[], lose: string[] }` templates with `{me}`, `{opp}`, `{map}`.

- [ ] **Step 1: Failing checks:** `simulateSeries` exists; for stage 3 it ends at 3 wins; every map has 2–3 lines; lines contain only names from the two lineups.
- [ ] **Step 2:** Run; expected fail.
- [ ] **Step 3:** Extract the current loop in `playMatch` into `simulateSeries`; add lines per map (green = yours when `won`, red otherwise, mixed).
- [ ] **Step 4:** `renderSeries`: header "<fase> · MD3/MD5" + big score; map strip (current pulses, done shows score/colour); lines appear ~600 ms apart; score ticks per map; "Pular" jumps to the end state. Stage advance happens once, after the series completes or is skipped.
- [ ] **Step 5:** Series screen: "Série vencida!" / "Eliminado" with radial glow + score, then "Próxima fase". Final screen in hard mode reveals agents, events, rating, KDA of your five.
- [ ] **Step 6:** Hard mode: "Pronto para o torneio" hides rating/química; opponent header shows name + year.
- [ ] **Step 7:** Re-run checks + Review Focus (skip then next = one stage advance). Screenshots.
- [ ] **Step 8:** Commit `feat(mayhem): map-by-map broadcast`.

### Task 6: Page-load moment + quality floor

**Files:**
- Modify: `index.html` (header/tabs CSS + small JS)

- [ ] **Step 1:** One orchestrated load: logo letters drop in, red bar sweeps under, tabs follow. Tab switch slides panel.
- [ ] **Step 2:** Check at 375 px wide (preview resize), keyboard tab through both modes with visible focus, reduced-motion emulation removes motion. Screenshots.
- [ ] **Step 3:** Commit `feat: page load and polish`.

### Task 7: Publish

- [ ] **Step 1:** `gh repo create radiantdle --public --source . --push`.
- [ ] **Step 2:** `gh api -X POST repos/kaionuneses-tech/radiantdle/pages -f "source[branch]=main" -f "source[path]=/"` (branch name per `git branch --show-current`).
- [ ] **Step 3:** Open `https://kaionuneses-tech.github.io/radiantdle/` in the preview once Pages is built; check both modes load and images appear.
