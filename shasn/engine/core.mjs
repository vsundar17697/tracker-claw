// SHASN Companion — core rules data + pure helpers.
// Shared by the phone app (bundled into one HTML file) and the Node
// validation / simulation scripts. Keep this file free of DOM and Node APIs.
//
// Build note: scripts/build.mjs concatenates engine files for the browser by
// stripping `import` lines and the `export` keyword, so every top-level name
// across engine/*.mjs must be unique.

export const IDEOLOGUES = ['cap', 'sup', 'sho', 'ide'];
export const RESOURCES = ['funds', 'clout', 'media', 'trust'];

export const IDEO = {
  cap: { key: 'cap', name: 'The Capitalist', short: 'Capitalist', res: 'funds', color: '#3f9b4f', emoji: '💰',
    voice: 'Markets, money, deals. If there is a profit, someone should make it.' },
  sup: { key: 'sup', name: 'The Supremo', short: 'Supremo', res: 'clout', color: '#d8433a', emoji: '✊',
    voice: 'Majority, nation, order, identity. Strength is the argument.' },
  sho: { key: 'sho', name: 'The Showstopper', short: 'Showstopper', res: 'media', color: '#5b55c9', emoji: '📣',
    voice: 'Spectacle, outrage, virality. Attention is the only currency.' },
  ide: { key: 'ide', name: 'The Idealist', short: 'Idealist', res: 'trust', color: '#d9a514', emoji: '🕊️',
    voice: 'Rights, dignity, principle. A world where everyone gets a fair shot.' },
};

export const RES = {
  funds: { key: 'funds', name: 'Campaign Funds', short: 'Funds', letter: 'F', ideo: 'cap', emoji: '💵' },
  clout: { key: 'clout', name: 'Street Clout', short: 'Clout', letter: 'C', ideo: 'sup', emoji: '✊' },
  media: { key: 'media', name: 'Media Attention', short: 'Media', letter: 'M', ideo: 'sho', emoji: '📺' },
  trust: { key: 'trust', name: 'Public Trust', short: 'Trust', letter: 'T', ideo: 'ide', emoji: '🤝' },
  any: { key: 'any', name: 'Any resource', short: 'Any', letter: '?', ideo: null, emoji: '✳️' },
};

const LETTER_TO_RES = { F: 'funds', C: 'clout', M: 'media', T: 'trust', '?': 'any' };

export const POWERS = {
  cap: {
    l3: { name: 'Prospecting', text: 'Once per turn: return 1 resource to the reserve, take any 2 resources (together).' },
    l5: { name: 'Land Grab', text: 'Three times per turn: evict any 1 voter (majority voters too, not Volatile). Owner re-places it next turn or loses it.' },
  },
  sup: {
    l3: { name: 'Donations', text: 'Twice per turn: snatch 1 resource from any other player.' },
    l5: { name: 'Payback', text: 'Twice per turn: pay any 1 resource to discard 1 opponent voter (majority voters too, not Volatile).' },
  },
  sho: {
    l3: { name: 'Going Viral', text: 'Twice per turn: +1 voter on a Voter Card you influence (max once per card).' },
    l5: { name: 'Election Fever', text: 'Gerrymander 2 voters instead of 1 in every zone where you hold rights — majority voters included.' },
  },
  ide: {
    l3: { name: 'Helping Hands', text: 'Twice per turn: pay 1 resource less on a Voter Card or Conspiracy purchase (split or stack).' },
    l5: { name: 'Tough Love', text: 'Once per turn: pay 2 Trust + any 2 to convert 2 voters of one opponent in one zone (majority voters too).' },
  },
};

// Elites (Kickstarter promo add-on). Requirements: 3+ of two Ideologues, 0 of a third.
export const ELITES = [
  { key: 'technocrat', name: 'The Technocrat', need: ['cap', 'sho'], none: 'sup', text: 'Your mat holds resources + voters up to your cap; bank influenced voters and place them later in your turn.' },
  { key: 'lobbyist', name: 'The Lobbyist', need: ['cap', 'sho'], none: 'ide', text: 'Double the printed resources from the Ideology answer you choose.' },
  { key: 'philanthropist', name: 'The Philanthropist', need: ['cap', 'ide'], none: 'sup', text: 'Once per turn: donate 2 resources to an opponent, then influence 1 open Voter Card free.' },
  { key: 'patron', name: 'The Patron', need: ['cap', 'ide'], none: 'sho', text: 'Pick 2 opponents. Each time they influence a 3-voter card you get 1 free voter (placed at end of their turn).' },
  { key: 'provocateur', name: 'The Provocateur', need: ['sho', 'sup'], none: 'cap', text: 'Twice per turn: buy a Conspiracy at −2 cost (draw pile) or −1 (discard pile).' },
  { key: 'propagandist', name: 'The Propagandist', need: ['sho', 'sup'], none: 'ide', text: 'Once per turn: buy the top Headline for any 3 and choose who resolves it.' },
  { key: 'activist', name: 'The Activist', need: ['sho', 'ide'], none: 'cap', text: 'Peek at any opponent\'s Conspiracy Cards.' },
  { key: 'whistleblower', name: 'The Whistleblower', need: ['sho', 'ide'], none: 'sup', text: 'Whenever an opponent plays a Conspiracy, discard 1 of their voters. Each full round with none played: gain 2 voters.' },
  { key: 'guru', name: 'The Guru', need: ['sup', 'ide'], none: 'cap', text: 'Once per turn: discard 1 of your voters to gain any 3 resources.' },
  { key: 'guerilla', name: 'The Guerilla', need: ['sup', 'ide'], none: 'sho', text: 'Once per turn: move up to 4 of your voters into adjacent zones (on top of normal Gerrymandering).' },
  { key: 'mafioso', name: 'The Mafioso', need: ['sup', 'cap'], none: 'sho', text: 'Every other player pays you 1 resource after answering their Ideology Card.' },
  { key: 'dictator', name: 'The Dictator', need: ['sup', 'cap'], none: 'ide', text: 'Gerrymandering a voter into a zone where you hold rights converts it to yours.' },
];

// Board template (published 9-zone board): capacity / majority / volatile areas.
export const ZONES = [
  { id: 'nw', name: 'North-West', cap: 11, maj: 6, vol: 1, adj: ['n', 'w'] },
  { id: 'n', name: 'North', cap: 21, maj: 11, vol: 2, adj: ['nw', 'ne', 'c'] },
  { id: 'ne', name: 'North-East', cap: 11, maj: 6, vol: 1, adj: ['n', 'e'] },
  { id: 'w', name: 'West', cap: 17, maj: 9, vol: 1, adj: ['nw', 'sw', 'c'] },
  { id: 'c', name: 'Capital', cap: 9, maj: 5, vol: 1, adj: ['n', 's', 'w', 'e'] },
  { id: 'e', name: 'East', cap: 17, maj: 9, vol: 2, adj: ['ne', 'se', 'c'] },
  { id: 'sw', name: 'South-West', cap: 11, maj: 6, vol: 1, adj: ['w', 's'] },
  { id: 's', name: 'South', cap: 21, maj: 11, vol: 1, adj: ['sw', 'se', 'c'] },
  { id: 'se', name: 'South-East', cap: 11, maj: 6, vol: 1, adj: ['s', 'e'] },
];

export const RESOURCE_CAP = 12;

// Optional "seat compensation" house rule, tuned by scripts/simulate.mjs:
// free starting voters per seat (placed before Player 1's first turn, never
// in Volatile Areas), on top of the rulebook's 1/2/3/4/5 starting resources.
// Optional "power patch" house rule, tuned by scripts/simulate.mjs: in bot
// play the Capitalist's Level 3 power is the weakest of the four, so the patch
// lets Prospecting be used twice per turn.
export const POWER_PATCH = { capL3: 2, text: 'Twice per turn: return 1 resource to the reserve, take any 2 resources (together).' };

export const SEAT_COMP_VOTERS = { 2: [0, 1], 3: [0, 1, 2], 4: [0, 1, 1, 2], 5: [0, 0, 1, 1, 2] };
export const REDRAW_COST = 4;

// "Legacy" epilogues: read by the winner, keyed primary+secondary Ideologue.
export const LEGACIES = {
  cap_sup: { title: 'The Cartel State', text: 'Every flag is sponsored. Patriotism ships in two-day delivery and dissent carries a late fee. The borders are strong, the margins are stronger, and the anthem now has a mid-roll ad.' },
  cap_sho: { title: 'The Algorithm Republic', text: 'Policy is A/B tested. Elections are a subscription tier. Your outrage is mined, refined and sold back to you as a lifestyle brand. GDP has never looked better on a dashboard.' },
  cap_ide: { title: 'The Benevolent Shareholder', text: 'Poverty is solved for anyone who can pass the onboarding quiz. The hospitals are excellent and the waiting rooms have a premium lane. Compassion is real; it is also quarterly.' },
  sup_cap: { title: 'The Patriot Inc.', text: 'Three companies, one leader, one truth. Trains run on time because the trains are owned by the leader\'s nephew. Prosperity is guaranteed for those standing on the right side of the stage.' },
  sup_sho: { title: 'The Rally Without End', text: 'Governance is a stadium tour. Every week a new enemy, every night a new spectacle. Nobody remembers the budget, but everybody remembers the fireworks.' },
  sup_ide: { title: 'The Righteous Fortress', text: 'A nation of fierce virtue: generous to its own, unbending to everyone else. Poverty is low, belonging is high, and the definition of "us" gets a little narrower each year.' },
  sho_cap: { title: 'The Influencer Oligarchy', text: 'Cabinet posts go to whoever trends. The treasury runs on brand deals, and crises are scheduled around launch events. It is the most entertaining recession in history.' },
  sho_sup: { title: 'The Reality-TV Dictatorship', text: 'Opposition leaders are voted off weekly by phone-in. Ratings are law. The people are not oppressed; they are simply never allowed to change the channel.' },
  sho_ide: { title: 'The Viral Utopia', text: 'Every injustice gets a hashtag and a celebrity telethon. Some even get fixed. Good intentions travel at the speed of a meme, and are forgotten just as fast.' },
  ide_cap: { title: 'The Green Ledger', text: 'Clean, fair, efficient — on paper. Carbon is priced, rights are codified, and the poor are handed beautifully designed forms. Progress is real but needs a premium account.' },
  ide_sup: { title: 'The Moral Majority', text: 'A gentle nation that has decided, firmly and forever, what goodness looks like. Kindness is mandatory. Disagreement is, regrettably, unkind.' },
  ide_sho: { title: 'The Conscience Broadcast', text: 'Truth-telling is a national pastime. Every hearing is televised, every apology live-streamed. Justice is served — sometimes before the facts arrive.' },
};

// ---------------------------------------------------------------------------
// Payout codes: a string of letters, e.g. "FFT" = 2 Funds + 1 Trust, "?" = any.
// ---------------------------------------------------------------------------
export function parsePayout(code) {
  const out = {};
  for (const ch of String(code || '')) {
    const r = LETTER_TO_RES[ch];
    if (!r) throw new Error(`Bad payout letter "${ch}" in "${code}"`);
    out[r] = (out[r] || 0) + 1;
  }
  return out;
}

export function payoutToCode(p) {
  let s = '';
  for (const r of [...RESOURCES, 'any']) s += RES[r].letter.repeat(p[r] || 0);
  return s;
}

export function payoutTotal(p) {
  return Object.values(p).reduce((a, b) => a + b, 0);
}

// Small deterministic PRNG (mulberry32) + helpers, used by the balancer,
// deck shuffles in the app, and the simulator.
export function makeRng(seed) {
  let a = typeof seed === 'number' ? seed >>> 0 : hashString(String(seed));
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffleInPlace(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ---------------------------------------------------------------------------
// Payout balancer.
// Every answer pays exactly 3 resources. For each Ideologue in a pack, its
// sides are split into four shapes (≈ 50% / 17% / 17% / 17%):
//   A: 2 own + 1 other     B: 3 own     C: 1 own + 2 different others     D: 2 own + 1 any
// "Other" resources are distributed with a circulant 4/3/3 matrix so every
// resource type receives the same total from the other three Ideologues.
// Authors may override any side with an explicit `pay` code; the validator
// then checks the pack is still within tolerance.
// ---------------------------------------------------------------------------
function shapePlan(n) {
  const b = Math.round(n / 6), c = Math.round(n / 6), d = Math.round(n / 6);
  const a = Math.max(0, n - b - c - d);
  return [...Array(a).fill('A'), ...Array(b).fill('B'), ...Array(c).fill('C'), ...Array(d).fill('D')];
}

export function balancePack(pack) {
  const rng = makeRng('pack:' + pack.id);
  const sidesBy = { cap: [], sup: [], sho: [], ide: [] };
  pack.cards.forEach((card, ci) => {
    for (const side of ['a', 'b']) {
      if (!card[side].pay) sidesBy[card[side].ideo].push({ ci, side });
    }
  });
  for (const ideo of IDEOLOGUES) {
    const sides = shuffleInPlace(sidesBy[ideo].slice(), rng);
    const shapes = shuffleInPlace(shapePlan(sides.length), rng);
    const own = IDEO[ideo].res;
    const idx = IDEOLOGUES.indexOf(ideo);
    // Circulant "other" quotas: +1 gets most, then +2, +3.
    const others = [1, 2, 3].map((k) => RES[IDEO[IDEOLOGUES[(idx + k) % 4]].res].letter);
    let rot = 0;
    const nextOther = (avoid) => {
      for (let tries = 0; tries < 3; tries++) {
        // weights 4/3/3 → sequence of length 10
        const seq = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0];
        const letter = others[seq[rot % seq.length]];
        rot++;
        if (letter !== avoid) return letter;
      }
      return others.find((l) => l !== avoid);
    };
    const O = RES[own].letter;
    sides.forEach((s, i) => {
      let code;
      switch (shapes[i]) {
        case 'B': code = O + O + O; break;
        case 'C': { const x = nextOther(); const y = nextOther(x); code = O + x + y; break; }
        case 'D': code = O + O + '?'; break;
        default: code = O + O + nextOther();
      }
      pack.cards[s.ci][s.side].pay = code;
    });
  }
  return pack;
}

// Normalise authoring shorthand into full card objects.
//   card tuple: { q, a: [ideo, text, pay?], b: [ideo, text, pay?], s: spice 1-3, adv: 'm'|'t' }
export function normalizePack(raw) {
  const pack = {
    id: raw.id, name: raw.name, icon: raw.icon, blurb: raw.blurb, color: raw.color || '#888',
    cards: [], headlines: [], conspiracies: [],
  };
  raw.cards.forEach((c, i) => {
    const side = (x) => ({ ideo: x[0], text: x[1], pay: x[2] || null });
    pack.cards.push({
      id: `${raw.id}-${String(i + 1).padStart(2, '0')}`,
      pack: raw.id,
      q: c.q,
      a: side(c.a),
      b: side(c.b),
      spice: c.s || 2,
      adv: c.adv || null,
    });
  });
  balancePack(pack);
  for (const card of pack.cards) {
    card.a.res = parsePayout(card.a.pay);
    card.b.res = parsePayout(card.b.pay);
  }
  (raw.headlines || []).forEach((h, i) => pack.headlines.push({ id: `${raw.id}-H${i + 1}`, pack: raw.id, kind: 'headline', ...h }));
  (raw.conspiracies || []).forEach((h, i) => pack.conspiracies.push({ id: `${raw.id}-X${i + 1}`, pack: raw.id, kind: 'conspiracy', ...h }));
  return pack;
}

// ---------------------------------------------------------------------------
// Player-facing rule helpers
// ---------------------------------------------------------------------------
export function emptyIdeoCounts() {
  return { cap: 0, sup: 0, sho: 0, ide: 0 };
}

// Passive: +1 resource of the Ideologue's type for every 2 of its cards held.
export function passiveBonus(counts) {
  const out = {};
  for (const i of IDEOLOGUES) {
    const n = Math.floor((counts[i] || 0) / 2);
    if (n) out[IDEO[i].res] = n;
  }
  return out;
}

export function unlockedPowers(counts) {
  const out = [];
  for (const i of IDEOLOGUES) {
    if ((counts[i] || 0) >= 3) out.push({ ideo: i, level: 3, ...POWERS[i].l3 });
    if ((counts[i] || 0) >= 5) out.push({ ideo: i, level: 5, ...POWERS[i].l5 });
  }
  return out;
}

export function eliteStatus(counts) {
  const out = ELITES.filter((e) => e.need.every((k) => (counts[k] || 0) >= 3) && (counts[e.none] || 0) === 0);
  // The Renegade: 3 passive powers (2+ cards in three Ideologues) and no Level 3 power.
  const passives = IDEOLOGUES.filter((k) => (counts[k] || 0) >= 2).length;
  const anyL3 = IDEOLOGUES.some((k) => (counts[k] || 0) >= 3);
  if (passives >= 3 && !anyL3) out.push({ key: 'renegade', name: 'The Renegade', text: 'Once per turn: use any other Elite power.' });
  return out;
}

// What changes when a player goes from `before` to `after` counts.
export function diffUnlocks(before, after) {
  const was = new Set(unlockedPowers(before).map((p) => p.ideo + p.level));
  const now = new Set(unlockedPowers(after).map((p) => p.ideo + p.level));
  const gained = unlockedPowers(after).filter((p) => !was.has(p.ideo + p.level));
  const lost = unlockedPowers(before).filter((p) => !now.has(p.ideo + p.level));
  const eb = new Set(eliteStatus(before).map((e) => e.key));
  const ea = new Set(eliteStatus(after).map((e) => e.key));
  return {
    gained, lost,
    eliteGained: eliteStatus(after).filter((e) => !eb.has(e.key)),
    eliteLost: eliteStatus(before).filter((e) => !ea.has(e.key)),
  };
}

export function legacyFor(counts) {
  const order = IDEOLOGUES.slice().sort((x, y) => (counts[y] || 0) - (counts[x] || 0));
  const key = `${order[0]}_${order[1]}`;
  return { primary: order[0], secondary: order[1], ...LEGACIES[key] };
}

// Political "alignment" readout for the stats screen.
export function alignmentAxes(counts) {
  const t = IDEOLOGUES.reduce((s, k) => s + (counts[k] || 0), 0) || 1;
  const p = (k) => (counts[k] || 0) / t;
  return {
    // Economic: Capitalist (+) vs Idealist (−)
    econ: p('cap') - p('ide'),
    // Style: Showstopper spectacle (+) vs Supremo order (−)
    style: p('sho') - p('sup'),
    total: t,
  };
}

// ---------------------------------------------------------------------------
// Deck building from selected packs.
// opts: { packs: [ids], maxSpice: 1-3, mature: bool, trigger: bool, balance: bool, custom: [cards] }
// ---------------------------------------------------------------------------
export function buildIdeologyDeck(allPacks, opts) {
  const sel = new Set(opts.packs);
  let cards = [];
  for (const p of allPacks) if (sel.has(p.id)) cards.push(...p.cards);
  if (opts.custom) cards.push(...opts.custom.filter((c) => sel.has(c.pack) || sel.has('custom')));
  const disabled = new Set(opts.disabled || []);
  cards = cards.filter((c) => !disabled.has(c.id));
  cards = cards.filter((c) => (c.spice || 2) <= (opts.maxSpice || 3));
  if (opts.mature === false) cards = cards.filter((c) => c.adv !== 'm');
  if (opts.trigger === false) cards = cards.filter((c) => c.adv !== 't');
  if (opts.balance !== false) cards = trimToBalance(cards, opts.seed || 'deck');
  return cards;
}

// Drop the fewest cards so every Ideologue appears on the same number of sides
// (within 1). Greedy: repeatedly remove a card pairing the two most
// over-represented Ideologues.
export function trimToBalance(cards, seed) {
  const rng = makeRng('trim:' + seed);
  let pool = shuffleInPlace(cards.slice(), rng);
  const count = () => {
    const c = emptyIdeoCounts();
    for (const k of pool) { c[k.a.ideo]++; c[k.b.ideo]++; }
    return c;
  };
  for (let guard = 0; guard < 500; guard++) {
    const c = count();
    const vals = IDEOLOGUES.map((k) => c[k]);
    const max = Math.max(...vals), min = Math.min(...vals);
    if (max - min <= 1) break;
    const over = IDEOLOGUES.slice().sort((x, y) => c[y] - c[x]);
    // Prefer a card that pairs the top two; fall back to any card with the top one
    // whose other side is not the least represented.
    const least = over[3];
    let idx = pool.findIndex((k) => [k.a.ideo, k.b.ideo].includes(over[0]) && [k.a.ideo, k.b.ideo].includes(over[1]));
    if (idx < 0) idx = pool.findIndex((k) => [k.a.ideo, k.b.ideo].includes(over[0]) && ![k.a.ideo, k.b.ideo].includes(least));
    if (idx < 0) break;
    pool.splice(idx, 1);
  }
  return pool;
}

export function deckStats(cards) {
  const sides = emptyIdeoCounts();
  const res = { funds: 0, clout: 0, media: 0, trust: 0, any: 0 };
  const pairs = {};
  const spice = { 1: 0, 2: 0, 3: 0 };
  let adv = 0;
  for (const c of cards) {
    for (const s of [c.a, c.b]) {
      sides[s.ideo]++;
      for (const [r, n] of Object.entries(s.res)) res[r] += n;
    }
    const pk = [c.a.ideo, c.b.ideo].sort().join('-');
    pairs[pk] = (pairs[pk] || 0) + 1;
    spice[c.spice || 2]++;
    if (c.adv) adv++;
  }
  return { n: cards.length, sides, res, pairs, spice, adv };
}

// ---------------------------------------------------------------------------
// Effects (Headlines + Conspiracies). Structured ops so the app can
// auto-apply resource changes and the simulator can play them.
//   { op: 'res', who, d: { funds: 2, any: -1 } }      gain/lose resources
//   { op: 'voters', who, n }                           gain n free voters (place this turn)
//   { op: 'discard', who, n }                          each `who` discards n of their own non-Volatile voters
//   { op: 'hit', n }                                   actor discards n opponent voters (non-Volatile)
//   { op: 'convert', n }                               actor converts n opponent voters in one zone
//   { op: 'evict', n }                                 actor evicts n voters (owner re-places)
//   { op: 'snatch', n, from }                          actor takes n resources from `from` (default: chosen opponent)
//   { op: 'tax', n, to }                               every other player pays n resources to `to` (default actor)
//   { op: 'auction', n }                               auction n free voters (min bid 3)
//   { op: 'cap', who, delta }                          change resource cap (permanent)
//   { op: 'redraw', who }                              note-only: free Ideology redraw
//   { op: 'note' }                                     table-resolved instruction (text only)
// `who` selectors: self | all | others | leader | trailer | richest | poorest |
//   most:<ideo> | least:<ideo> | has:<ideo>:<n> | none:<ideo>
// ---------------------------------------------------------------------------
export function selectPlayers(who, ctx) {
  const { players, actor, scores, ideoCounts, resTotals } = ctx;
  const all = players.map((_, i) => i);
  const pick = (vals, best) => {
    const target = best === 'max' ? Math.max(...vals) : Math.min(...vals);
    return all.filter((i) => vals[i] === target);
  };
  if (who === 'self') return [actor];
  if (who === 'all') return all;
  if (who === 'others') return all.filter((i) => i !== actor);
  if (who === 'leader') return pick(scores, 'max');
  if (who === 'trailer') return pick(scores, 'min');
  if (who === 'richest') return pick(resTotals, 'max');
  if (who === 'poorest') return pick(resTotals, 'min');
  const [kind, ideo, n] = who.split(':');
  const counts = all.map((i) => ideoCounts[i][ideo] || 0);
  if (kind === 'most') { const m = Math.max(...counts); return m === 0 ? [] : all.filter((i) => counts[i] === m); }
  if (kind === 'least') return pick(counts, 'min');
  if (kind === 'has') return all.filter((i) => counts[i] >= Number(n));
  if (kind === 'none') return all.filter((i) => counts[i] === 0);
  throw new Error('Unknown selector ' + who);
}

const WHO_TEXT = {
  self: 'you', all: 'every player', others: 'every other player', leader: 'the leader(s)', trailer: 'the trailing player(s)',
  richest: 'the richest player(s)', poorest: 'the poorest player(s)',
};
export function whoText(who) {
  if (WHO_TEXT[who]) return WHO_TEXT[who];
  const [kind, ideo, n] = who.split(':');
  const nm = IDEO[ideo] ? IDEO[ideo].short : ideo;
  if (kind === 'most') return `whoever holds the most ${nm} cards`;
  if (kind === 'least') return `whoever holds the fewest ${nm} cards`;
  if (kind === 'has') return `everyone with ${n}+ ${nm} cards`;
  if (kind === 'none') return `everyone with no ${nm} cards`;
  return who;
}

// Rough value of an effect for the actor (in resource-equivalents), used by
// the validator to sanity-check card strength. A voter ≈ 2 resources.
export function effectValue(fx, nPlayers = 4) {
  const share = (who) => {
    if (who === 'self') return 1;
    if (who === 'all') return 1 - (nPlayers - 1) / nPlayers; // relative gain ~0 → small
    if (who === 'others') return -1 * (nPlayers - 1) / (nPlayers - 1);
    return 0; // conditional selectors: assume neutral expectation
  };
  let v = 0;
  for (const e of fx || []) {
    const resSum = e.d ? Object.values(e.d).reduce((a, b) => a + b, 0) : 0;
    switch (e.op) {
      case 'res': v += resSum * share(e.who); break;
      case 'voters': v += 2.5 * (e.n || 0) * share(e.who); break; // free voters place anywhere: worth more than a bought one
      case 'discard': v -= 2 * (e.n || 0) * share(e.who); break;
      case 'hit': v += 1.6 * e.n; break;
      case 'convert': v += 4.5 * e.n; break; // −1 voter for them, +1 for you, often flips a majority
      case 'evict': v += 1.0 * e.n; break;
      case 'snatch': v += 1.5 * e.n; break;
      case 'tax': v += (nPlayers - 1) * e.n * 1.2; break;
      case 'auction': v += 0; break;
      case 'cap': v += 1.5 * e.delta * share(e.who); break;
      default: break;
    }
  }
  return Math.round(v * 10) / 10;
}
