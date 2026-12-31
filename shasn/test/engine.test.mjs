// node --test shasn/test/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PACKS, DOMAIN_PACKS, RAW_PACKS } from '../packs/index.mjs';
import {
  IDEOLOGUES, parsePayout, payoutToCode, passiveBonus, unlockedPowers, eliteStatus, diffUnlocks, legacyFor,
  buildIdeologyDeck, deckStats, selectPlayers, normalizePack, LEGACIES, SEAT_COMP_VOTERS, POWER_PATCH,
} from '../engine/core.mjs';
import { VOTER_DECK } from '../engine/voters.mjs';
import { simulateGame, runBatch } from '../engine/sim.mjs';
import { validateAll, answerStance } from '../scripts/validate.mjs';

test('validator finds no errors in the bundled packs', () => {
  const { errors } = validateAll();
  assert.deepEqual(errors, []);
});

test('every card is a yes/no question with one Yes and one No answer', () => {
  for (const c of PACKS.flatMap((p) => p.cards)) {
    const s = [answerStance(c.a.text), answerStance(c.b.text)].sort();
    assert.deepEqual(s, ['No', 'Yes'], c.id);
  }
});

test('the decks lean hot: most cards are nuclear', () => {
  const cards = PACKS.flatMap((p) => p.cards);
  assert.ok(cards.filter((c) => c.spice === 3).length / cards.length > 0.6);
});

test('12 domains × 24 cards, ids unique', () => {
  assert.equal(DOMAIN_PACKS.length, 12);
  for (const p of DOMAIN_PACKS) assert.equal(p.cards.length, 24, p.id);
  const ids = PACKS.flatMap((p) => [...p.cards, ...p.headlines, ...p.conspiracies].map((c) => c.id));
  assert.equal(new Set(ids).size, ids.length);
});

test('payout balancer is deterministic and pays 3 incl. own resource', () => {
  const again = RAW_PACKS.map((r) => normalizePack(JSON.parse(JSON.stringify(r))));
  assert.deepEqual(again.map((p) => p.cards.map((c) => c.a.pay + c.b.pay)), PACKS.map((p) => p.cards.map((c) => c.a.pay + c.b.pay)));
  for (const c of PACKS.flatMap((p) => p.cards)) for (const s of [c.a, c.b]) assert.equal(Object.values(s.res).reduce((a, b) => a + b, 0), 3);
});

test('payout codes round-trip', () => {
  assert.deepEqual(parsePayout('FFT?'), { funds: 2, trust: 1, any: 1 });
  assert.equal(payoutToCode(parsePayout('TFF?')), 'FFT?');
  assert.throws(() => parsePayout('X'));
});

test('passive, unlocks and elites follow the rulebook thresholds', () => {
  assert.deepEqual(passiveBonus({ cap: 4, sup: 1, sho: 3, ide: 0 }), { funds: 2, media: 1 });
  const u = unlockedPowers({ cap: 5, sup: 3, sho: 2, ide: 0 }).map((p) => p.ideo + p.level);
  assert.deepEqual(u.sort(), ['cap3', 'cap5', 'sup3']);
  assert.ok(eliteStatus({ cap: 3, sho: 3, sup: 0, ide: 0 }).some((e) => e.key === 'technocrat'));
  assert.ok(!eliteStatus({ cap: 3, sho: 3, sup: 1, ide: 0 }).some((e) => e.key === 'technocrat'));
  assert.ok(eliteStatus({ cap: 2, sho: 2, sup: 2, ide: 0 }).some((e) => e.key === 'renegade'));
  const d = diffUnlocks({ cap: 2, sup: 0, sho: 0, ide: 0 }, { cap: 3, sup: 0, sho: 0, ide: 0 });
  assert.equal(d.gained.length, 1);
  assert.equal(d.gained[0].name, 'Prospecting');
});

test('every primary/secondary pair has a legacy epilogue', () => {
  for (const a of IDEOLOGUES) for (const b of IDEOLOGUES) if (a !== b) assert.ok(LEGACIES[`${a}_${b}`], `${a}_${b}`);
  assert.equal(legacyFor({ cap: 5, sho: 3, sup: 1, ide: 0 }).title, LEGACIES.cap_sho.title);
});

test('deck builder filters and balances Ideologues', () => {
  const ids = DOMAIN_PACKS.map((p) => p.id);
  const fam = buildIdeologyDeck(PACKS, { packs: ids, maxSpice: 2, mature: false, trigger: false });
  assert.ok(fam.every((c) => c.spice <= 2 && !c.adv));
  const s = deckStats(fam).sides;
  const v = IDEOLOGUES.map((k) => s[k]);
  assert.ok(Math.max(...v) - Math.min(...v) <= 1);
  assert.ok(!buildIdeologyDeck(PACKS, { packs: ids, disabled: [fam[0].id] }).some((c) => c.id === fam[0].id));
});

test('selectors resolve ties and conditions', () => {
  const ctx = { players: [0, 1, 2], actor: 1, scores: [3, 9, 9], resTotals: [1, 5, 1], ideoCounts: [{ cap: 2 }, { cap: 0 }, { cap: 2, ide: 1 }] };
  assert.deepEqual(selectPlayers('leader', ctx), [1, 2]);
  assert.deepEqual(selectPlayers('poorest', ctx), [0, 2]);
  assert.deepEqual(selectPlayers('most:cap', ctx), [0, 2]);
  assert.deepEqual(selectPlayers('none:cap', ctx), [1]);
  assert.deepEqual(selectPlayers('has:ide:1', ctx), [2]);
  assert.deepEqual(selectPlayers('most:sho', ctx), []);
  assert.deepEqual(selectPlayers('others', ctx), [0, 2]);
});

test('voter deck: 60 cards, equal demand for each resource', () => {
  assert.equal(VOTER_DECK.length, 60);
  const t = { funds: 0, clout: 0, media: 0, trust: 0 };
  for (const v of VOTER_DECK) for (const r of Object.keys(t)) t[r] += v.cost[r] || 0;
  assert.equal(new Set(Object.values(t)).size, 1);
});

test('house-rule constants cover 2–5 players', () => {
  for (const n of [2, 3, 4, 5]) assert.equal(SEAT_COMP_VOTERS[n].length, n);
  assert.equal(POWER_PATCH.capL3, 2);
});

test('simulator is deterministic, terminates and scores legally', () => {
  const deck = buildIdeologyDeck(PACKS, { packs: DOMAIN_PACKS.map((p) => p.id) });
  const cfg = { nPlayers: 4, seed: 42, ideologyCards: deck, headlines: PACKS.flatMap((p) => p.headlines), conspiracies: PACKS.flatMap((p) => p.conspiracies) };
  const a = simulateGame(cfg), b = simulateGame(cfg);
  assert.deepEqual(a.scores, b.scores);
  assert.ok(a.ended);
  assert.ok(a.scores.reduce((x, y) => x + y, 0) <= 69);
  const batch = runBatch((g) => ({ ...cfg, seed: g }), 200);
  assert.equal(batch.timeoutRate, 0);
  assert.ok(Math.abs(batch.seatWinRate.reduce((x, y) => x + y, 0) - 1) < 1e-9);
});

test('built app bundle exists and embeds every card', () => {
  const f = new URL('../build/ballot-fever.html', import.meta.url);
  assert.ok(existsSync(f), 'run node shasn/scripts/build.mjs');
  const html = readFileSync(f, 'utf8');
  for (const c of PACKS.flatMap((p) => p.cards)) assert.ok(html.includes(`"id":"${c.id}"`), c.id);
});
