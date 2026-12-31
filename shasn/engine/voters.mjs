// Digital Voter Card deck (for "phone-only" play without the physical deck,
// and for the simulator). 60 cards, generated deterministically so every
// resource type appears equally often across the deck.
//   1-voter: 2 resources      (2 / voter)
//   2-voter: 4 resources      (2 / voter)
//   3-voter: 5–6 resources    (~1.8 / voter, but rigid typing)
const VT = ['funds', 'clout', 'media', 'trust'];

function vcard(voters, list) {
  const cost = {};
  for (const r of list) cost[r] = (cost[r] || 0) + 1;
  return { voters, cost };
}

function buildVoterDeck() {
  const out = [];
  const next = (i, k) => VT[(i + k) % 4];
  // ---- 1 voter (22) ----
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) out.push(vcard(1, [VT[i], 'any']));
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) out.push(vcard(1, [VT[i], VT[j]]));
  for (let i = 0; i < 4; i++) out.push(vcard(1, [VT[i], VT[i]]));
  // ---- 2 voters (24) ----
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) out.push(vcard(2, [VT[i], VT[i], VT[j], 'any']));
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) out.push(vcard(2, [VT[i], VT[i], VT[j], VT[j]]));
  for (let skip = 0; skip < 4; skip++) out.push(vcard(2, [...VT.filter((_, k) => k !== skip), 'any']));
  out.push(vcard(2, [...VT]));
  out.push(vcard(2, [...VT]));
  // ---- 3 voters (14) ----
  for (let i = 0; i < 4; i++) out.push(vcard(3, [VT[i], VT[i], next(i, 1), next(i, 2), next(i, 3)]));
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) out.push(vcard(3, [VT[i], VT[i], VT[j], VT[j], 'any', 'any']));
  for (let i = 0; i < 4; i++) out.push(vcard(3, [VT[i], VT[i], VT[i], next(i, 1), next(i, 1)]));
  return out.map((c, i) => ({ id: 'V' + String(i + 1).padStart(2, '0'), ...c }));
}

export const VOTER_DECK = buildVoterDeck();

export function voterCost(card) {
  return Object.values(card.cost).reduce((a, b) => a + b, 0);
}
