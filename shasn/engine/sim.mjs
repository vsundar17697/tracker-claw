// Monte-Carlo simulator for SHASN with the custom decks.
// A faithful-but-simplified model of the base game (rulebook pp. 7–21):
// zone majorities, Voter Cards, 12-resource cap, passive / L3 / L5 Ideologue
// powers, Gerrymandering, Volatile Areas → Headlines, Conspiracies, auctions.
// Simplifications are listed in shasn/README.md ("Simulator model").
import { IDEOLOGUES, IDEO, RESOURCES, ZONES, RESOURCE_CAP, makeRng, shuffleInPlace, passiveBonus, selectPlayers } from './core.mjs';
import { VOTER_DECK } from './voters.mjs';


const VOTER_VALUE = 2; // resource-equivalent of one voter, for swing accounting

export function simulateGame(cfg) {
  const rng = makeRng(cfg.seed ?? 1);
  const N = cfg.nPlayers;
  const policies = cfg.policies || Array(N).fill('greedy');
  const infer = cfg.infer ?? 0.8; // chance a focus player correctly reads the Ideologue from the answer's voice
  const volatileRate = cfg.volatileRate ?? 0.3;
  const conspiracyAppetite = cfg.conspiracyAppetite ?? 0.5;
  const log = cfg.trace ? [] : null;

  // ---------------- decks ----------------
  const ideoDeck = shuffleInPlace(cfg.ideologyCards.slice(), rng);
  let ideoDiscard = [];
  const headDeck = cfg.useHeadlines === false ? [] : shuffleInPlace(cfg.headlines.slice(), rng);
  let headDiscard = [];
  const conDeck = cfg.useConspiracies === false ? [] : shuffleInPlace(cfg.conspiracies.slice(), rng);
  let conDiscard = [];
  let voterDeck = shuffleInPlace((cfg.voterDeck || VOTER_DECK).slice(), rng);
  let voterDiscard = [];
  const market = [];
  const refillMarket = () => {
    while (market.length < 3) {
      if (!voterDeck.length) { voterDeck = shuffleInPlace(voterDiscard, rng); voterDiscard = []; }
      if (!voterDeck.length) break;
      market.push(voterDeck.pop());
    }
  };
  refillMarket();
  const drawFrom = (deck, discard) => {
    if (!deck.length && discard.length) { deck.push(...shuffleInPlace(discard.splice(0), rng)); }
    return deck.pop();
  };

  // ---------------- state ----------------
  const players = Array.from({ length: N }, (_, i) => ({
    i, policy: policies[i], res: { funds: 0, clout: 0, media: 0, trust: 0 }, cap: RESOURCE_CAP,
    ideo: { cap: 0, sup: 0, sho: 0, ide: 0 }, pending: 0, wasted: 0, headlines: 0, conspiracies: 0,
    lean: focusOf(policies[i]),
  }));
  const zones = ZONES.map((z) => ({ ...z, vol_cap: z.vol, count: Array(N).fill(0), vol: Array(N).fill(0), owner: null }));
  const stats = { headlineSwing: [], conspiracySwing: [], sidePicks: [], auctions: 0 };

  // Staggered start: player k (0-based) receives k+1 resources of choice.
  const startRes = cfg.startRes || players.map((_, k) => k + 1);
  players.forEach((p, k) => gainAny(p, startRes[k] || 0));
  const startVoters = cfg.startVoters || [];

  // ---------------- helpers ----------------
  function focusOf(pol) { return pol && pol.startsWith('focus:') ? pol.slice(6) : null; }
  function total(p) { return RESOURCES.reduce((s, r) => s + p.res[r], 0); }
  function score(pi) { return zones.reduce((s, z) => s + (z.owner === pi ? z.maj : 0), 0); }
  function scores() { return players.map((p) => score(p.i)); }
  function filled(z) { return z.count.reduce((a, b) => a + b, 0); }
  function free(z) { return z.cap - filled(z); }
  function volFree(z) { return z.vol_cap - z.vol.reduce((a, b) => a + b, 0); }

  // Demand for each resource from the open market (what am I short of?).
  function need(p) {
    const w = { funds: 1, clout: 1, media: 1, trust: 1 };
    for (const c of market) for (const r of RESOURCES) if (c.cost[r]) w[r] += Math.max(0, c.cost[r] - p.res[r]) * (c.voters / 2);
    return w;
  }
  function gainAny(p, n) {
    for (let k = 0; k < n; k++) {
      const w = need(p);
      const r = RESOURCES.slice().sort((a, b) => w[b] - w[a] || p.res[a] - p.res[b])[0];
      p.res[r]++;
    }
  }
  function loseAny(p, n) {
    let lost = 0;
    for (let k = 0; k < n; k++) {
      const w = need(p);
      const r = RESOURCES.filter((x) => p.res[x] > 0).sort((a, b) => w[a] - w[b] || p.res[b] - p.res[a])[0];
      if (!r) break;
      p.res[r]--; lost++;
    }
    return lost;
  }
  function enforceCap(p) {
    const over = total(p) - p.cap;
    if (over > 0) { p.wasted += over; loseAny(p, over); }
  }
  function applyRes(p, d) {
    for (const [r, n] of Object.entries(d)) {
      if (r === 'any') { if (n > 0) gainAny(p, n); else loseAny(p, -n); }
      else if (n > 0) p.res[r] += n;
      else p.res[r] = Math.max(0, p.res[r] + n);
    }
    enforceCap(p);
  }
  function worth(p) { return total(p) + VOTER_VALUE * zones.reduce((s, z) => s + z.count[p.i], 0) + score(p.i); }

  function updateMajority(z) {
    if (z.owner !== null && z.count[z.owner] < z.maj) z.owner = null;
    if (z.owner === null) for (let k = 0; k < N; k++) if (z.count[k] >= z.maj) { z.owner = k; break; }
  }
  function rights(z) {
    let best = -1, bestN = 0, tie = false;
    for (let k = 0; k < N; k++) {
      if (z.count[k] > bestN) { best = k; bestN = z.count[k]; tie = false; } else if (z.count[k] === bestN && bestN > 0) tie = true;
    }
    return tie || best < 0 ? null : best;
  }
  // Voters of player k in z that are free to move/remove (not Volatile, not majority unless allowed).
  function movable(z, k, allowMajority) {
    const locked = z.vol[k];
    const majLock = !allowMajority && z.owner === k ? z.maj : 0;
    return Math.max(0, z.count[k] - Math.max(locked, majLock));
  }
  function removable(z, k) { return Math.max(0, z.count[k] - z.vol[k]); }

  // ---------------- placement ----------------
  function zoneValue(p, z, n) {
    if (free(z) < n) return -Infinity;
    if (z.owner === p.i) return -8;
    if (z.owner !== null) return -12;
    const after = z.count[p.i] + n;
    if (after >= z.maj) return 100 + z.maj - (after - z.maj) * 4;
    const stillNeed = z.maj - after;
    if (free(z) - n < stillNeed) return -15; // unreachable
    const rival = Math.max(...z.count.map((c, k) => (k === p.i ? 0 : c)));
    const threat = rival >= z.maj - 2 ? -6 : 0;
    return 30 - stillNeed * 3 + z.count[p.i] * 2 + threat + rng() * 2;
  }
  function placeVoters(p, n, single, queueHeadline) {
    if (n <= 0) return 0;
    if (single) {
      const best = zones.map((z) => ({ z, v: zoneValue(p, z, n) })).sort((a, b) => b.v - a.v)[0];
      if (!best || best.v === -Infinity) return 0; // card's voters discarded
      putInZone(p, best.z, n, queueHeadline);
      return n;
    }
    let placed = 0;
    for (let k = 0; k < n; k++) placed += placeVoters(p, 1, true, queueHeadline);
    return placed;
  }
  function putInZone(p, z, n, queueHeadline) {
    let toVol = 0;
    const nonVolFree = free(z) - volFree(z);
    if (nonVolFree < n) toVol = n - nonVolFree;
    else if (volFree(z) > 0 && rng() < volatileRate) toVol = 1;
    toVol = Math.min(toVol, volFree(z));
    z.count[p.i] += n;
    z.vol[p.i] += toVol;
    for (let k = 0; k < toVol; k++) queueHeadline.push(p.i);
    updateMajority(z);
  }

  // ---------------- removal targeting ----------------
  // Best opponent voter to hit (discard/evict/convert). Prefers breaking majorities.
  function pickTarget(actor, allowMajority, forConvert) {
    let best = null;
    for (const z of zones) for (let k = 0; k < N; k++) {
      if (k === actor) continue;
      const avail = allowMajority ? removable(z, k) : movable(z, k, false);
      if (avail <= 0) continue;
      let v = 0;
      if (z.owner === k && z.count[k] - 1 < z.maj) v = 20 + z.maj; // breaks a majority
      else if (z.owner === null) v = 4 + Math.max(0, z.count[k] - (z.maj - 4)) * 2; // slows a rival
      else v = 0.5;
      if (forConvert && z.owner === null && z.count[actor] + 1 >= z.maj && free(z) >= 0) v += 30 + z.maj;
      v += (score(k) / 10);
      if (!best || v > best.v) best = { z, k, v };
    }
    return best;
  }
  function hitVoters(actor, n, mode) {
    // mode: 'discard' | 'evict' | 'convert'
    let done = 0;
    for (let t = 0; t < n; t++) {
      const tg = pickTarget(actor, true, mode === 'convert');
      if (!tg) break;
      tg.z.count[tg.k]--;
      if (mode === 'evict') players[tg.k].pending++;
      if (mode === 'convert') tg.z.count[actor]++;
      updateMajority(tg.z);
      done++;
    }
    return done;
  }
  function discardOwn(pi, n) {
    for (let t = 0; t < n; t++) {
      // least valuable: extras in owned zones, then hopeless zones, then weakest progress
      let best = null;
      for (const z of zones) {
        if (removable(z, pi) <= 0) continue;
        let v;
        if (z.owner === pi) v = z.count[pi] > z.maj ? 0 : 50 + z.maj;
        else if (z.owner !== null) v = 1;
        else v = 10 + z.count[pi];
        if (!best || v < best.v) best = { z, v };
      }
      if (!best) return;
      best.z.count[pi]--;
      updateMajority(best.z);
    }
  }

  // ---------------- effects ----------------
  function ctxFor(actor) {
    return { players, actor, scores: scores(), ideoCounts: players.map((p) => p.ideo), resTotals: players.map(total) };
  }
  function resolveEffects(fx, actor, queueHeadline) {
    const p = players[actor];
    for (const e of fx || []) {
      switch (e.op) {
        case 'res': for (const k of selectPlayers(e.who, ctxFor(actor))) applyRes(players[k], e.d); break;
        case 'voters': for (const k of selectPlayers(e.who, ctxFor(actor))) placeVoters(players[k], e.n, false, queueHeadline); break;
        case 'discard': for (const k of selectPlayers(e.who, ctxFor(actor))) discardOwn(k, e.n); break;
        case 'hit': hitVoters(actor, e.n, 'discard'); break;
        case 'evict': hitVoters(actor, e.n, 'evict'); break;
        case 'convert': hitVoters(actor, e.n, 'convert'); break;
        case 'snatch': {
          for (let t = 0; t < e.n; t++) {
            const opp = players.filter((o) => o.i !== actor && total(o) > 0).sort((a, b) => total(b) - total(a))[0];
            if (!opp) break;
            loseAny(opp, 1); gainAny(p, 1);
          }
          enforceCap(p);
          break;
        }
        case 'tax': for (const o of players) if (o.i !== actor && total(o) > 0) { loseAny(o, e.n); gainAny(p, e.n); } enforceCap(p); break;
        case 'auction': runAuction(e.n, actor, queueHeadline); break;
        case 'cap': for (const k of selectPlayers(e.who, ctxFor(actor))) players[k].cap += e.delta; break;
        default: break;
      }
    }
  }
  function runAuction(n, actor, queueHeadline) {
    stats.auctions++;
    let best = null;
    for (let off = 0; off < N; off++) {
      const o = players[(actor + off) % N];
      const valuation = Math.floor(n * (1.6 + rng() * 0.8));
      const bid = Math.min(total(o), valuation);
      if (bid >= 3 && (!best || bid > best.bid)) best = { o, bid };
    }
    if (!best) return;
    loseAny(best.o, best.bid);
    placeVoters(best.o, n, false, queueHeadline);
  }

  // ---------------- purchasing ----------------
  // Can p pay for cost with discounts (Idealist L3) and one Prospecting swap (Capitalist L3)?
  function payPlan(p, cost, discounts, prospect) {
    const res = { ...p.res };
    let short = 0;
    for (const r of RESOURCES) {
      const c = cost[r] || 0;
      const use = Math.min(c, res[r]);
      res[r] -= use;
      short += c - use;
    }
    let anyNeed = cost.any || 0;
    const spare = RESOURCES.reduce((s, r) => s + res[r], 0);
    let useDisc = Math.min(discounts, short);
    short -= useDisc;
    let usePros = 0;
    if (short > 0 && prospect && spare - anyNeed >= 1) { const fix = Math.min(2, short); short -= fix; usePros = 1; anyNeed += 1; }
    if (short > 0) return null;
    const anyDisc = Math.min(discounts - useDisc, anyNeed);
    anyNeed -= anyDisc; useDisc += anyDisc;
    if (spare < anyNeed) return null;
    return { useDisc, usePros, paid: Object.values(cost).reduce((a, b) => a + b, 0) - useDisc };
  }
  function pay(p, cost, plan) {
    // Pay typed portions first (with discounts applied to shortfalls), then 'any' from least-needed.
    let disc = plan.useDisc;
    let anyNeed = cost.any || 0;
    for (const r of RESOURCES) {
      const c = cost[r] || 0;
      const use = Math.min(c, p.res[r]);
      p.res[r] -= use;
      let short = c - use;
      const d = Math.min(disc, short); disc -= d; short -= d;
      if (short > 0) { anyNeed += 1; short -= 2; } // prospecting: 1 resource in → 2 needed out
    }
    const d2 = Math.min(disc, anyNeed); anyNeed -= d2;
    loseAny(p, anyNeed);
  }

  // ---------------- turn ----------------
  function chooseSide(p, card) {
    const sides = [card.a, card.b];
    const want = p.lean;
    if (p.policy === 'random') return rng() < 0.5 ? 0 : 1;
    if (want && (card.a.ideo === want || card.b.ideo === want) && rng() < infer) return card.a.ideo === want ? 0 : 1;
    if (p.policy === 'spread') {
      const ca = p.ideo[card.a.ideo], cb = p.ideo[card.b.ideo];
      if (ca !== cb) return ca < cb ? 0 : 1;
    }
    const w = need(p);
    const val = (s) => {
      let v = 0;
      for (const [r, n] of Object.entries(s.res)) v += r === 'any' ? n * 1.4 : n * (0.6 + 0.15 * w[r]);
      const after = p.ideo[s.ideo] + 1;
      if (after % 2 === 0) v += 1.2; // passive tick
      if (after === 3 || after === 5) v += 1.5; // power unlock
      return v + rng() * 0.3;
    };
    return val(sides[0]) >= val(sides[1]) ? 0 : 1;
  }

  function takeTurn(p, round) {
    const queue = [];
    const startWorth = worth(p);
    // 1. Ideology card
    const card = drawFrom(ideoDeck, ideoDiscard);
    if (card) {
      const pick = chooseSide(p, card);
      const side = pick === 0 ? card.a : card.b;
      stats.sidePicks.push({ id: card.id, side: pick, policy: p.policy });
      p.ideo[side.ideo]++;
      applyRes(p, { ...side.res });
      ideoDiscard.push(card);
    }
    applyRes(p, passiveBonus(p.ideo));
    // 2. Re-place evicted voters
    if (p.pending) { placeVoters(p, p.pending, false, queue); p.pending = 0; }
    // 3. Powers
    const has = (i, l) => p.ideo[i] >= l;
    if (has('sup', 3)) resolveEffects([{ op: 'snatch', n: 2 }], p.i, queue);
    if (has('cap', 5)) hitVoters(p.i, Math.min(3, countBreakable(p.i)), 'evict');
    if (has('sup', 5)) {
      for (let t = 0; t < 2; t++) {
        const tg = pickTarget(p.i, true, false);
        if (!tg || tg.v < 20 || total(p) < 1) break;
        loseAny(p, 1); hitVoters(p.i, 1, 'discard');
      }
    }
    const patch = cfg.patch || {};
    let discounts = has('ide', 3) ? (patch.ideL3 ?? 2) : 0;
    if (has('ide', 5) && p.res.trust >= 2) {
      const tg = pickTarget(p.i, true, true);
      const extra = Math.max(0, 2 - discounts); // Helping Hands can discount Tough Love's "any 2"
      if (tg && tg.v >= 20 && total(p) - 2 >= extra) {
        p.res.trust -= 2; loseAny(p, extra);
        discounts -= 2 - extra;
        hitVoters(p.i, 2, 'convert');
      }
    }
    // 4. Buy voter cards greedily
    let prospect = has('cap', 3) ? (patch.capL3 ?? 1) : 0;
    let viral = has('sho', 3) ? 2 : 0;
    for (let guard = 0; guard < 12; guard++) {
      const options = market.map((c, idx) => ({ c, idx, plan: payPlan(p, c.cost, discounts, prospect > 0) })).filter((o) => o.plan);
      if (!options.length) break;
      options.sort((a, b) => (b.c.voters / b.plan.paid) - (a.c.voters / a.plan.paid) || b.c.voters - a.c.voters);
      const o = options[0];
      const bonus = viral > 0 ? 1 : 0;
      // only buy if there's a zone that can take it
      const n = o.c.voters + bonus;
      if (!zones.some((z) => zoneValue(p, z, n) > -Infinity)) break;
      pay(p, o.c.cost, o.plan);
      discounts -= o.plan.useDisc;
      if (o.plan.usePros) prospect--;
      viral -= bonus;
      market.splice(o.idx, 1);
      voterDiscard.push(o.c);
      refillMarket();
      placeVoters(p, n, true, queue);
    }
    // 5. Conspiracy
    if (conDeck.length || conDiscard.length) {
      const top = conDeck[conDeck.length - 1];
      if (top && total(p) >= top.cost && rng() < conspiracyAppetite) {
        const before = worth(p);
        const othersBefore = players.filter((o) => o !== p).map(worth);
        loseAny(p, Math.max(0, top.cost - discounts));
        conDeck.pop();
        resolveEffects(top.fx, p.i, queue);
        conDiscard.push(top);
        p.conspiracies++;
        const othersAfter = players.filter((o) => o !== p).map(worth);
        const oDelta = othersAfter.reduce((a, b) => a + b, 0) / othersAfter.length - othersBefore.reduce((a, b) => a + b, 0) / othersBefore.length;
        stats.conspiracySwing.push({ id: top.id, d: worth(p) - before + top.cost - oDelta });
      }
    }
    // 6. Gerrymander
    gerrymander(p);
    // 7. Headlines
    for (const who of queue) {
      if (!headDeck.length && !headDiscard.length) break;
      const h = drawFrom(headDeck, headDiscard);
      if (!h) break;
      const hp = players[who];
      const before = worth(hp);
      const othersBefore = players.filter((o) => o !== hp).map(worth);
      const q2 = [];
      resolveEffects(h.fx, who, q2); // headlines don't chain-trigger in the model
      headDiscard.push(h);
      hp.headlines++;
      const othersAfter = players.filter((o) => o !== hp).map(worth);
      const oDelta = othersAfter.reduce((a, b) => a + b, 0) / othersAfter.length - othersBefore.reduce((a, b) => a + b, 0) / othersBefore.length;
      stats.headlineSwing.push({ id: h.id, d: worth(hp) - before - oDelta });
    }
    enforceCap(p);
    if (log) log.push({ round, p: p.i, res: { ...p.res }, score: score(p.i), d: worth(p) - startWorth });
  }

  function countBreakable(actor) {
    return zones.some((z) => z.owner !== null && z.owner !== actor) ? 3 : 0;
  }

  function gerrymander(p) {
    const fever = p.ideo.sho >= 5;
    for (const z of zones) {
      if (rights(z) !== p.i) continue;
      const moves = fever ? 2 : 1;
      for (let m = 0; m < moves; m++) {
        let bestMove = null;
        // (a) consolidate: pull own voter from an adjacent zone into z to complete a majority here
        if (z.owner === null && z.count[p.i] + 1 >= z.maj && free(z) > 0) {
          for (const aid of z.adj) {
            const a = zones.find((x) => x.id === aid);
            if (movable(a, p.i, false) > 0 && a.owner !== p.i) bestMove = { from: a, to: z, k: p.i, v: 50 + z.maj };
          }
        }
        // (b) push own voter out to complete an adjacent majority
        if (!bestMove && movable(z, p.i, false) > 0) {
          for (const aid of z.adj) {
            const a = zones.find((x) => x.id === aid);
            if (a.owner === null && free(a) > 0 && a.count[p.i] + 1 >= a.maj) bestMove = { from: z, to: a, k: p.i, v: 40 + a.maj };
          }
        }
        // (c) disperse the most threatening rival
        if (!bestMove && z.owner === null) {
          let rival = null;
          for (let k = 0; k < N; k++) if (k !== p.i && movable(z, k, fever) > 0 && (!rival || z.count[k] > z.count[rival])) rival = k;
          if (rival !== null && z.count[rival] >= z.maj - 3) {
            const dest = z.adj.map((id) => zones.find((x) => x.id === id))
              .filter((a) => free(a) > 0 && !(a.owner === null && a.count[rival] + 1 >= a.maj))
              .sort((a, b) => (b.owner !== null) - (a.owner !== null) || a.count[rival] - b.count[rival])[0];
            if (dest) bestMove = { from: z, to: dest, k: rival, v: 10 };
          }
        }
        // (d) Election Fever: break a rival's majority here
        if (!bestMove && fever && z.owner !== null && z.owner !== p.i && removable(z, z.owner) > 0) {
          const dest = z.adj.map((id) => zones.find((x) => x.id === id)).filter((a) => free(a) > 0 && !(a.owner === null && a.count[z.owner] + 1 >= a.maj))[0];
          if (dest) bestMove = { from: z, to: dest, k: z.owner, v: 30 };
        }
        if (!bestMove) break;
        bestMove.from.count[bestMove.k]--;
        bestMove.to.count[bestMove.k]++;
        updateMajority(bestMove.from);
        updateMajority(bestMove.to);
      }
    }
  }

  function gameOver() {
    return zones.every((z) => z.owner !== null || free(z) === 0);
  }

  // ---------------- main loop ----------------
  const maxRounds = cfg.maxRounds || 60;
  let round = 0;
  let ended = false;
  players.forEach((p, k) => { if (startVoters[k]) placeVoters(p, startVoters[k], false, []); });
  // finishRound (house rule): when the board resolves, the round is completed so
  // every seat gets the same number of turns.
  for (round = 1; round <= maxRounds && !ended; round++) {
    for (const p of players) {
      if (ended && !cfg.finishRound) break;
      takeTurn(p, round);
      if (gameOver()) ended = true;
    }
  }
  const final = scores();
  const top = Math.max(...final);
  const winners = final.map((s, i) => (s === top ? i : -1)).filter((i) => i >= 0);
  return {
    rounds: round - 1, ended, scores: final, winners,
    players: players.map((p) => ({
      seat: p.i, policy: p.policy, ideo: { ...p.ideo }, wasted: p.wasted, headlines: p.headlines, conspiracies: p.conspiracies,
      l3: IDEOLOGUES.filter((k) => p.ideo[k] >= 3), l5: IDEOLOGUES.filter((k) => p.ideo[k] >= 5),
    })),
    deadZones: zones.filter((z) => z.owner === null).length,
    stats, log,
  };
}

// Aggregate many games. `makeCfg(g)` returns the cfg for game g (so seats /
// policies can be rotated). Returns summary metrics.
export function runBatch(makeCfg, games) {
  const agg = {
    games, rounds: [], seatWins: [], policyWins: {}, policyGames: {}, timeouts: 0, ties: 0,
    deadZones: 0, l3: 0, l5: 0, playerGames: 0, wasted: 0, headlines: {}, conspiracies: {}, sides: {}, scoreMargin: [],
  };
  for (let g = 0; g < games; g++) {
    const cfg = makeCfg(g);
    const r = simulateGame(cfg);
    agg.rounds.push(r.rounds);
    if (!r.ended) agg.timeouts++;
    if (r.winners.length > 1) agg.ties++;
    agg.deadZones += r.deadZones;
    const share = 1 / r.winners.length;
    r.players.forEach((p) => {
      agg.seatWins[p.seat] = (agg.seatWins[p.seat] || 0) + (r.winners.includes(p.seat) ? share : 0);
      agg.policyWins[p.policy] = (agg.policyWins[p.policy] || 0) + (r.winners.includes(p.seat) ? share : 0);
      agg.policyGames[p.policy] = (agg.policyGames[p.policy] || 0) + 1;
      agg.l3 += p.l3.length ? 1 : 0;
      agg.l5 += p.l5.length ? 1 : 0;
      agg.wasted += p.wasted;
      agg.playerGames++;
    });
    const sorted = r.scores.slice().sort((a, b) => b - a);
    agg.scoreMargin.push(sorted[0] - sorted[1]);
    for (const h of r.stats.headlineSwing) { (agg.headlines[h.id] ||= []).push(h.d); }
    for (const c of r.stats.conspiracySwing) { (agg.conspiracies[c.id] ||= []).push(c.d); }
    for (const s of r.stats.sidePicks) {
      const e = (agg.sides[s.id] ||= { a: 0, b: 0 });
      if (s.side === 0) e.a++; else e.b++;
    }
  }
  const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
  return {
    games,
    avgRounds: mean(agg.rounds), sdRounds: sd(agg.rounds),
    timeoutRate: agg.timeouts / games, tieRate: agg.ties / games,
    seatWinRate: agg.seatWins.map((w) => w / games),
    policyWinRate: Object.fromEntries(Object.keys(agg.policyWins).map((k) => [k, agg.policyWins[k] / agg.policyGames[k]])),
    l3Rate: agg.l3 / agg.playerGames, l5Rate: agg.l5 / agg.playerGames,
    avgWasted: agg.wasted / agg.playerGames,
    avgDeadZones: agg.deadZones / games,
    avgMargin: mean(agg.scoreMargin),
    headlineSwing: Object.fromEntries(Object.entries(agg.headlines).map(([k, v]) => [k, { n: v.length, mean: mean(v) }])),
    conspiracySwing: Object.fromEntries(Object.entries(agg.conspiracies).map(([k, v]) => [k, { n: v.length, mean: mean(v) }])),
    sides: agg.sides,
  };
}

export const SIM_POLICIES = ['greedy', 'random', 'spread', ...IDEOLOGUES.map((k) => 'focus:' + k)];
export function policyLabel(p) {
  if (p.startsWith('focus:')) return IDEO[p.slice(6)].short + ' focus';
  return { greedy: 'Greedy (resource-fit)', random: 'Random answers', spread: 'Spread ideologies' }[p] || p;
}
