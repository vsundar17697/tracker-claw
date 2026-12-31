#!/usr/bin/env node
// Static validation of every pack: schema, the Yes/No answer rule, wording
// limits, Ideologue / pairing / resource balance, filter robustness, effect
// sanity and voter-deck balance. Writes shasn/reports/validation.md.
// Exit code 1 on any ERROR.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKS, DOMAIN_PACKS } from '../packs/index.mjs';
import { IDEOLOGUES, IDEO, RESOURCES, deckStats, buildIdeologyDeck, effectValue, selectPlayers } from '../engine/core.mjs';
import { VOTER_DECK } from '../engine/voters.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const errors = [];
const warns = [];
const lines = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const out = (m = '') => lines.push(m);

const Q_MAX = 140, A_MAX = 115;
const OPS = new Set(['res', 'voters', 'discard', 'hit', 'convert', 'evict', 'snatch', 'tax', 'auction', 'cap', 'redraw', 'note']);

// Every card is a yes/no question: one answer must open with "Yes", the other with "No".
export function answerStance(text) {
  const m = /^(Yes|No)\b/.exec(String(text).trim());
  return m ? m[1] : null;
}

export function validateAll(packs = PACKS) {
  errors.length = 0; warns.length = 0; lines.length = 0;
  // ---------- per-card schema ----------
  const seenQ = new Map();
  for (const p of packs) {
    for (const c of p.cards) {
      if (!c.q || !c.q.trim().endsWith('?')) err(`${c.id}: question must end with "?"`);
      if (c.q.length > Q_MAX) warn(`${c.id}: question is ${c.q.length} chars (> ${Q_MAX}) — long on a phone`);
      if (c.a.ideo === c.b.ideo) err(`${c.id}: both answers belong to ${c.a.ideo}`);
      const stances = [answerStance(c.a.text), answerStance(c.b.text)];
      if (stances.includes(null)) err(`${c.id}: every answer must start with "Yes" or "No"`);
      else if (stances[0] === stances[1]) err(`${c.id}: both answers say "${stances[0]}" — one must be Yes, the other No`);
      for (const s of [c.a, c.b]) {
        if (!IDEOLOGUES.includes(s.ideo)) err(`${c.id}: unknown ideologue ${s.ideo}`);
        if (!s.text || s.text.length < 8) err(`${c.id}: answer text missing`);
        if (s.text.length > A_MAX) warn(`${c.id}: answer is ${s.text.length} chars (> ${A_MAX})`);
        const tot = Object.values(s.res).reduce((a, b) => a + b, 0);
        if (tot !== 3) err(`${c.id}: ${s.ideo} answer pays ${tot} (must be 3)`);
        if (!s.res[IDEO[s.ideo].res]) err(`${c.id}: ${s.ideo} answer pays none of its own resource`);
        if (/\b(capitalist|supremo|showstopper|idealist)\b/i.test(s.text)) err(`${c.id}: answer text names an Ideologue (gives the blind pick away)`);
      }
      if (![1, 2, 3].includes(c.spice)) err(`${c.id}: spice must be 1–3`);
      if (c.adv && !['m', 't'].includes(c.adv)) err(`${c.id}: adv must be m|t`);
      const key = c.q.toLowerCase().replace(/[^a-z ]/g, '').split(' ').filter((w) => w.length > 3).sort().join(' ');
      if (seenQ.has(key)) err(`${c.id}: duplicate question of ${seenQ.get(key)}`);
      seenQ.set(key, c.id);
    }
  }
  // near-duplicates (word-set Jaccard)
  const all = packs.flatMap((p) => p.cards);
  const words = all.map((c) => new Set(c.q.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 4)));
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const A = words[i], B = words[j];
    const inter = [...A].filter((w) => B.has(w)).length;
    const jac = inter / (A.size + B.size - inter || 1);
    if (jac >= 0.6) warn(`${all[i].id} ≈ ${all[j].id}: questions look similar (${Math.round(jac * 100)}%)`);
  }

  // ---------- per-pack balance ----------
  out('## Per-pack balance');
  out();
  out('| Pack | Cards | Sides C/Su/Sh/I | Pairings (6×) | Funds | Clout | Media | Trust | Any | Spice 1/2/3 | Advisory | Yes-side C/Su/Sh/I |');
  out('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const p of packs) {
    if (!p.cards.length) continue;
    const st = deckStats(p.cards);
    const sides = IDEOLOGUES.map((k) => st.sides[k]);
    const pairVals = Object.values(st.pairs);
    if (Math.max(...sides) - Math.min(...sides) > 0) err(`${p.id}: Ideologue sides unbalanced ${sides.join('/')}`);
    if (Object.keys(st.pairs).length !== 6 || Math.max(...pairVals) !== Math.min(...pairVals)) err(`${p.id}: Ideologue pairings unbalanced ${JSON.stringify(st.pairs)}`);
    const rv = RESOURCES.map((r) => st.res[r]);
    if (Math.max(...rv) - Math.min(...rv) > 2) err(`${p.id}: resource supply unbalanced ${rv.join('/')}`);
    if (st.spice[3] < 3) warn(`${p.id}: only ${st.spice[3]} spice-3 cards — is it spicy enough?`);
    const yes = { cap: 0, sup: 0, sho: 0, ide: 0 };
    for (const c of p.cards) for (const s of [c.a, c.b]) if (answerStance(s.text) === 'Yes') yes[s.ideo]++;
    out(`| ${p.icon} ${p.name} | ${st.n} | ${sides.join('/')} | ${pairVals.join(',')} | ${rv.join(' | ')} | ${st.res.any} | ${st.spice[1]}/${st.spice[2]}/${st.spice[3]} | ${st.adv} | ${IDEOLOGUES.map((k) => yes[k]).join('/')} |`);
  }
  out();

  // ---------- "voice" tells ----------
  const len = { cap: [], sup: [], sho: [], ide: [] };
  const yes = { cap: 0, sup: 0, sho: 0, ide: 0 }, n = { cap: 0, sup: 0, sho: 0, ide: 0 };
  for (const c of all) for (const s of [c.a, c.b]) { len[s.ideo].push(s.text.length); n[s.ideo]++; if (answerStance(s.text) === 'Yes') yes[s.ideo]++; }
  out('## Blind-pick tells');
  out();
  out('Answer length and "Yes"-rate per Ideologue. A large gap would let players guess the Ideologue from shape instead of voice.');
  out();
  out('| Ideologue | Sides | Avg answer length | Says "Yes" |');
  out('|---|---|---|---|');
  const avgs = {};
  for (const k of IDEOLOGUES) {
    avgs[k] = len[k].reduce((a, b) => a + b, 0) / len[k].length;
    out(`| ${IDEO[k].name} | ${n[k]} | ${avgs[k].toFixed(1)} | ${Math.round((yes[k] / n[k]) * 100)}% |`);
    if (yes[k] / n[k] > 0.8 || yes[k] / n[k] < 0.2) warn(`${IDEO[k].name} says Yes ${Math.round((yes[k] / n[k]) * 100)}% of the time — too predictable`);
  }
  const la = Object.values(avgs);
  if (Math.max(...la) - Math.min(...la) > 15) warn(`Answer length differs by ${(Math.max(...la) - Math.min(...la)).toFixed(0)} chars between Ideologues`);
  out();

  // ---------- filter robustness ----------
  out('## Deck filters (all domains selected)');
  out();
  out('| Max spice | Mature | Trigger | Cards before trim | After auto-balance | Sides C/Su/Sh/I |');
  out('|---|---|---|---|---|---|');
  const ids = DOMAIN_PACKS.map((p) => p.id);
  for (const maxSpice of [1, 2, 3]) for (const mature of [true, false]) for (const trigger of [true, false]) {
    const raw = buildIdeologyDeck(packs, { packs: ids, maxSpice, mature, trigger, balance: false });
    const deck = buildIdeologyDeck(packs, { packs: ids, maxSpice, mature, trigger, balance: true });
    const st = deckStats(deck);
    const sides = IDEOLOGUES.map((k) => st.sides[k]);
    if (Math.max(...sides) - Math.min(...sides) > 1) err(`filter spice≤${maxSpice} m=${mature} t=${trigger}: trim failed ${sides}`);
    out(`| ${maxSpice} | ${mature ? 'on' : 'off'} | ${trigger ? 'on' : 'off'} | ${raw.length} | ${deck.length} | ${sides.join('/')} |`);
  }
  out();
  out('## Single-domain decks after the safest filter (spice ≤ 2, no advisory cards)');
  out();
  out('| Pack | Cards left | Sides C/Su/Sh/I |');
  out('|---|---|---|');
  for (const p of DOMAIN_PACKS) {
    const deck = buildIdeologyDeck(packs, { packs: [p.id], maxSpice: 2, mature: false, trigger: false });
    const st = deckStats(deck);
    out(`| ${p.icon} ${p.name} | ${deck.length} | ${IDEOLOGUES.map((k) => st.sides[k]).join('/')} |`);
  }
  out();

  // ---------- effects ----------
  out('## Headline & Conspiracy sanity');
  out();
  out('Static value = rough resource-equivalent swing for the player resolving the card (1 free voter ≈ 2.5).');
  out();
  out('| Pack | Headline mean | Headline range | Conspiracy value / cost |');
  out('|---|---|---|---|');
  const dummyCtx = { players: [0, 1, 2, 3], actor: 0, scores: [0, 0, 0, 0], ideoCounts: [{}, {}, {}, {}], resTotals: [0, 0, 0, 0] };
  for (const p of packs) {
    for (const card of [...p.headlines, ...p.conspiracies]) {
      if (!card.t || !card.x) err(`${card.id}: missing title/text`);
      if (!Array.isArray(card.fx) || !card.fx.length) err(`${card.id}: no effects`);
      for (const e of card.fx || []) {
        if (!OPS.has(e.op)) err(`${card.id}: unknown op ${e.op}`);
        if (e.who) { try { selectPlayers(e.who, dummyCtx); } catch (x) { err(`${card.id}: ${x.message}`); } }
        if (e.d) for (const r of Object.keys(e.d)) if (![...RESOURCES, 'any'].includes(r)) err(`${card.id}: bad resource ${r}`);
      }
      if (card.x.length > 190) warn(`${card.id}: text is ${card.x.length} chars`);
    }
    const hv = p.headlines.map((h) => effectValue(h.fx));
    for (const h of p.headlines) {
      const v = effectValue(h.fx);
      if (h.tone === '+' && v < 0) warn(`${h.id}: tone "+" but value ${v}`);
      if (h.tone === '-' && v > 0) warn(`${h.id}: tone "-" but value ${v}`);
      if (Math.abs(v) > 5) warn(`${h.id}: extreme headline value ${v}`);
    }
    const cv = p.conspiracies.map((c) => {
      if (![4, 5].includes(c.cost)) err(`${c.id}: cost must be 4 or 5`);
      const v = c.val ?? effectValue(c.fx);
      const ratio = v / c.cost;
      if (ratio < 0.6) warn(`${c.id}: weak conspiracy (${v} for ${c.cost})`);
      if (ratio > 1.6) warn(`${c.id}: strong conspiracy (${v} for ${c.cost})`);
      return `${v}/${c.cost}`;
    });
    const mean = hv.reduce((a, b) => a + b, 0) / (hv.length || 1);
    if (hv.length && (mean < -1.5 || mean > 2.5)) warn(`${p.id}: headline deck mean value ${mean.toFixed(1)} is lopsided`);
    out(`| ${p.icon} ${p.name} | ${mean.toFixed(1)} | ${Math.min(...hv)}…${Math.max(...hv)} | ${cv.join(', ')} |`);
  }
  out();

  // ---------- voter deck ----------
  const vt = { funds: 0, clout: 0, media: 0, trust: 0, any: 0 };
  const byV = { 1: 0, 2: 0, 3: 0 };
  for (const v of VOTER_DECK) { byV[v.voters]++; for (const [r, k] of Object.entries(v.cost)) vt[r] += k; }
  const vv = RESOURCES.map((r) => vt[r]);
  if (Math.max(...vv) !== Math.min(...vv)) err(`Voter deck resource demand unbalanced ${vv.join('/')}`);
  if (VOTER_DECK.length !== 60) err(`Voter deck has ${VOTER_DECK.length} cards (expected 60)`);
  out('## Voter deck');
  out();
  out(`60 cards — 1-voter ×${byV[1]}, 2-voter ×${byV[2]}, 3-voter ×${byV[3]}. Total demand: Funds ${vt.funds}, Clout ${vt.clout}, Media ${vt.media}, Trust ${vt.trust}, Any ${vt.any}.`);
  out();
  return { errors: [...errors], warns: [...warns], lines: [...lines] };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  validateAll();
  const total = PACKS.reduce((s, p) => s + p.cards.length, 0);
  const report = [
    '# SHASN custom packs — validation report',
    '',
    `Generated by \`node shasn/scripts/validate.mjs\`. ${PACKS.length} packs, ${total} Ideology cards, ` +
      `${PACKS.reduce((s, p) => s + p.headlines.length, 0)} Headlines, ${PACKS.reduce((s, p) => s + p.conspiracies.length, 0)} Conspiracies.`,
    '',
    `**Errors: ${errors.length} · Warnings: ${warns.length}**`,
    '',
    ...(errors.length ? ['### Errors', '', ...errors.map((e) => `- ❌ ${e}`), ''] : []),
    ...(warns.length ? ['### Warnings', '', ...warns.map((e) => `- ⚠️ ${e}`), ''] : []),
    ...lines,
  ].join('\n');
  mkdirSync(join(here, '..', 'reports'), { recursive: true });
  writeFileSync(join(here, '..', 'reports', 'validation.md'), report + '\n');
  console.log(`errors=${errors.length} warnings=${warns.length}`);
  for (const e of errors) console.log('ERROR', e);
  for (const w of warns) console.log('WARN ', w);
  process.exit(errors.length ? 1 : 0);
}
