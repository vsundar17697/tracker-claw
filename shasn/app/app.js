/* Ballot Fever — pass-the-phone companion + custom packs for SHASN.
   Engine globals (IDEO, POWERS, buildIdeologyDeck, …) and DATA are injected by scripts/build.mjs. */

const STORE_KEY = 'ballotfever:v1';
const PLAYER_COLORS = ['#e4572e', '#17a2b8', '#f2a541', '#7d8597', '#3a86ff'];
const MAX_UNDO = 25;

// ------------------------------------------------------------------ state
const blankSetup = () => ({
  players: [{ name: '', color: PLAYER_COLORS[0] }, { name: '', color: PLAYER_COLORS[1] }, { name: '', color: PLAYER_COLORS[2] }, { name: '', color: PLAYER_COLORS[3] }],
  p1: 0,
  packs: ['ai', 'war', 'money', 'culture'],
  maxSpice: 3, mature: true, trigger: true,
  mode: 'companion', trackRes: false, trackBoard: false,
  useHeadlines: true, useConspiracies: true, elites: false, seatComp: true, patch: false, balance: true, timer: 0,
});

let S = {
  view: 'home', tab: 'turn', modal: null, toast: null,
  setup: blankSetup(),
  settings: { disabled: [], custom: [], theme: '' },
  game: null,
  undo: [],
  lib: { pack: 'all', ideo: 'all', q: '', spice: 0 },
  lab: { packs: null, players: 4, games: 400, kind: 'mirror', patch: false, running: false, progress: 0, result: null },
  peek: {},
};

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d.settings) S.settings = { ...S.settings, ...d.settings };
    if (d.setup) S.setup = { ...blankSetup(), ...d.setup };
    if (d.game) S.game = d.game;
  } catch (e) { /* storage unavailable: play continues in memory */ }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ settings: S.settings, setup: S.setup, game: S.game })); } catch (e) { /* ignore */ }
}

// ------------------------------------------------------------------ data lookups
const PACKS = DATA.packs;
const DOMAINS = PACKS.filter((p) => p.cards.length);
let CARD = {}, HEAD = {}, CONS = {}, VOTER = {};
function rebuildIndex() {
  CARD = {}; HEAD = {}; CONS = {};
  for (const p of allPacks()) {
    for (const c of p.cards) CARD[c.id] = c;
    for (const h of p.headlines) HEAD[h.id] = h;
    for (const c of p.conspiracies) CONS[c.id] = c;
  }
  VOTER = Object.fromEntries(VOTER_DECK.map((v) => [v.id, v]));
}
function customPack() {
  const cards = (S.settings.custom || []).map((c) => ({ ...c, a: { ...c.a, res: parsePayout(c.a.pay) }, b: { ...c.b, res: parsePayout(c.b.pay) } }));
  return { id: 'custom', name: 'Your Custom Cards', icon: '✍️', color: '#888', blurb: 'Cards you wrote in the Card Library.', cards, headlines: [], conspiracies: [] };
}
function allPacks() {
  const cp = customPack();
  return cp.cards.length ? [...PACKS, cp] : PACKS;
}
const packById = (id) => allPacks().find((p) => p.id === id);

// ------------------------------------------------------------------ helpers
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sum = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0);
const resTotal = (p) => RESOURCES.reduce((s, r) => s + (p.res[r] || 0), 0);
const initial = (n) => (n || '?').trim().charAt(0).toUpperCase();
const pname = (i) => (S.game ? S.game.players[i].name : '');

function resChips(obj, opts = {}) {
  const out = [];
  for (const r of [...RESOURCES, 'any']) for (let k = 0; k < (obj[r] || 0); k++) out.push(`<span class="res ${r}" title="${RES[r].name}">${RES[r].letter}</span>`);
  if (!out.length) return opts.empty ?? '<span class="muted small">nothing</span>';
  return `<span class="res-row">${out.join('')}</span>`;
}
function resText(obj) {
  const parts = [];
  for (const r of [...RESOURCES, 'any']) if (obj[r]) parts.push(`${obj[r]} ${r === 'any' ? 'any' : RES[r].short}`);
  return parts.join(' + ') || 'nothing';
}
function spiceText(n) { return '🌶'.repeat(n || 1); }
function ideoTag(k, label) { return `<span class="ideo-tag c-${k}">${esc(label ?? IDEO[k].name)}</span>`; }
function avatar(p, size = 64) {
  return `<span class="avatar" style="background:${p.color};width:${size}px;height:${size}px;font-size:${size / 2.2}px">${esc(initial(p.name))}</span>`;
}
function toast(msg) {
  S.toast = msg; render();
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { S.toast = null; render(); }, 2200);
}
function snapshot() {
  S.undo.push(JSON.stringify(S.game));
  if (S.undo.length > MAX_UNDO) S.undo.shift();
}

// ------------------------------------------------------------------ game creation
function setupDeckOpts(st = S.setup) {
  return { packs: st.packs, maxSpice: st.maxSpice, mature: st.mature, trigger: st.trigger, balance: st.balance, disabled: S.settings.disabled, seed: String(Date.now()) };
}
function previewDeck(st = S.setup) { return buildIdeologyDeck(allPacks(), { ...setupDeckOpts(st), seed: 'preview' }); }

function startGame() {
  const st = S.setup;
  const named = st.players.map((p, i) => ({ ...p, name: p.name.trim() || `Player ${i + 1}` }));
  const N = named.length;
  const order = named.map((_, i) => named[(st.p1 + i) % N]);
  const deck = shuffle(buildIdeologyDeck(allPacks(), setupDeckOpts()).map((c) => c.id));
  const sel = allPacks().filter((p) => st.packs.includes(p.id) || p.id === 'core');
  const trackRes = st.mode === 'phone' ? true : st.trackRes;
  const trackBoard = st.mode === 'phone' ? true : st.trackBoard;
  const g = {
    v: 1, started: Date.now(),
    opts: { ...st, trackRes, trackBoard },
    players: order.map((p, i) => ({
      name: p.name, color: p.color, res: { funds: 0, clout: 0, media: 0, trust: 0 }, cap: RESOURCE_CAP,
      ideo: emptyIdeoCounts(), answers: [], hand: [], startRes: i + 1, startVoters: st.seatComp ? (SEAT_COMP_VOTERS[N] || [])[i] || 0 : 0,
    })),
    active: 0, round: 1, turn: 1, phase: 'start',
    decks: {
      ideo: deck, ideoDiscard: [],
      head: st.useHeadlines ? shuffle(sel.flatMap((p) => p.headlines.map((h) => h.id))) : [], headDiscard: [],
      con: st.useConspiracies ? shuffle(sel.flatMap((p) => p.conspiracies.map((h) => h.id))) : [], conDiscard: [],
      voter: shuffle(VOTER_DECK.map((v) => v.id)), voterDiscard: [], market: [],
    },
    current: null, queue: [], hIndex: 0, used: {}, log: [], ended: false,
    zones: ZONES.map((z) => ({ id: z.id, count: Array(N).fill(0), vol: Array(N).fill(0) })),
  };
  refillMarket(g);
  S.game = g; S.undo = []; S.view = 'game'; S.tab = 'turn'; S.modal = null;
  logEv(`Game started · ${N} players · ${deck.length} Ideology cards from ${st.packs.map((id) => packById(id)?.name).join(', ')}`);
  save(); render();
}
function refillMarket(g) {
  while (g.decks.market.length < 3) {
    if (!g.decks.voter.length) { g.decks.voter = shuffle(g.decks.voterDiscard); g.decks.voterDiscard = []; }
    if (!g.decks.voter.length) break;
    g.decks.market.push(g.decks.voter.pop());
  }
}
function logEv(text, kind = '') { S.game.log.unshift({ t: text, k: kind, r: S.game.round, at: Date.now() }); }

// ------------------------------------------------------------------ turn engine
const G = () => S.game;
const N = () => G().players.length;
const readerOf = (i) => (i - 1 + N()) % N();
const activeP = () => G().players[G().active];

function drawIdeology() {
  const g = G();
  if (!g.decks.ideo.length) {
    g.decks.ideo = shuffle(g.decks.ideoDiscard); g.decks.ideoDiscard = [];
    logEv('Ideology deck reshuffled.');
  }
  const id = g.decks.ideo.pop();
  g.current = id ? { id, flip: Math.random() < 0.5, picked: null } : null;
}
function displaySides(cur) {
  const c = CARD[cur.id];
  return cur.flip ? [{ s: c.b, key: 'b' }, { s: c.a, key: 'a' }] : [{ s: c.a, key: 'a' }, { s: c.b, key: 'b' }];
}

function scores() {
  const g = G();
  return g.players.map((_, i) => g.zones.reduce((s, z, zi) => s + (zoneOwner(zi) === i ? ZONES[zi].maj : 0), 0));
}
function zoneOwner(zi) {
  const z = G().zones[zi];
  const maj = ZONES[zi].maj;
  const k = z.count.findIndex((c) => c >= maj);
  return k >= 0 ? k : null;
}
function zoneRights(zi) {
  const z = G().zones[zi];
  const m = Math.max(...z.count);
  if (m <= 0) return null;
  const who = z.count.map((c, i) => (c === m ? i : -1)).filter((i) => i >= 0);
  return who.length === 1 ? who[0] : null;
}
const zoneFilled = (zi) => G().zones[zi].count.reduce((a, b) => a + b, 0);
const zoneVolFilled = (zi) => G().zones[zi].vol.reduce((a, b) => a + b, 0);
function boardResolved() {
  return G().zones.every((z, zi) => zoneOwner(zi) !== null || zoneFilled(zi) >= ZONES[zi].cap);
}

function chooseAnswer(slot) {
  const g = G();
  snapshot();
  const sides = displaySides(g.current);
  const pick = sides[slot];
  const other = sides[1 - slot];
  const p = activeP();
  const before = { ...p.ideo };
  p.ideo[pick.s.ideo]++;
  p.answers.push({ id: g.current.id, side: pick.key });
  const printed = { ...pick.s.res };
  const elites = g.opts.elites ? eliteStatus(p.ideo).map((e) => e.key) : [];
  const doubled = elites.includes('lobbyist');
  const gain = {};
  for (const [r, n] of Object.entries(printed)) gain[r] = (gain[r] || 0) + n * (doubled ? 2 : 1);
  const passive = passiveBonus(p.ideo);
  const d = diffUnlocks(before, p.ideo);
  g.current.picked = { key: pick.key, ideo: pick.s.ideo, other: other.s.ideo, gain, passive, doubled, d, anyLeft: gain.any || 0 };
  if (g.opts.trackRes) {
    for (const r of RESOURCES) p.res[r] += (gain[r] || 0) + (passive[r] || 0);
  }
  g.decks.ideoDiscard.push(g.current.id);
  logEv(`${p.name} answered “${CARD[g.current.id].q}” → ${IDEO[pick.s.ideo].short} (${resText(gain)}${sum(passive) ? ' + passive ' + resText(passive) : ''})`, pick.s.ideo);
  for (const u of d.gained) logEv(`🔓 ${p.name} unlocked ${IDEO[u.ideo].short} L${u.level}: ${u.name}`, u.ideo);
  if (g.opts.elites) for (const e of d.eliteGained) logEv(`👑 ${p.name} became ${e.name}`);
  g.phase = 'reveal';
  save(); render();
}

function endTurn() {
  const g = G();
  snapshot();
  if (g.queue.length) { g.phase = 'headline'; g.hIndex = 0; g.hApplied = false; save(); render(); return; }
  advance();
}
function advance() {
  const g = G();
  g.queue = []; g.hIndex = 0;
  if (g.opts.trackRes && g.players.some((p) => resTotal(p) > p.cap)) { S.modal = { type: 'cap' }; }
  g.active = (g.active + 1) % N();
  if (g.active === 0) g.round++;
  g.turn++;
  g.used = {};
  g.current = null;
  g.phase = 'handoff';
  S.tab = 'turn';
  if (g.opts.trackBoard && boardResolved() && !g.ended) S.modal = { type: 'gameover' };
  save(); render();
}
function queueHeadline(pi) {
  const g = G();
  if (!g.opts.useHeadlines) { toast('Headlines are off for this game'); return; }
  g.queue.push(pi);
  toast(`Headline queued for ${g.players[pi].name} — resolves at end of turn`);
}

// ------------------------------------------------------------------ effects
function effectCtx(actor) {
  const g = G();
  return {
    players: g.players, actor,
    scores: g.opts.trackBoard ? scores() : g.players.map(() => 0),
    ideoCounts: g.players.map((p) => p.ideo),
    resTotals: g.players.map(resTotal),
  };
}
function needsTable(who) {
  const g = G();
  if (['leader', 'trailer'].includes(who) && !g.opts.trackBoard) return true;
  if (['richest', 'poorest'].includes(who) && !g.opts.trackRes) return true;
  return false;
}
// Returns { lines: [html], auto: fn } describing what the card does to whom.
function planEffects(card, actor) {
  const g = G();
  const lines = [];
  const autoOps = [];
  const place = [];
  const nm = (ks) => ks.length ? ks.map((k) => `<b>${esc(g.players[k].name)}</b>`).join(', ') : '<i>nobody</i>';
  for (const e of card.fx || []) {
    let targets = [];
    if (e.who) targets = needsTable(e.who) ? null : selectPlayers(e.who, effectCtx(actor));
    const tgt = targets === null ? `<b>${esc(whoText(e.who))}</b> (decide at the table)` : nm(targets);
    switch (e.op) {
      case 'res': {
        const typed = Object.fromEntries(Object.entries(e.d).filter(([r]) => r !== 'any'));
        const anyN = e.d.any || 0;
        const parts = [];
        if (sum(typed)) parts.push(`${Object.values(typed)[0] > 0 ? 'gain' : 'lose'} ${resText(Object.fromEntries(Object.entries(typed).map(([r, n]) => [r, Math.abs(n)])))}`);
        if (anyN) parts.push(`${anyN > 0 ? 'gain' : 'lose'} any ${Math.abs(anyN)}`);
        lines.push(`${tgt}: ${parts.join(', ')}`);
        if (targets && sum(typed)) autoOps.push(() => { for (const k of targets) for (const [r, n] of Object.entries(typed)) g.players[k].res[r] = Math.max(0, g.players[k].res[r] + n); });
        break;
      }
      case 'voters': lines.push(`${tgt}: place ${e.n} free voter${e.n > 1 ? 's' : ''} (split allowed, not in Volatile Areas unless you choose)`);
        if (targets && g.opts.trackBoard) for (const k of targets) place.push({ i: k, n: e.n });
        break;
      case 'discard': lines.push(`${tgt}: discard ${e.n} of their own non-Volatile voter${e.n > 1 ? 's' : ''}`); break;
      case 'hit': lines.push(`<b>${esc(g.players[actor].name)}</b> discards ${e.n} opponent voter${e.n > 1 ? 's' : ''} (majority voters allowed, never Volatile)`); break;
      case 'convert': lines.push(`<b>${esc(g.players[actor].name)}</b> converts ${e.n} opponent voter${e.n > 1 ? 's' : ''} into their own (same spot)`); break;
      case 'evict': lines.push(`<b>${esc(g.players[actor].name)}</b> evicts ${e.n} voter${e.n > 1 ? 's' : ''}; owners re-place them on their next turn or lose them`); break;
      case 'snatch': lines.push(`<b>${esc(g.players[actor].name)}</b> snatches ${e.n} resource${e.n > 1 ? 's' : ''} from ${e.from ? whoText(e.from) : 'one opponent'}`); break;
      case 'tax': lines.push(`Every other player pays <b>${esc(g.players[actor].name)}</b> any ${e.n} resource`); break;
      case 'auction': lines.push(`Auction ${e.n} free voters — bid in resources, minimum 3, highest bid wins (bid up to your cap; pay over later turns with an IOU)`); break;
      case 'cap': lines.push(`${tgt}: resource cap ${e.delta > 0 ? '+' : ''}${e.delta} for the rest of the game`);
        if (targets) autoOps.push(() => { for (const k of targets) g.players[k].cap += e.delta; });
        break;
      default: break;
    }
  }
  return { lines, place, auto: () => autoOps.forEach((f) => f()) };
}

// ------------------------------------------------------------------ rendering
const ICONS = {
  turn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  players: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5c2.6.2 4.4 2 5 5"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="11" height="15" rx="2" transform="rotate(-8 8 13)"/><rect x="10" y="4" width="11" height="15" rx="2" transform="rotate(8 15 11)"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
};

function render() {
  const app = document.getElementById('app');
  let html = '';
  if (S.view === 'home') html = vHome();
  else if (S.view === 'setup') html = vSetup();
  else if (S.view === 'game' && S.game) html = vGame();
  else if (S.view === 'library') html = vLibrary();
  else if (S.view === 'lab') html = vLab();
  else if (S.view === 'rules') html = vRulesPage();
  else html = vHome();
  app.innerHTML = html;
  const m = document.getElementById('modal-root');
  m.innerHTML = S.modal ? `<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${vModal()}</div></div>` : '';
  document.getElementById('toast-root').innerHTML = S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '';
}

function topbar(title, back = 'home', right = '') {
  return `<header class="topbar">
    ${back ? `<button class="icon-btn" data-act="go" data-v="${back}" aria-label="Back">‹</button>` : ''}
    <div class="grow brand">${title}</div>${right}</header>`;
}

// ---------------- home
function vHome() {
  const g = S.game;
  const total = DOMAINS.reduce((s, p) => s + p.cards.length, 0);
  return `
  <section class="hero">
    <span class="eyebrow">A companion &amp; card expansion for SHASN</span>
    <h1>Ballot<br><span class="ink">Fever</span><span class="inkmark" aria-hidden="true"></span></h1>
    <p class="muted">${DOMAINS.length} domains of ${total} polarising Ideology cards, live Headlines and Conspiracies, power tracking and a full pass-the-phone turn flow. Pick your battlegrounds and hand the phone around.</p>
  </section>
  <nav class="menu">
    ${g && !g.ended ? `<button class="btn primary" data-act="resume"><span><b>Resume campaign</b><span class="sub">Round ${g.round} · ${esc(g.players[g.active].name)} to play</span></span><span>›</span></button>` : ''}
    <button class="btn ${g && !g.ended ? '' : 'primary'}" data-act="go" data-v="setup"><span><b>New campaign</b><span class="sub">Players, domains, spice level, house rules</span></span><span>›</span></button>
    <button class="btn" data-act="go" data-v="library"><span><b>Card library</b><span class="sub">Browse, switch off, or write your own cards</span></span><span>›</span></button>
    <button class="btn" data-act="go" data-v="lab"><span><b>Balance lab</b><span class="sub">Simulate hundreds of games on any deck</span></span><span>›</span></button>
    <button class="btn" data-act="go" data-v="rules"><span><b>Rules &amp; powers</b><span class="sub">Turn order, Ideologue powers, Elites, glossary</span></span><span>›</span></button>
  </nav>
  <div class="section">
    <span class="eyebrow">Theme</span>
    <div class="seg" role="group" aria-label="Theme">
      ${['', 'light', 'dark'].map((t) => `<button class="${S.settings.theme === t ? 'on' : ''}" data-act="theme" data-v="${t}">${t || 'System'}</button>`).join('')}
    </div>
    <p class="small muted">Fan-made and unofficial. You need a copy of SHASN for the board, voter pegs and resource tokens — or switch to Phone-only mode to track everything here.</p>
  </div>`;
}

// ---------------- setup
function vSetup() {
  const st = S.setup;
  const deck = previewDeck();
  const stats = deckStats(deck);
  const nP = st.players.length;
  const warn = deck.length < 20 ? `<p class="small" style="color:var(--bad)">Only ${deck.length} cards — add more domains or relax the filters so the deck lasts a full game (≈${nP * 13}+ turns).</p>` : '';
  return `${topbar('New campaign')}
  <div class="stack-lg" style="padding-top:16px">
    <section class="stack">
      <div class="row-between"><h2>Candidates</h2><span class="eyebrow">${nP} players · seat order clockwise</span></div>
      ${st.players.map((p, i) => `
        <div class="player-row">
          <button class="swatch" style="background:${p.color}" data-act="cycleColor" data-i="${i}" aria-label="Change colour"></button>
          <input type="text" id="pname-${i}" value="${esc(p.name)}" placeholder="Player ${i + 1}" data-bind="pname" data-i="${i}" maxlength="18" autocomplete="off">
          <button class="chip ${st.p1 === i ? 'on' : ''}" data-act="setP1" data-i="${i}" aria-label="Make player 1">${st.p1 === i ? 'P1' : 'P1?'}</button>
          <button class="icon-btn" data-act="rmPlayer" data-i="${i}" ${nP <= 2 ? 'disabled' : ''} aria-label="Remove">×</button>
        </div>`).join('')}
      <div class="row">
        <button class="btn sm" data-act="addPlayer" ${nP >= 5 ? 'disabled' : ''}>+ Add player</button>
        <button class="btn sm ghost" data-act="randomP1">🎲 Random Player 1</button>
      </div>
      <p class="small muted">Rulebook: vote for Player 1 (no voting for yourself). The player to each person's <b>right</b> reads their Ideology card — so seat order matters.</p>
    </section>

    <section class="stack">
      <div class="row-between"><h2>Battlegrounds</h2><button class="btn sm ghost" data-act="allPacks">${st.packs.length === DOMAINS.length ? 'Clear' : 'All'}</button></div>
      <div class="domain-grid">
        ${[...DOMAINS, ...(customPack().cards.length ? [customPack()] : [])].map((p) => {
          const on = st.packs.includes(p.id);
          const hot = p.cards.filter((c) => c.spice === 3).length;
          return `<button class="domain ${on ? 'on' : ''}" data-act="togglePack" data-v="${p.id}" aria-pressed="${on}">
            <span class="tick">${on ? '✓' : ''}</span><span class="ico">${p.icon}</span>
            <span class="nm">${esc(p.name)}</span><span class="bl">${esc(p.blurb)}</span>
            <span class="eyebrow">${p.cards.length} cards · ${hot} 🌶🌶🌶</span></button>`;
        }).join('')}
      </div>
    </section>

    <section class="stack">
      <h2>Heat level</h2>
      <div class="seg" role="group" aria-label="Maximum spice">
        ${[1, 2, 3].map((n) => `<button class="${st.maxSpice === n ? 'on' : ''}" data-act="setOpt" data-k="maxSpice" data-v="${n}">${spiceText(n)} ${['Mild', 'Hot', 'Nuclear'][n - 1]}</button>`).join('')}
      </div>
      ${sw('mature', 'Mature themes', 'Sexuality, religion, abortion, identity flashpoints', st.mature)}
      ${sw('trigger', 'Trigger-warning cards', 'War crimes, violence, suicide, sexual violence', st.trigger)}
      ${sw('balance', 'Auto-balance the deck', 'Trims cards so all four Ideologues appear equally after filtering', st.balance)}
      <div class="panel">
        <div class="row-between"><b>${deck.length} Ideology cards</b><span class="small muted">${stats.spice[3]} nuclear · ${stats.adv} advisory</span></div>
        <div class="row small">${IDEOLOGUES.map((k) => `${ideoTag(k, IDEO[k].short)} <span class="num">${stats.sides[k]}</span>`).join(' ')}</div>
        ${warn}
      </div>
    </section>

    <section class="stack">
      <h2>How you're playing</h2>
      <div class="seg" role="group" aria-label="Mode">
        <button class="${st.mode === 'companion' ? 'on' : ''}" data-act="setOpt" data-k="mode" data-v="companion">With the board</button>
        <button class="${st.mode === 'phone' ? 'on' : ''}" data-act="setOpt" data-k="mode" data-v="phone">Phone-only</button>
      </div>
      <p class="small muted">${st.mode === 'phone' ? 'The phone tracks resources, the voter-card market and all nine zones. Use coins or paper for the map if you like.' : 'Use your physical board, pegs and tokens. The phone runs the Ideology, Headline and Conspiracy decks, hidden hands and power tracking.'}</p>
      ${st.mode === 'companion' ? sw('trackRes', 'Track resources on the phone too', 'Auto-pays answers and passives; warns at the 12 cap', st.trackRes) + sw('trackBoard', 'Track zones on the phone too', 'Enables auto scoring, leader detection and game-end alert', st.trackBoard) : ''}
      ${sw('useHeadlines', 'Headline deck', 'Drawn when a voter lands in a Volatile Area', st.useHeadlines)}
      ${sw('useConspiracies', 'Conspiracy deck', 'Bought for 4–5 resources, kept hidden on the phone', st.useConspiracies)}
      ${sw('seatComp', 'Seat compensation (sim-tuned)', `Later seats start with free voters: ${(SEAT_COMP_VOTERS[nP] || []).join(' / ')}`, st.seatComp)}
      ${sw('patch', 'Power patch (sim-tuned)', 'Capitalist Prospecting usable twice per turn — boosts the weakest Ideologue in bot play', st.patch)}
      ${sw('elites', 'Elites add-on', 'Auto-detects Elite status (needs the Elite promo cards)', st.elites)}
      <label class="field">Debate timer after the question is read
        <select id="timer" data-bind="timer">${[0, 30, 60, 90].map((n) => `<option value="${n}" ${st.timer === n ? 'selected' : ''}>${n ? n + ' seconds' : 'Off'}</option>`).join('')}</select>
      </label>
    </section>
    <button class="btn primary big block" data-act="start" ${deck.length < 4 || !st.packs.length ? 'disabled' : ''}>Start the campaign</button>
  </div>`;
}
function sw(k, title, sub, on) {
  return `<label class="switch"><span class="lbl"><b>${title}</b><span class="small muted">${sub}</span></span><input type="checkbox" id="opt-${k}" data-bind="opt" data-k="${k}" ${on ? 'checked' : ''}></label>`;
}

// ---------------- game shell
function vGame() {
  const g = G();
  const p = activeP();
  const tabs = [['turn', 'Turn'], ['board', g.opts.trackBoard ? 'Board' : 'Score'], ['players', 'Players'], ['hand', 'Hands'], ['more', 'More']];
  let body = '';
  if (S.tab === 'turn') body = vTurn();
  else if (S.tab === 'board') body = vBoard();
  else if (S.tab === 'players') body = vPlayers();
  else if (S.tab === 'hand') body = vHands();
  else body = vMore();
  return `${topbar(`<span class="row" style="gap:8px"><span class="pdot" style="background:${p.color}"></span>${esc(p.name)}</span>`, 'home',
    `<span class="eyebrow">Round ${g.round}</span>${S.undo.length ? '<button class="btn sm ghost" data-act="undo">Undo</button>' : ''}`)}
  <div class="stack-lg" style="padding-top:14px">${body}</div>
  <nav class="tabbar"><div class="inner">${tabs.map(([k, l]) => `<button class="tab ${S.tab === k ? 'on' : ''}" data-act="tab" data-v="${k}">${ICONS[k]}<span>${l}</span>${k === 'turn' && g.queue.length ? `<span class="dot">${g.queue.length}</span>` : ''}</button>`).join('')}</div></nav>`;
}

// ---------------- turn phases
function vTurn() {
  const g = G();
  switch (g.phase) {
    case 'start': return vStart();
    case 'handoff': return vHandoff();
    case 'reader': return vReader();
    case 'reveal': return vReveal();
    case 'actions': return vActions();
    case 'headline': return vHeadline();
    default: return vHandoff();
  }
}
function vStart() {
  const g = G();
  return `<section class="stack">
    <span class="eyebrow">Before round 1</span>
    <h2>Opening positions</h2>
    <p class="muted">Turn order is clockwise from Player 1. To offset first-player advantage each player takes starting resources of their choice${g.opts.seatComp ? ', and later seats also place free voters (seat compensation)' : ''}.</p>
    <div class="stack">${g.players.map((p, i) => `
      <div class="panel">
        <div class="row-between"><span class="row">${avatar(p, 32)}<b>${esc(p.name)}</b></span><span class="eyebrow">Seat ${i + 1}</span></div>
        <div class="small">Takes <b>${p.startRes}</b> resource${p.startRes > 1 ? 's' : ''} of their choice${p.startVoters ? ` · places <b>${p.startVoters}</b> free voter${p.startVoters > 1 ? 's' : ''} anywhere (not Volatile)` : ''}</div>
        ${g.opts.trackRes ? resStepper(i) + `<div class="small muted">${resTotal(p)} / ${p.startRes} chosen</div>` : ''}
      </div>`).join('')}</div>
    ${g.opts.trackBoard && g.players.some((p) => p.startVoters) ? '<p class="small muted">Add the free voters on the Board tab.</p>' : ''}
    <button class="btn primary big block" data-act="beginPlay">Begin round 1</button>
  </section>`;
}
function vHandoff() {
  const g = G();
  const a = activeP();
  const r = g.players[readerOf(g.active)];
  const canPlay = g.opts.useConspiracies && g.players.some((p) => p.hand.length);
  return `<section class="handoff">
    <span class="role">Pass the phone to the reader</span>
    ${avatar(r, 72)}
    <div class="who">${esc(r.name)}</div>
    <p class="muted" style="max-width:32ch">You'll read <b>${esc(a.name)}</b>'s Ideology card aloud. Don't let them see the screen.</p>
    <button class="btn primary big block" data-act="toReader">I'm ${esc(r.name)} — show the card</button>
    ${canPlay ? `<button class="btn block" data-act="tab" data-v="hand">Someone plays a Conspiracy first</button>` : ''}
    <span class="small muted">Turn ${g.turn} · ${g.decks.ideo.length} cards left in the Ideology deck</span>
  </section>`;
}
function vReader() {
  const g = G();
  const a = activeP();
  if (!g.current) return '<p>The Ideology deck is empty.</p>';
  const c = CARD[g.current.id];
  const sides = displaySides(g.current);
  const pack = packById(c.pack);
  const showIdeo = S.peek.reader;
  return `<section class="stack">
    <div class="stack" style="gap:2px"><span class="eyebrow">Read aloud to ${esc(a.name)}</span><span class="small muted">${pack ? pack.icon + ' ' + esc(pack.name) : ''}</span></div>
    <article class="icard">
      <div class="q"><div class="meta"><span class="spice">${spiceText(c.spice)}</span>${c.adv ? `<span class="badge ${c.adv}">${c.adv === 'm' ? 'Mature' : 'Trigger warning'}</span>` : ''}</div><h2>${esc(c.q)}</h2></div>
      <div class="ans">${sides.map((x, i) => `
        <button class="answer ${showIdeo ? 'band c-' + x.s.ideo : ''}" data-act="choose" data-i="${i}">
          <span class="lab">ANSWER ${i ? 'B' : 'A'}</span>
          <span class="txt">${esc(x.s.text)}</span>
          ${showIdeo ? `<span class="foot">${ideoTag(x.s.ideo)}${resChips(x.s.res)}</span>` : ''}
        </button>`).join('')}</div>
    </article>
    <p class="small muted">Read the question and both answers. When ${esc(a.name)} decides, tap their answer.</p>
    ${g.opts.timer ? `<button class="btn block" data-act="timer">⏱ Start ${g.opts.timer}s table debate</button><div id="timer-out" class="small muted" aria-live="polite"></div>` : ''}
    <div class="row">
      <button class="btn sm" data-act="peekReader">${showIdeo ? 'Hide' : 'Reader: show'} Ideologues &amp; payouts</button>
      <button class="btn sm" data-act="redraw">Redraw (pay ${REDRAW_COST})</button>
    </div>
  </section>`;
}
function vReveal() {
  const g = G();
  const p = activeP();
  const cur = g.current;
  const pk = cur.picked;
  const c = CARD[cur.id];
  const sides = displaySides(cur);
  const chosen = sides.find((x) => x.key === pk.key);
  const notChosen = sides.find((x) => x.key !== pk.key);
  const unlocks = pk.d.gained.map((u) => `<div class="unlock c-${u.ideo}"><span class="eyebrow">Unlocked · ${IDEO[u.ideo].short} level ${u.level}</span><b>${esc(u.name)}</b><span class="small">${esc(powerText(u))}</span></div>`).join('');
  const elites = g.opts.elites ? [...pk.d.eliteGained.map((e) => `<div class="unlock c-${pk.ideo}"><span class="eyebrow">Elite status gained</span><b>${esc(e.name)}</b><span class="small">${esc(e.text)}</span></div>`),
    ...pk.d.eliteLost.map((e) => `<div class="unlock c-sup"><span class="eyebrow">Elite status lost</span><b>${esc(e.name)}</b></div>`)].join('') : '';
  return `<section class="stack">
    <span class="eyebrow" style="text-align:center">Show the table</span>
    <div class="stamp-wrap"><div class="stamp c-${pk.ideo}"><small>${esc(p.name)} sided with</small>${esc(IDEO[pk.ideo].name)}</div></div>
    <article class="icard">
      <div class="q"><h2>${esc(c.q)}</h2></div>
      <div class="answer band c-${pk.ideo}"><span class="txt">“${esc(chosen.s.text)}”</span></div>
    </article>
    <div class="panel">
      <div class="row-between"><b>${g.opts.trackRes ? 'Added to' : 'Take from the reserve for'} ${esc(p.name)}</b>${pk.doubled ? '<span class="badge m">Lobbyist ×2</span>' : ''}</div>
      <div class="gain">${resChips(pk.gain)} ${sum(pk.passive) ? `<span class="muted small">+ passive</span> ${resChips(pk.passive)}` : ''}</div>
      ${pk.gain.any && g.opts.trackRes ? `<div class="stack"><span class="small">Choose ${pk.anyLeft} “any” resource${pk.anyLeft === 1 ? '' : 's'}:</span><div class="row">${RESOURCES.map((r) => `<button class="chip" data-act="pickAny" data-r="${r}" ${pk.anyLeft ? '' : 'disabled'}><span class="res ${r}">${RES[r].letter}</span>${RES[r].short}</button>`).join('')}</div></div>` : ''}
      ${g.opts.trackRes ? `<div class="row-between small"><span>Now holding ${resChips(p.res, { empty: '—' })}</span><span class="captag ${resTotal(p) > p.cap ? 'over' : ''}">${resTotal(p)}/${p.cap}</span></div>` : ''}
    </div>
    ${unlocks}${elites}
    <p class="small muted">The other answer was ${ideoTag(notChosen.s.ideo)} <span class="small">— “${esc(notChosen.s.text)}”</span></p>
    <button class="btn primary big block" data-act="toActions" ${g.opts.trackRes && pk.anyLeft ? 'disabled' : ''}>${esc(p.name)}'s actions</button>
  </section>`;
}
function powerUses(key) { return G().used[key] || 0; }
function powerText(u) { return S.game && S.game.opts.patch && u.ideo === 'cap' && u.level === 3 ? POWER_PATCH.text + ' (house rule)' : u.text; }
function vActions() {
  const g = G();
  const i = g.active;
  const p = activeP();
  const pw = unlockedPowers(p.ideo);
  const elites = g.opts.elites ? eliteStatus(p.ideo) : [];
  const topCon = g.decks.con[g.decks.con.length - 1];
  const limits = { 'cap3': g.opts.patch ? POWER_PATCH.capL3 : 1, 'cap5': 3, 'sup3': 2, 'sup5': 2, 'sho3': 2, 'sho5': 0, 'ide3': 2, 'ide5': 1 };
  return `<section class="stack">
    <div class="row-between"><h2>${esc(p.name)}'s move</h2>${g.opts.trackRes ? `<span class="captag ${resTotal(p) > p.cap ? 'over' : ''}">${resTotal(p)}/${p.cap}</span>` : ''}</div>
    ${g.opts.trackRes ? resStepper(i) : ''}
    ${g.opts.trackRes && resTotal(p) > p.cap ? `<p class="small" style="color:var(--bad)">Over the resource cap — discard down to ${p.cap} before doing anything else.</p>` : ''}
  </section>
  ${g.opts.mode === 'phone' ? vMarket() : ''}
  <section class="stack">
    <h3>Actions</h3>
    <div class="tiles">
      ${g.opts.trackBoard ? `<button class="tile" data-act="tab" data-v="board"><b>Place voters</b><span>Open the zone tracker</span></button>` : ''}
      ${g.opts.useHeadlines ? `<button class="tile ${g.queue.length ? 'hot' : ''}" data-act="volatile"><b>Volatile Area hit</b><span>${g.queue.length ? g.queue.length + ' Headline(s) queued' : 'A voter landed on a Volatile Area'}</span></button>` : ''}
      ${g.opts.useConspiracies ? `<button class="tile" data-act="buyCon" ${topCon ? '' : 'disabled'}><b>Buy Conspiracy</b><span>${topCon ? `Top card costs ${CONS[topCon].cost} (any)` : 'Deck empty'}</span></button>
      <button class="tile" data-act="tab" data-v="hand"><b>Play Conspiracy</b><span>${p.hand.length} in ${esc(p.name)}'s hand</span></button>` : ''}
      ${g.opts.trackRes ? `<button class="tile" data-act="trade"><b>Trade</b><span>Swap resources with a player</span></button>` : ''}
      <button class="tile" data-act="openRules"><b>Rules check</b><span>Gerrymandering, auctions, powers</span></button>
    </div>
  </section>
  <section class="stack">
    <h3>${esc(p.name)}'s powers</h3>
    ${pw.length || elites.length ? '' : '<p class="small muted">No powers yet. Collect 3 cards of one Ideologue for its Level 3 power; every 2 cards pay a passive resource each turn.</p>'}
    ${pw.map((u) => {
      const key = u.ideo + u.level;
      const lim = limits[key];
      return `<div class="unlock c-${u.ideo}"><div class="row-between"><b>${esc(u.name)}</b>${lim ? `<span class="row"><span class="num small">${powerUses(key)}/${lim}</span><button class="btn sm" data-act="usePower" data-k="${key}" ${powerUses(key) >= lim ? 'disabled' : ''}>Use</button></span>` : '<span class="small muted">passive</span>'}</div><span class="small">${esc(powerText(u))}</span></div>`;
    }).join('')}
    ${elites.map((e) => `<div class="unlock c-${e.need ? e.need[0] : 'cap'}"><span class="eyebrow">Elite</span><b>${esc(e.name)}</b><span class="small">${esc(e.text)}</span></div>`).join('')}
  </section>
  <button class="btn primary big block" data-act="endTurn" ${g.opts.trackRes && resTotal(p) > p.cap ? 'disabled' : ''}>End ${esc(p.name)}'s turn${g.queue.length ? ' → Headlines' : ''}</button>`;
}
function vMarket() {
  const g = G();
  const p = activeP();
  return `<section class="stack">
    <div class="row-between"><h3>Voter cards</h3><span class="eyebrow">${g.decks.voter.length} in deck</span></div>
    <div class="market">${g.decks.market.map((id, idx) => {
      const v = VOTER[id];
      const ok = canAfford(p, v.cost, discountsLeft());
      return `<button class="vcard ${ok ? '' : 'cant'}" data-act="buyVoter" data-i="${idx}">
        <span class="n">${v.voters}</span><span class="pegs">${'<i class="peg"></i>'.repeat(v.voters)}</span>
        ${resChips(v.cost)}<span class="small ${ok ? '' : 'muted'}">${ok ? 'Influence' : 'Short'}</span></button>`;
    }).join('')}</div>
  </section>`;
}
function discountsLeft() {
  const g = G(); const p = activeP();
  let d = 0;
  if (p.ideo.ide >= 3) d += 2 - powerUses('ide3');
  return Math.max(0, d);
}
function canAfford(p, cost, discounts = 0) {
  let short = 0;
  for (const r of RESOURCES) short += Math.max(0, (cost[r] || 0) - p.res[r]);
  const spare = RESOURCES.reduce((s, r) => s + Math.max(0, p.res[r] - (cost[r] || 0)), 0);
  short = Math.max(0, short - discounts);
  const leftDisc = Math.max(0, discounts - RESOURCES.reduce((s, r) => s + Math.max(0, (cost[r] || 0) - p.res[r]), 0));
  return short === 0 && spare >= Math.max(0, (cost.any || 0) - leftDisc);
}
function vHeadline() {
  const g = G();
  const who = g.queue[g.hIndex];
  if (!g.decks.head.length && g.decks.headDiscard.length) { g.decks.head = shuffle(g.decks.headDiscard); g.decks.headDiscard = []; }
  if (!g.currentHeadline) { g.currentHeadline = g.decks.head.pop() || null; g.hApplied = false; save(); }
  const h = HEAD[g.currentHeadline];
  if (!h) return `<section class="stack"><p>The Headline deck is empty.</p><button class="btn primary block" data-act="nextHeadline">Continue</button></section>`;
  const plan = planEffects(h, who);
  return `<section class="stack">
    <span class="eyebrow">Headline ${g.hIndex + 1} of ${g.queue.length} · triggered by ${esc(g.players[who].name)}</span>
    ${xcard(h, 'headline')}
    <div class="panel"><b>Resolve</b><ul class="step-list">${plan.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
    ${placeButtons(plan)}
    ${g.opts.trackRes ? `<button class="btn ${g.hApplied ? '' : 'primary'} block" data-act="applyHeadline" ${g.hApplied ? 'disabled' : ''}>${g.hApplied ? 'Fixed amounts applied' : 'Apply fixed resource changes'}</button><span class="small muted">“Any” amounts and voter moves are yours to adjust — use the steppers on the Players tab.</span>` : ''}
    </div>
    <button class="btn primary big block" data-act="nextHeadline">${g.hIndex + 1 < g.queue.length ? 'Next Headline' : 'Finish turn'}</button>
  </section>`;
}
function placeButtons(plan) {
  return plan.place.map((x) => `<button class="btn block" data-act="freePlace" data-i="${x.i}" data-n="${x.n}">Place ${x.n} free voter${x.n > 1 ? 's' : ''} for ${esc(G().players[x.i].name)}</button>`).join('');
}
function xcard(card, kind) {
  const pack = packById(card.pack);
  return `<article class="xcard ${kind}">
    <div class="hd"><h3>${esc(card.t)}</h3>${kind === 'headline' ? `<span class="tone">${card.tone === '+' ? 'Boon' : card.tone === '-' ? 'Blow' : 'Mixed'}</span>` : `<span class="tone">Cost ${card.cost}</span>`}</div>
    <div class="bd"><p>${esc(card.x)}</p><span class="eyebrow">${pack ? pack.icon + ' ' + esc(pack.name) : ''}</span></div></article>`;
}

function resStepper(i) {
  const p = G().players[i];
  return `<div class="res-stepper">${RESOURCES.map((r) => `
    <div class="rs"><span class="res ${r}">${RES[r].letter}</span><span class="v">${p.res[r]}</span>
    <span class="ctl"><button class="icon-btn" data-act="res" data-i="${i}" data-r="${r}" data-d="-1" aria-label="Remove ${RES[r].short}" ${p.res[r] ? '' : 'disabled'}>−</button><button class="icon-btn" data-act="res" data-i="${i}" data-r="${r}" data-d="1" aria-label="Add ${RES[r].short}">+</button></span></div>`).join('')}</div>`;
}

// ---------------- board
function vBoard() {
  const g = G();
  if (!g.opts.trackBoard) return vManualScore();
  const sc = scores();
  return `<section class="stack">
    <div class="row-between"><h2>The map</h2><span class="eyebrow">tap a zone</span></div>
    <div class="board">${ZONES.map((z, zi) => {
      const own = zoneOwner(zi);
      const zz = g.zones[zi];
      const rights = zoneRights(zi);
      return `<button class="zone ${own !== null ? 'owned' : ''}" style="${own !== null ? 'border-color:' + g.players[own].color : ''}" data-act="zone" data-i="${zi}">
        <span class="zn">${z.name}</span><span class="frac">${z.maj}/${z.cap} · ${zoneFilled(zi)}</span>
        <span class="bar">${zz.count.map((c, k) => c ? `<i style="width:${(c / z.cap) * 100}%;background:${g.players[k].color}"></i>` : '').join('')}</span>
        <span class="vols">${Array.from({ length: z.vol }, (_, k) => `<i class="${k < zoneVolFilled(zi) ? 'f' : ''}"></i>`).join('')}</span>
        <span class="owner" style="color:${own !== null ? g.players[own].color : 'var(--muted)'}">${own !== null ? '★ ' + esc(g.players[own].name) : rights !== null ? '⇄ ' + esc(g.players[rights].name) : 'open'}</span>
      </button>`;
    }).join('')}</div>
    <p class="small muted">Fraction = voters needed / zone size. ★ majority · ⇄ Gerrymandering rights · ◆ Volatile Areas filled.</p>
  </section>
  <section class="stack"><h3>Majority voters</h3>${scoreList(sc)}
    ${boardResolved() ? '<button class="btn primary block" data-act="endGame">Every majority is decided — final results</button>' : ''}
  </section>`;
}
function scoreList(sc) {
  const g = G();
  const order = g.players.map((p, i) => i).sort((a, b) => sc[b] - sc[a]);
  return `<div class="podium">${order.map((i, r) => `<div class="pl ${r === 0 && sc[i] > 0 ? 'win' : ''}"><span class="rank">${r + 1}</span><span class="row">${avatar(g.players[i], 28)}${esc(g.players[i].name)}</span><span class="num"><b>${sc[i]}</b></span></div>`).join('')}</div>`;
}
function vManualScore() {
  const g = G();
  g.manualScores = g.manualScores || g.players.map(() => 0);
  return `<section class="stack"><h2>Score keeper</h2>
    <p class="small muted">Zones are tracked on your physical board. Keep each player's majority-voter total here — it's used for "leader" / "trailing player" Headlines and the final results.</p>
    ${g.players.map((p, i) => `<div class="panel"><div class="row-between"><span class="row">${avatar(p, 28)}<b>${esc(p.name)}</b></span>
      <span class="row"><button class="icon-btn" data-act="mscore" data-i="${i}" data-d="-1">−</button><span class="num" style="min-width:2ch;text-align:center"><b>${g.manualScores[i]}</b></span><button class="icon-btn" data-act="mscore" data-i="${i}" data-d="1">+</button></span></div></div>`).join('')}
    <button class="btn primary block" data-act="endGame">Final results</button></section>`;
}

// ---------------- players
function vPlayers() {
  const g = G();
  const sc = g.opts.trackBoard ? scores() : g.manualScores || g.players.map(() => 0);
  return `<section class="stack"><h2>Candidates</h2>${g.players.map((p, i) => {
    const pw = unlockedPowers(p.ideo);
    const pas = passiveBonus(p.ideo);
    const el = g.opts.elites ? eliteStatus(p.ideo) : [];
    return `<div class="panel">
      <div class="row-between"><span class="row">${avatar(p, 34)}<span><b>${esc(p.name)}</b>${i === g.active ? ' <span class="badge m">to play</span>' : ''}<br><span class="small muted">${p.answers.length} answers · ${sc[i]} majority voters · ${p.hand.length} Conspiracies</span></span></span>
      ${g.opts.trackRes ? `<span class="captag ${resTotal(p) > p.cap ? 'over' : ''}">${resTotal(p)}/${p.cap}</span>` : ''}</div>
      <div class="pbar">${IDEOLOGUES.map((k) => `<div class="cell c-${k}"><span class="lbl"><span>${IDEO[k].short}</span><b class="num">${p.ideo[k]}</b></span><span class="meter">${[1, 2, 3, 4, 5].map((n) => `<i class="${p.ideo[k] >= n ? '' : 'off'}"></i>`).join('')}</span></div>`).join('')}</div>
      <div class="small">Passive each turn: ${sum(pas) ? resChips(pas) : '<span class="muted">none yet</span>'}</div>
      ${pw.length ? `<div class="row small">${pw.map((u) => `<span class="ideo-tag c-${u.ideo}">${esc(u.name)}</span>`).join('')}</div>` : ''}
      ${el.length ? `<div class="small">Elite: <b>${el.map((e) => esc(e.name)).join(', ')}</b></div>` : ''}
      ${g.opts.trackRes ? resStepper(i) : ''}
    </div>`;
  }).join('')}</section>`;
}

// ---------------- hands
function vHands() {
  const g = G();
  if (!g.opts.useConspiracies) return '<p class="muted">Conspiracies are off in this game.</p>';
  const who = S.peek.hand;
  return `<section class="stack"><h2>Conspiracy hands</h2>
    <p class="small muted">Hands are secret. Pick your name, check nobody's looking, then reveal. Conspiracies can be played any time in your turn, or right before an opponent answers their Ideology card.</p>
    <div class="row">${g.players.map((p, i) => `<button class="chip ${who === i ? 'on' : ''}" data-act="handOf" data-i="${i}"><span class="pdot" style="background:${p.color}"></span>${esc(p.name)} <span class="count">${p.hand.length}</span></button>`).join('')}</div>
    ${who === undefined || who === null ? '' : S.peek.handOpen ? `
      <div class="stack">${g.players[who].hand.length ? g.players[who].hand.map((id) => `${xcard(CONS[id], 'conspiracy')}<button class="btn block" data-act="playCon" data-id="${id}" data-i="${who}">Play “${esc(CONS[id].t)}”</button>`).join('') : '<p class="muted">No Conspiracies in hand.</p>'}
      <button class="btn ghost block" data-act="hideHand">Hide hand</button></div>`
      : `<button class="cover" data-act="openHand">🔒 ${esc(g.players[who].name)}'s hand (${g.players[who].hand.length}) — tap to reveal</button>`}
  </section>
  <section class="stack"><h3>Discarded</h3><p class="small muted">${g.decks.conDiscard.length ? g.decks.conDiscard.map((id) => esc(CONS[id].t)).join(' · ') : 'None yet'}</p></section>`;
}

// ---------------- more
function vMore() {
  const g = G();
  return `<section class="stack"><h2>Campaign log</h2>
    <div class="panel" style="max-height:44vh;overflow:auto">${g.log.slice(0, 120).map((e) => `<div class="small" style="padding:4px 0;border-bottom:1px solid var(--line)">${e.k && IDEO[e.k] ? ideoTag(e.k, 'R' + e.r) : `<span class="eyebrow">R${e.r}</span>`} ${esc(e.t)}</div>`).join('')}</div>
  </section>
  <section class="stack"><h3>Decks</h3>
    <div class="small">Ideology: <b>${g.decks.ideo.length}</b> left · Headlines: <b>${g.decks.head.length}</b> · Conspiracies: <b>${g.decks.con.length}</b>${g.opts.mode === 'phone' ? ` · Voter cards: <b>${g.decks.voter.length}</b>` : ''}</div>
  </section>
  <section class="stack">
    <button class="btn block" data-act="openRules">Rules &amp; powers reference</button>
    <button class="btn block" data-act="endGame">End the game now</button>
    <button class="btn block danger" data-act="abandon">Abandon this game</button>
  </section>`;
}

// ---------------- end screen (rendered inside modal 'results')
function compassSvg() {
  const g = G();
  const pts = g.players.map((p) => ({ p, a: alignmentAxes(p.ideo) }));
  const S2 = 240, c = S2 / 2, R = 96;
  return `<svg class="compass" viewBox="0 0 ${S2} ${S2}" role="img" aria-label="Alignment compass">
    <rect x="${c - R}" y="${c - R}" width="${2 * R}" height="${2 * R}" fill="var(--card)" stroke="var(--line)"/>
    <line x1="${c - R}" y1="${c}" x2="${c + R}" y2="${c}" stroke="var(--line)"/><line x1="${c}" y1="${c - R}" x2="${c}" y2="${c + R}" stroke="var(--line)"/>
    <text x="${c + R - 2}" y="${c - 4}" text-anchor="end" font-size="9" fill="var(--cap)" font-family="IBM Plex Mono, monospace">MARKET →</text>
    <text x="${c - R + 2}" y="${c - 4}" font-size="9" fill="var(--ide)" font-family="IBM Plex Mono, monospace">← FAIRNESS</text>
    <text x="${c + 4}" y="${c - R + 11}" font-size="9" fill="var(--sho)" font-family="IBM Plex Mono, monospace">SPECTACLE ↑</text>
    <text x="${c + 4}" y="${c + R - 4}" font-size="9" fill="var(--sup)" font-family="IBM Plex Mono, monospace">ORDER ↓</text>
    ${pts.map(({ p, a }) => `<circle cx="${c + a.econ * R}" cy="${c - a.style * R}" r="9" fill="${p.color}" stroke="var(--card)" stroke-width="2"/><text x="${c + a.econ * R}" y="${c - a.style * R + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="IBM Plex Sans, sans-serif">${esc(initial(p.name))}</text>`).join('')}
  </svg>`;
}
function vResults() {
  const g = G();
  const sc = g.opts.trackBoard ? scores() : g.manualScores || g.players.map(() => 0);
  const top = Math.max(...sc);
  const winners = g.players.map((p, i) => i).filter((i) => sc[i] === top);
  const w = g.players[winners[0]];
  const lg = legacyFor(w.ideo);
  const spiciest = (p) => {
    const a = p.answers.map((x) => ({ x, c: CARD[x.id] })).filter((o) => o.c).sort((u, v) => v.c.spice - u.c.spice)[0];
    return a ? { q: a.c.q, t: a.c[a.x.side].text, ideo: a.c[a.x.side].ideo } : null;
  };
  return `<span class="eyebrow">Results · ${g.round} rounds</span>
    <h2>${winners.length > 1 ? 'Dead heat!' : esc(w.name) + ' takes the throne'}</h2>
    ${scoreList(sc)}
    ${winners.length > 1 ? '<p class="small muted">Rulebook tie-breaker (optional, agree before the game): the player with greater real-life privilege wins.</p>' : ''}
    <div class="legacy"><span class="eyebrow">The price of ${esc(w.name)}'s victory · ${IDEO[lg.primary].short} + ${IDEO[lg.secondary].short}</span><h3>${esc(lg.title)}</h3><p>${esc(lg.text)}</p></div>
    <h3>Where everyone landed</h3>
    ${compassSvg()}
    ${g.players.map((p) => { const s = spiciest(p); return `<div class="panel"><div class="row-between"><span class="row">${avatar(p, 28)}<b>${esc(p.name)}</b></span><span class="small">${IDEOLOGUES.filter((k) => p.ideo[k]).map((k) => `${ideoTag(k, IDEO[k].short + ' ' + p.ideo[k])}`).join(' ')}</span></div>${s ? `<p class="small muted">Hottest take: “${esc(s.t)}” <span class="small">(${esc(s.q)})</span></p>` : ''}</div>`; }).join('')}
    <div class="row"><button class="btn primary grow" data-act="rematch">Rematch</button><button class="btn grow" data-act="closeResults">Back to game</button></div>`;
}

// ---------------- modals
function vModal() {
  const m = S.modal;
  const g = S.game;
  switch (m.type) {
    case 'pay': return vPay();
    case 'zone': return vZoneSheet();
    case 'place': return vPlace();
    case 'bought': return `<span class="eyebrow">${esc(g.players[m.i].name)} bought a Conspiracy</span>${m.open ? xcard(CONS[m.id], 'conspiracy') : `<button class="cover" data-act="openBought">🔒 Only ${esc(g.players[m.i].name)} looks — tap to peek</button>`}<button class="btn primary block" data-act="close">Keep it hidden in hand</button>`;
    case 'playCon': {
      const card = CONS[m.id];
      const plan = planEffects(card, m.i);
      return `<span class="eyebrow">${esc(g.players[m.i].name)} plays a Conspiracy</span>${xcard(card, 'conspiracy')}<div class="panel"><b>Resolve</b><ul class="step-list">${plan.lines.map((l) => `<li>${l}</li>`).join('')}</ul>${plan.place.length ? '<span class="small muted">You\'ll place the free voters after discarding.</span>' : ''}</div>
        ${g.opts.trackRes ? `<button class="btn primary block" data-act="applyCon">Apply fixed resource changes &amp; discard</button>` : ''}<button class="btn block" data-act="discardCon">${g.opts.trackRes ? 'Discard without auto-apply' : 'Done — discard it'}</button>`;
    }
    case 'trade': return vTrade();
    case 'cap': return `<h2>Resource cap</h2><p class="small muted">Discard down to the cap. You can't act until you do.</p>${g.players.map((p, i) => resTotal(p) > p.cap ? `<div class="panel"><div class="row-between"><b>${esc(p.name)}</b><span class="captag over">${resTotal(p)}/${p.cap}</span></div>${resStepper(i)}</div>` : '').join('')}<button class="btn primary block" data-act="close" ${g.players.some((p) => resTotal(p) > p.cap) ? 'disabled' : ''}>Done</button>`;
    case 'gameover': return `<h2>The map is decided</h2><p>Every zone has a majority or is full. By the rulebook the game ends now.</p><button class="btn primary block" data-act="endGame">See results</button><button class="btn block" data-act="close">Keep playing</button>`;
    case 'results': return vResults();
    case 'rules': return `<div class="row-between"><h2>Rules</h2><button class="btn sm" data-act="close">Close</button></div>${vRules()}`;
    case 'redraw': return `<h2>Redraw?</h2><p>${esc(activeP().name)} pays any ${REDRAW_COST} resources to the reserve and gets a new card.</p>${G().opts.trackRes ? `${resStepper(G().active)}<p class="small muted">Remove ${REDRAW_COST} resources above, then confirm.</p>` : ''}<button class="btn primary block" data-act="confirmRedraw">Confirm redraw</button><button class="btn block" data-act="close">Cancel</button>`;
    case 'confirm': return `<h2>${esc(m.title)}</h2><p>${esc(m.text)}</p><button class="btn primary block danger" data-act="${m.act}">${esc(m.ok)}</button><button class="btn block" data-act="close">Cancel</button>`;
    case 'editCard': return vEditCard();
    case 'io': return vIO();
    default: return '';
  }
}
function vPay() {
  const m = S.modal;
  const g = G();
  const p = g.players[m.i];
  const typed = Object.fromEntries(RESOURCES.map((r) => [r, m.cost[r] || 0]));
  const anyNeed = Math.max(0, (m.cost.any || 0));
  const discUsed = m.disc || 0;
  const paid = m.paid || {};
  const remainingTyped = RESOURCES.reduce((s, r) => s + Math.max(0, typed[r] - (paid[r] || 0)), 0);
  const paidAny = RESOURCES.reduce((s, r) => s + Math.max(0, (paid[r] || 0) - typed[r]), 0);
  const due = remainingTyped + anyNeed - paidAny - discUsed;
  const canDisc = p.ideo.ide >= 3 && powerUses('ide3') + discUsed < 2 && m.discountable && due > 0;
  return `<span class="eyebrow">${esc(p.name)} pays</span><h2>${esc(m.title)}</h2>
    <div class="row">Cost ${resChips(m.cost)}</div>
    <div class="panel"><span class="small">Tap resources to pay. Typed costs first, then “any”.</span>
      <div class="res-stepper">${RESOURCES.map((r) => `<div class="rs"><span class="res ${r}">${RES[r].letter}</span><span class="v">${p.res[r] - (paid[r] || 0)}</span><span class="small muted">paying ${paid[r] || 0}</span>
      <span class="ctl"><button class="icon-btn" data-act="payAdj" data-r="${r}" data-d="-1" ${(paid[r] || 0) ? '' : 'disabled'}>−</button><button class="icon-btn" data-act="payAdj" data-r="${r}" data-d="1" ${p.res[r] - (paid[r] || 0) > 0 && due > 0 ? '' : 'disabled'}>+</button></span></div>`).join('')}</div>
      <div class="row-between"><span>Still due: <b class="num">${Math.max(0, due)}</b></span>${canDisc ? '<button class="btn sm" data-act="payDisc">Helping Hands −1</button>' : ''}</div>
    </div>
    <button class="btn primary block" data-act="payConfirm" ${due > 0 || !validPay() ? 'disabled' : ''}>Pay</button>
    <button class="btn block" data-act="close">Cancel</button>`;
}
function validPay() {
  const m = S.modal;
  const paid = m.paid || {};
  let shortTyped = 0;
  for (const r of RESOURCES) shortTyped += Math.max(0, (m.cost[r] || 0) - (paid[r] || 0));
  return shortTyped <= (m.disc || 0);
}
function vZoneSheet() {
  const g = G();
  const zi = S.modal.zi;
  const z = ZONES[zi];
  const zz = g.zones[zi];
  const own = zoneOwner(zi);
  return `<div class="row-between"><h2>${z.name}</h2><span class="eyebrow">${z.maj}/${z.cap} · ${z.vol} Volatile</span></div>
    <p class="small muted">${zoneFilled(zi)}/${z.cap} areas filled · ${zoneVolFilled(zi)}/${z.vol} Volatile filled. ${own !== null ? `<b>${esc(g.players[own].name)}</b> holds the majority (${z.maj} points).` : `Majority needs ${z.maj}.`}</p>
    ${g.players.map((p, i) => `<div class="panel">
      <div class="row-between"><span class="row">${avatar(p, 26)}<b>${esc(p.name)}</b></span><span class="row"><button class="icon-btn" data-act="zAdj" data-i="${i}" data-d="-1" ${zz.count[i] > zz.vol[i] ? '' : 'disabled'}>−</button><span class="num" style="min-width:2ch;text-align:center"><b>${zz.count[i]}</b></span><button class="icon-btn" data-act="zAdj" data-i="${i}" data-d="1" ${zoneFilled(zi) < z.cap ? '' : 'disabled'}>+</button></span></div>
      <div class="row-between small"><span class="muted">in Volatile Areas (permanent, triggers a Headline)</span><span class="row"><span class="num">${zz.vol[i]}</span><button class="btn sm" data-act="zVol" data-i="${i}" ${zoneVolFilled(zi) < z.vol && zoneFilled(zi) < z.cap ? '' : 'disabled'}>+ Volatile</button></span></div>
    </div>`).join('')}
    <button class="btn primary block" data-act="close">Done</button>`;
}
function vPlace() {
  const g = G();
  const m = S.modal;
  const p = g.players[m.i];
  const viral = p.ideo.sho >= 3 && powerUses('sho3') < 2;
  const n = m.n + (m.viral ? 1 : 0);
  return `<span class="eyebrow">${esc(p.name)} ${m.free ? 'gets free voters' : 'influenced a voter card'}</span><h2>Place ${n} voter${n > 1 ? 's' : ''} in one zone</h2>
    ${m.free && n > 1 ? '<p class="small muted">Free voters may be split — to split them, close this and use the zone steppers on the Board tab.</p>' : ''}
    ${viral && !m.free ? `<label class="switch"><span class="lbl"><b>Going Viral +1</b><span class="small muted">Showstopper L3 (${2 - powerUses('sho3')} left this turn)</span></span><input type="checkbox" id="viral" data-bind="viral" ${m.viral ? 'checked' : ''}></label>` : ''}
    <label class="field">Voters going into Volatile Areas (each triggers a Headline)
      <select id="volN" data-bind="volN">${Array.from({ length: n + 1 }, (_, k) => `<option value="${k}" ${m.vol === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
    <div class="board">${ZONES.map((z, zi) => {
      const free = z.cap - zoneFilled(zi);
      const volFree = z.vol - zoneVolFilled(zi);
      const ok = free >= n && volFree >= (m.vol || 0);
      return `<button class="zone" data-act="placeIn" data-z="${zi}" ${ok ? '' : 'disabled'} style="${ok ? '' : 'opacity:.4'}"><span class="zn">${z.name}</span><span class="frac">${free} free · ${g.zones[zi].count[m.i]}/${z.maj}</span></button>`;
    }).join('')}</div>
    <button class="btn block" data-act="discardVoters">${m.free ? 'Skip — place them on the Board tab' : 'No room — discard these voters'}</button>`;
}
function vTrade() {
  const g = G();
  const m = S.modal;
  const a = g.active, b = m.with ?? (a + 1) % N();
  const give = m.give || {}, get = m.get || {};
  const col = (who, obj, key) => `<div class="stack"><b>${esc(g.players[who].name)} gives</b>${RESOURCES.map((r) => `<div class="row-between"><span class="row"><span class="res ${r}">${RES[r].letter}</span><span class="small muted">has ${g.players[who].res[r]}</span></span><span class="row"><button class="icon-btn" data-act="tAdj" data-k="${key}" data-r="${r}" data-d="-1" ${obj[r] ? '' : 'disabled'}>−</button><span class="num">${obj[r] || 0}</span><button class="icon-btn" data-act="tAdj" data-k="${key}" data-r="${r}" data-d="1" ${(obj[r] || 0) < g.players[who].res[r] ? '' : 'disabled'}>+</button></span></div>`).join('')}</div>`;
  return `<h2>Trade</h2><p class="small muted">Any ratio, but both sides must give at least 1. The active player must be part of the trade.</p>
    <div class="row">${g.players.map((p, i) => i === a ? '' : `<button class="chip ${b === i ? 'on' : ''}" data-act="tWith" data-i="${i}">${esc(p.name)}</button>`).join('')}</div>
    <div class="row" style="align-items:flex-start;gap:16px"><div class="grow">${col(a, give, 'give')}</div><div class="grow">${col(b, get, 'get')}</div></div>
    <button class="btn primary block" data-act="tConfirm" ${sum(give) && sum(get) ? '' : 'disabled'}>Make the deal</button><button class="btn block" data-act="close">Cancel</button>`;
}

// ---------------- rules
function vRules() {
  const pw = IDEOLOGUES.map((k) => `<div class="unlock c-${k}"><b>${IDEO[k].name}</b><span class="small"><b>Passive:</b> +1 ${RES[IDEO[k].res].short} per turn for every 2 of its cards.</span><span class="small"><b>L3 ${esc(POWERS[k].l3.name)}:</b> ${esc(POWERS[k].l3.text)}</span><span class="small"><b>L5 ${esc(POWERS[k].l5.name)}:</b> ${esc(POWERS[k].l5.text)}</span></div>`).join('');
  return `<div class="stack rules">
    <h3>Goal</h3><p>Form majorities in the 9 zones. A majority voter is worth 1 point. When every possible majority is formed, most majority voters wins.</p>
    <h3>Your turn</h3><ul>
      <li>The player on your right reads your Ideology card: question + both answers. Pick one; take its resources plus passives. Redraw costs any ${REDRAW_COST}.</li>
      <li>Over the cap (${RESOURCE_CAP})? Discard down before doing anything else.</li>
      <li>Then, in any order, as often as you can: influence Voter Cards (all voters from one card go in one zone, this turn), trade, buy/play Conspiracies, Gerrymander, use powers.</li>
      <li>After your turn: resolve one Headline for each of your voters placed in a Volatile Area, then read the next player's card.</li></ul>
    <h3>Gerrymandering</h3><ul>
      <li>Most voters in a zone (no tie) = Gerrymandering rights there. Each turn move 1 non-majority voter in/out of that zone or between it and an adjacent zone — anyone's voters.</li>
      <li>One lone voter in an empty zone gives rights, but you can't move that voter out with them. Volatile voters never move.</li></ul>
    <h3>Volatile Areas &amp; Headlines</h3><p>11 Volatile Areas. A voter placed there (yours or an opponent's) is permanent and triggers a Headline at the end of the turn.</p>
    <h3>Conspiracies</h3><p>Buy the top card for the 4–5 shown. Play any time in your turn or just before an opponent answers their card. Trade them freely.</p>
    <h3>Auctions</h3><p>Bid up to your cap even if you can't pay now; the winner pays off the debt over later turns (I Owe You token) and can't buy anything until it's cleared. Minimum bid 3.</p>
    <h3>Ideologue powers</h3>${pw}
    <h3>Elites (promo add-on)</h3><ul>${ELITES.map((e) => `<li><b>${esc(e.name)}</b> — 3 ${IDEO[e.need[0]].short} + 3 ${IDEO[e.need[1]].short}, 0 ${IDEO[e.none].short}: ${esc(e.text)}</li>`).join('')}<li><b>The Renegade</b> — 3 passive powers, no Level 3 power: once per turn use any other Elite power.</li></ul>
    <h3>House rule: seat compensation</h3><p>Simulations of 4,000 games per player count showed Player 1 wins most often even with staggered resources (4p: 31% vs 21% for the last seat). Giving later seats free starting voters (${Object.entries(SEAT_COMP_VOTERS).map(([n, v]) => `${n}p ${v.join('/')}`).join(' · ')}) brings seat win rates within about 4 points.</p>
    <h3>House rule: power patch</h3><p>In the same simulations the Capitalist's Prospecting is the weakest Level 3 power. Letting it be used twice per turn lifts Capitalist-focused play from about 22% to 27% wins in 4-player mirror matches. Off by default.</p>
  </div>`;
}
function vRulesPage() { return `${topbar('Rules &amp; powers')}<div style="padding-top:14px">${vRules()}</div>`; }

// ---------------- library
function vLibrary() {
  const L = S.lib;
  const dis = new Set(S.settings.disabled);
  let cards = allPacks().flatMap((p) => p.cards);
  if (L.pack !== 'all') cards = cards.filter((c) => c.pack === L.pack);
  if (L.ideo !== 'all') cards = cards.filter((c) => c.a.ideo === L.ideo || c.b.ideo === L.ideo);
  if (L.spice) cards = cards.filter((c) => c.spice === L.spice);
  if (L.q) { const q = L.q.toLowerCase(); cards = cards.filter((c) => (c.q + c.a.text + c.b.text).toLowerCase().includes(q)); }
  const shown = cards.slice(0, 60);
  return `${topbar('Card library')}
  <div class="stack" style="padding-top:14px">
    <div class="row"><button class="btn sm primary" data-act="newCard">+ Write a card</button><button class="btn sm" data-act="io">Import / export</button></div>
    <input type="search" id="libq" placeholder="Search questions and answers" value="${esc(L.q)}" data-bind="libq">
    <div class="row">
      <select id="libpack" data-bind="libpack" style="width:auto;flex:1"><option value="all">All domains</option>${allPacks().filter((p) => p.cards.length).map((p) => `<option value="${p.id}" ${L.pack === p.id ? 'selected' : ''}>${p.icon} ${esc(p.name)}</option>`).join('')}</select>
      <select id="libideo" data-bind="libideo" style="width:auto;flex:1"><option value="all">Any Ideologue</option>${IDEOLOGUES.map((k) => `<option value="${k}" ${L.ideo === k ? 'selected' : ''}>${IDEO[k].short}</option>`).join('')}</select>
      <select id="libspice" data-bind="libspice" style="width:auto"><option value="0">Any heat</option>${[1, 2, 3].map((n) => `<option value="${n}" ${L.spice === n ? 'selected' : ''}>${spiceText(n)}</option>`).join('')}</select>
    </div>
    <span class="small muted">${cards.length} cards${cards.length > shown.length ? ` · showing ${shown.length}` : ''} · ${dis.size} switched off</span>
    ${shown.map((c) => `<article class="lib-card ${dis.has(c.id) ? 'off' : ''}">
      <div class="lq"><span>${esc(c.q)} <span class="spice">${spiceText(c.spice)}</span> ${c.adv ? `<span class="badge ${c.adv}">${c.adv === 'm' ? 'Mature' : 'TW'}</span>` : ''}</span>
        <span class="row" style="flex:none">${c.pack === 'custom' ? `<button class="btn sm" data-act="editCard" data-id="${c.id}">Edit</button>` : ''}<button class="btn sm" data-act="toggleCard" data-id="${c.id}">${dis.has(c.id) ? 'Off' : 'On'}</button></span></div>
      ${[c.a, c.b].map((s) => `<div class="la c-${s.ideo}"><span>${esc(s.text)}<br>${ideoTag(s.ideo)}</span>${resChips(s.res)}</div>`).join('')}
    </article>`).join('')}
  </div>`;
}
function vEditCard() {
  const d = S.modal.draft;
  const side = (k) => `<div class="panel"><b>Answer ${k.toUpperCase()}</b>
    <select id="ed-${k}-ideo" data-bind="ed" data-k="${k}.ideo">${IDEOLOGUES.map((i) => `<option value="${i}" ${d[k].ideo === i ? 'selected' : ''}>${IDEO[i].name}</option>`).join('')}</select>
    <textarea id="ed-${k}-text" data-bind="ed" data-k="${k}.text" style="min-height:60px;font-family:var(--body);font-size:.95rem" maxlength="140" placeholder="Yes. … / No. … — in this Ideologue's voice">${esc(d[k].text)}</textarea>
    <span class="small muted">Payout (exactly 3, at least 1 ${RES[IDEO[d[k].ideo].res].short}): ${resChips(parsePayoutSafe(d[k].pay))}</span>
    <div class="row">${[...RESOURCES, 'any'].map((r) => `<button class="chip" data-act="edPay" data-k="${k}" data-r="${RES[r].letter}">+ ${RES[r].short}</button>`).join('')}<button class="chip" data-act="edPayClear" data-k="${k}">Clear</button></div></div>`;
  const errs = cardErrors(d);
  return `<h2>${d.id ? 'Edit card' : 'Write a card'}</h2>
    <textarea id="ed-q" data-bind="ed" data-k="q" style="min-height:70px;font-family:var(--body);font-size:1rem" maxlength="160" placeholder="Should … ?">${esc(d.q)}</textarea>
    ${side('a')}${side('b')}
    <div class="seg">${[1, 2, 3].map((n) => `<button class="${d.spice === n ? 'on' : ''}" data-act="edSpice" data-v="${n}">${spiceText(n)}</button>`).join('')}</div>
    <div class="seg">${[['', 'No advisory'], ['m', 'Mature'], ['t', 'Trigger']].map(([v, l]) => `<button class="${(d.adv || '') === v ? 'on' : ''}" data-act="edAdv" data-v="${v}">${l}</button>`).join('')}</div>
    ${errs.length ? `<ul class="step-list small" style="color:var(--bad)">${errs.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}
    <button class="btn primary block" data-act="saveCard" ${errs.length ? 'disabled' : ''}>Save card</button>
    ${d.id ? '<button class="btn block danger" data-act="deleteCard">Delete card</button>' : ''}<button class="btn block" data-act="close">Cancel</button>`;
}
function parsePayoutSafe(code) { try { return parsePayout(code); } catch (e) { return {}; } }
function cardErrors(d) {
  const e = [];
  if (!d.q.trim().endsWith('?')) e.push('The question should end with a question mark.');
  if (d.a.ideo === d.b.ideo) e.push('The two answers must belong to different Ideologues.');
  for (const k of ['a', 'b']) {
    if (d[k].text.trim().length < 6) e.push(`Answer ${k.toUpperCase()} needs text.`);
    const p = parsePayoutSafe(d[k].pay);
    if (sum(p) !== 3) e.push(`Answer ${k.toUpperCase()} must pay exactly 3 resources (has ${sum(p)}).`);
    if (!p[IDEO[d[k].ideo].res]) e.push(`Answer ${k.toUpperCase()} must pay at least one ${RES[IDEO[d[k].ideo].res].short}.`);
    if (/\b(capitalist|supremo|showstopper|idealist)\b/i.test(d[k].text)) e.push(`Answer ${k.toUpperCase()} names an Ideologue — that gives the blind pick away.`);
  }
  const stance = (t) => (/^(Yes|No)\b/.exec(t.trim()) || [])[1];
  const sa = stance(d.a.text), sb = stance(d.b.text);
  if (!sa || !sb) e.push('Start each answer with “Yes” or “No”.');
  else if (sa === sb) e.push(`Both answers say “${sa}” — one must be Yes and the other No.`);
  return e;
}
function vIO() {
  const json = JSON.stringify({ format: 'ballot-fever-cards', version: 1, cards: S.settings.custom, disabled: S.settings.disabled }, null, 1);
  return `<h2>Import / export</h2>
    <p class="small muted">Copy this text to back up your custom cards and switched-off list, or paste a friend's pack and import it.</p>
    <textarea id="io-text" data-bind="io">${esc(S.modal.text ?? json)}</textarea>
    <div class="row"><button class="btn grow" data-act="copyIO">Copy</button><button class="btn primary grow" data-act="importIO">Import pasted text</button></div>
    <button class="btn block" data-act="close">Close</button>`;
}

// ---------------- lab
function vLab() {
  const L = S.lab;
  if (!L.packs) L.packs = DOMAINS.map((p) => p.id);
  const deck = buildIdeologyDeck(allPacks(), { packs: L.packs, maxSpice: 3, disabled: S.settings.disabled });
  const st = deckStats(deck);
  const r = L.result;
  return `${topbar('Balance lab')}
  <div class="stack-lg" style="padding-top:14px">
    <p class="muted">Bots play complete games with your chosen domains (including your custom cards) to check that no Ideologue or seat runs away with it. The full report from 100,000+ games ships in <span class="kbd">shasn/reports/</span>.</p>
    <section class="stack"><h3>Deck</h3>
      <div class="row">${allPacks().filter((p) => p.cards.length).map((p) => `<button class="chip ${L.packs.includes(p.id) ? 'on' : ''}" data-act="labPack" data-v="${p.id}">${p.icon} ${esc(p.name)}</button>`).join('')}</div>
      <div class="panel"><b>${deck.length} cards</b>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ideologue</th><th>Sides</th><th>Own resource paid</th></tr></thead><tbody>
        ${IDEOLOGUES.map((k) => `<tr><td>${ideoTag(k, IDEO[k].short)}</td><td class="num">${st.sides[k]}</td><td class="num">${st.res[IDEO[k].res]}</td></tr>`).join('')}
        <tr><td>Any</td><td></td><td class="num">${st.res.any}</td></tr></tbody></table></div></div>
    </section>
    <section class="stack"><h3>Experiment</h3>
      <div class="seg"><button class="${L.kind === 'mirror' ? 'on' : ''}" data-act="labKind" data-v="mirror">4 Ideologues face off</button><button class="${L.kind === 'seats' ? 'on' : ''}" data-act="labKind" data-v="seats">Seat order</button></div>
      ${L.kind === 'seats' ? `<div class="seg">${[3, 4, 5].map((n) => `<button class="${L.players === n ? 'on' : ''}" data-act="labPlayers" data-v="${n}">${n} players</button>`).join('')}</div>` : ''}
      ${sw2('labPatch', 'Power patch house rule', 'Prospecting twice per turn', L.patch)}
      <div class="seg">${[200, 400, 1000].map((n) => `<button class="${L.games === n ? 'on' : ''}" data-act="labGames" data-v="${n}">${n} games</button>`).join('')}</div>
      <button class="btn primary block" data-act="labRun" ${L.running || deck.length < 8 ? 'disabled' : ''}>${L.running ? 'Simulating…' : 'Run simulation'}</button>
      ${L.running ? `<div class="progress"><i style="width:${L.progress * 100}%"></i></div>` : ''}
    </section>
    ${r ? `<section class="stack"><h3>Results · ${r.games} games · ${r.avgRounds.toFixed(1)} rounds avg</h3>
      ${r.kind === 'mirror' ? IDEOLOGUES.map((k) => bar(IDEO[k].name, r.policyWinRate['focus:' + k], `c-${k}`, 0.25)).join('') : r.seatWinRate.map((w, i) => bar('Seat ' + (i + 1), w, '', 1 / r.seatWinRate.length)).join('')}
      <p class="small muted">The line marks a perfectly fair share. With ${r.games} games, expect about ±${(100 * Math.sqrt(0.25 * 0.75 / r.games) * 2).toFixed(0)} points of noise.${r.kind === 'seats' ? ' Toggle seat compensation in setup to even this out.' : ''}</p>
    </section>` : ''}
  </div>`;
}
function sw2(act, title, sub, on) {
  return `<label class="switch"><span class="lbl"><b>${title}</b><span class="small muted">${sub}</span></span><input type="checkbox" id="${act}" data-bind="${act}" ${on ? 'checked' : ''}></label>`;
}
function bar(label, v, cls, par) {
  return `<div class="hbar ${cls}"><span>${esc(label)}</span><span class="track"><i style="width:${Math.min(100, v * 100 * 2)}%"></i><span class="par" style="left:${par * 200}%"></span></span><span class="num">${(v * 100).toFixed(1)}%</span></div>`;
}
function runLab() {
  const L = S.lab;
  L.running = true; L.progress = 0; L.result = null; render();
  const sel = allPacks().filter((p) => L.packs.includes(p.id) || p.id === 'core');
  const ideologyCards = buildIdeologyDeck(allPacks(), { packs: L.packs, disabled: S.settings.disabled });
  const headlines = sel.flatMap((p) => p.headlines), conspiracies = sel.flatMap((p) => p.conspiracies);
  const FOCUS = IDEOLOGUES.map((k) => 'focus:' + k);
  const nP = L.kind === 'mirror' ? 4 : L.players;
  const games = L.games;
  const seed0 = Math.floor(Math.random() * 1e6);
  const acc = [];
  let g = 0;
  const step = () => {
    const chunk = Math.min(40, games - g);
    const part = runBatch((k) => {
      const idx = g + k;
      const pols = L.kind === 'mirror' ? FOCUS.map((_, i) => FOCUS[(i + idx) % 4]) : Array(nP).fill('greedy');
      return { nPlayers: nP, seed: seed0 + idx, ideologyCards, headlines, conspiracies, policies: pols, patch: L.patch ? POWER_PATCH : null };
    }, chunk);
    acc.push(part);
    g += chunk;
    L.progress = g / games;
    if (g < games) { render(); setTimeout(step, 0); return; }
    const tot = acc.reduce((s, a) => s + a.games, 0);
    const wAvg = (f) => acc.reduce((s, a) => s + f(a) * a.games, 0) / tot;
    const res = { games: tot, kind: L.kind, avgRounds: wAvg((a) => a.avgRounds), policyWinRate: {}, seatWinRate: [] };
    for (const k of Object.keys(acc[0].policyWinRate)) res.policyWinRate[k] = wAvg((a) => a.policyWinRate[k] || 0);
    for (let i = 0; i < nP; i++) res.seatWinRate[i] = wAvg((a) => a.seatWinRate[i] || 0);
    L.result = res; L.running = false; render();
  };
  setTimeout(step, 30);
}

// ------------------------------------------------------------------ actions
const A = {
  go: (d) => { S.view = d.v; S.modal = null; render(); },
  scrim: (d, el, ev) => { if (ev.target === el && !['cap', 'pay', 'place'].includes(S.modal?.type)) { S.modal = null; render(); } },
  close: () => { S.modal = null; render(); },
  theme: (d) => { S.settings.theme = d.v; applyTheme(); save(); render(); },
  resume: () => { S.view = 'game'; render(); },
  // setup
  cycleColor: (d) => { const p = S.setup.players[d.i]; const used = S.setup.players.map((x) => x.color); const opts = PLAYER_COLORS.filter((c) => !used.includes(c) || c === p.color); p.color = opts[(opts.indexOf(p.color) + 1) % opts.length]; save(); render(); },
  addPlayer: () => { const used = S.setup.players.map((x) => x.color); S.setup.players.push({ name: '', color: PLAYER_COLORS.find((c) => !used.includes(c)) }); save(); render(); },
  rmPlayer: (d) => { S.setup.players.splice(+d.i, 1); S.setup.p1 = Math.min(S.setup.p1, S.setup.players.length - 1); save(); render(); },
  setP1: (d) => { S.setup.p1 = +d.i; save(); render(); },
  randomP1: () => { S.setup.p1 = Math.floor(Math.random() * S.setup.players.length); toast(`${S.setup.players[S.setup.p1].name || 'Player ' + (S.setup.p1 + 1)} goes first`); save(); },
  togglePack: (d) => { const s = new Set(S.setup.packs); s.has(d.v) ? s.delete(d.v) : s.add(d.v); S.setup.packs = [...s]; save(); render(); },
  allPacks: () => { S.setup.packs = S.setup.packs.length === DOMAINS.length ? [] : DOMAINS.map((p) => p.id); save(); render(); },
  setOpt: (d) => { S.setup[d.k] = isNaN(+d.v) ? d.v : +d.v; save(); render(); },
  start: () => {
    if (S.game && !S.game.ended) { S.modal = { type: 'confirm', title: 'Start a new campaign?', text: 'The game in progress will be replaced.', ok: 'Start new', act: 'startForce' }; render(); return; }
    startGame();
  },
  startForce: () => startGame(),
  // turn flow
  tab: (d) => { S.tab = d.v; S.peek.hand = S.peek.hand ?? null; S.peek.handOpen = false; render(); window.scrollTo(0, 0); },
  beginPlay: () => { G().phase = 'handoff'; save(); render(); },
  toReader: () => { const g = G(); if (!g.current) drawIdeology(); S.peek.reader = false; g.phase = 'reader'; save(); render(); window.scrollTo(0, 0); },
  peekReader: () => { S.peek.reader = !S.peek.reader; render(); },
  choose: (d) => chooseAnswer(+d.i),
  redraw: () => { S.modal = { type: 'redraw' }; render(); },
  confirmRedraw: () => { const g = G(); snapshot(); g.decks.ideoDiscard.push(g.current.id); drawIdeology(); logEv(`${activeP().name} paid ${REDRAW_COST} to redraw their Ideology card`); S.modal = null; save(); render(); },
  pickAny: (d) => { const g = G(); const pk = g.current.picked; if (!pk.anyLeft) return; activeP().res[d.r]++; pk.anyLeft--; save(); render(); },
  toActions: () => { G().phase = 'actions'; save(); render(); window.scrollTo(0, 0); },
  res: (d) => { const p = G().players[+d.i]; p.res[d.r] = Math.max(0, p.res[d.r] + +d.d); save(); render(); },
  usePower: (d) => { const g = G(); g.used[d.k] = (g.used[d.k] || 0) + 1; save(); render(); },
  volatile: () => queueHeadline(G().active),
  endTurn: () => endTurn(),
  nextHeadline: () => {
    const g = G();
    if (g.currentHeadline) { g.decks.headDiscard.push(g.currentHeadline); logEv(`📰 Headline for ${g.players[g.queue[g.hIndex]].name}: ${HEAD[g.currentHeadline].t}`); }
    g.currentHeadline = null; g.hApplied = false;
    g.hIndex++;
    if (g.hIndex >= g.queue.length) advance(); else { save(); render(); }
  },
  applyHeadline: () => { const g = G(); planEffects(HEAD[g.currentHeadline], g.queue[g.hIndex]).auto(); g.hApplied = true; save(); render(); },
  undo: () => { if (!S.undo.length) return; S.game = JSON.parse(S.undo.pop()); S.modal = null; save(); render(); toast('Undone'); },
  // voter market
  buyVoter: (d) => {
    const g = G(); const id = g.decks.market[+d.i]; const v = VOTER[id];
    S.modal = { type: 'pay', i: g.active, cost: v.cost, title: `${v.voters}-voter card`, then: { kind: 'voter', idx: +d.i }, paid: {}, disc: 0, discountable: true };
    render();
  },
  payAdj: (d) => { const m = S.modal; m.paid[d.r] = Math.max(0, (m.paid[d.r] || 0) + +d.d); render(); },
  payDisc: () => { S.modal.disc = (S.modal.disc || 0) + 1; render(); },
  payConfirm: () => {
    const g = G(); const m = S.modal; const p = g.players[m.i];
    snapshot();
    for (const r of RESOURCES) p.res[r] -= m.paid[r] || 0;
    if (m.disc) g.used.ide3 = (g.used.ide3 || 0) + m.disc;
    if (m.then.kind === 'voter') {
      const id = g.decks.market.splice(m.then.idx, 1)[0];
      g.decks.voterDiscard.push(id); refillMarket(g);
      logEv(`${p.name} influenced a ${VOTER[id].voters}-voter card`);
      S.modal = { type: 'place', i: m.i, n: VOTER[id].voters, vol: 0, viral: false };
    } else if (m.then.kind === 'con') {
      const id = g.decks.con.pop(); p.hand.push(id);
      logEv(`${p.name} bought a Conspiracy`);
      S.modal = { type: 'bought', i: m.i, id, open: false };
    }
    save(); render();
  },
  placeIn: (d) => {
    const g = G(); const m = S.modal; const zi = +d.z; const z = g.zones[zi];
    const n = m.n + (m.viral ? 1 : 0);
    z.count[m.i] += n; z.vol[m.i] += m.vol || 0;
    if (m.viral) g.used.sho3 = (g.used.sho3 || 0) + 1;
    for (let k = 0; k < (m.vol || 0); k++) g.queue.push(m.i);
    logEv(`${g.players[m.i].name} placed ${n} voter${n > 1 ? 's' : ''} in ${ZONES[zi].name}${m.vol ? ` (${m.vol} Volatile)` : ''}`);
    const own = zoneOwner(zi);
    if (own === m.i) toast(`★ ${g.players[m.i].name} formed a majority in ${ZONES[zi].name}!`);
    S.modal = null; save(); render();
  },
  freePlace: (d) => { S.modal = { type: 'place', i: +d.i, n: +d.n, vol: 0, viral: false, free: true }; render(); },
  discardVoters: () => { S.modal = null; logEv('Influenced voters discarded — no zone could take them'); save(); render(); },
  // board
  zone: (d) => { S.modal = { type: 'zone', zi: +d.i }; render(); },
  zAdj: (d) => {
    const g = G(); const zi = S.modal.zi; const z = g.zones[zi]; const i = +d.i; const before = zoneOwner(zi);
    z.count[i] = Math.max(z.vol[i], z.count[i] + +d.d);
    const after = zoneOwner(zi);
    if (after !== before) logEv(after !== null ? `★ ${g.players[after].name} formed a majority in ${ZONES[zi].name}` : `${ZONES[zi].name}: majority broken`);
    save(); render();
  },
  zVol: (d) => { const g = G(); const zi = S.modal.zi; const z = g.zones[zi]; const i = +d.i; z.count[i]++; z.vol[i]++; queueHeadline(i); logEv(`${g.players[i].name} took a Volatile Area in ${ZONES[zi].name}`); save(); render(); },
  mscore: (d) => { const g = G(); g.manualScores[+d.i] = Math.max(0, g.manualScores[+d.i] + +d.d); save(); render(); },
  // conspiracies
  buyCon: () => {
    const g = G(); const top = g.decks.con[g.decks.con.length - 1]; if (!top) return;
    const cost = CONS[top].cost;
    if (g.opts.trackRes) { S.modal = { type: 'pay', i: g.active, cost: { any: cost }, title: `Conspiracy (cost ${cost})`, then: { kind: 'con' }, paid: {}, disc: 0, discountable: true }; render(); return; }
    snapshot(); const id = g.decks.con.pop(); activeP().hand.push(id); logEv(`${activeP().name} bought a Conspiracy`);
    S.modal = { type: 'bought', i: g.active, id, open: false }; save(); render();
  },
  openBought: () => { S.modal.open = true; render(); },
  handOf: (d) => { S.peek.hand = +d.i; S.peek.handOpen = false; render(); },
  openHand: () => { S.peek.handOpen = true; render(); },
  hideHand: () => { S.peek.handOpen = false; S.peek.hand = null; render(); },
  playCon: (d) => { S.modal = { type: 'playCon', id: d.id, i: +d.i }; S.peek.handOpen = false; render(); },
  applyCon: () => { planEffects(CONS[S.modal.id], S.modal.i).auto(); A.discardCon(); },
  discardCon: () => {
    const g = G(); const m = S.modal; snapshot();
    const p = g.players[m.i]; p.hand.splice(p.hand.indexOf(m.id), 1); g.decks.conDiscard.push(m.id);
    logEv(`🕵️ ${p.name} played ${CONS[m.id].t}`);
    const pl = planEffects(CONS[m.id], m.i).place;
    S.modal = pl.length ? { type: 'place', i: pl[0].i, n: pl[0].n, vol: 0, viral: false, free: true } : null;
    save(); render();
  },
  // trade
  trade: () => { S.modal = { type: 'trade', give: {}, get: {}, with: (G().active + 1) % N() }; render(); },
  tWith: (d) => { S.modal.with = +d.i; S.modal.get = {}; render(); },
  tAdj: (d) => { const o = S.modal[d.k]; o[d.r] = Math.max(0, (o[d.r] || 0) + +d.d); render(); },
  tConfirm: () => {
    const g = G(); const m = S.modal; snapshot();
    const a = g.players[g.active], b = g.players[m.with];
    for (const r of RESOURCES) { a.res[r] += (m.get[r] || 0) - (m.give[r] || 0); b.res[r] += (m.give[r] || 0) - (m.get[r] || 0); }
    logEv(`🤝 ${a.name} traded ${resText(m.give)} for ${b.name}'s ${resText(m.get)}`);
    S.modal = null; save(); render();
    if (g.players.some((p) => resTotal(p) > p.cap)) { S.modal = { type: 'cap' }; render(); }
  },
  openRules: () => { S.modal = { type: 'rules' }; render(); },
  // timer
  timer: () => {
    const out = () => document.getElementById('timer-out');
    let t = G().opts.timer;
    clearInterval(A.timer.iv);
    A.timer.iv = setInterval(() => { t--; if (out()) out().textContent = t > 0 ? `${t}s of debate left…` : 'Time! Back to the active player.'; if (t <= 0) clearInterval(A.timer.iv); }, 1000);
    if (out()) out().textContent = `${t}s of debate left…`;
  },
  // end
  endGame: () => { const g = G(); g.ended = true; logEv('Game over'); S.modal = { type: 'results' }; save(); render(); },
  closeResults: () => { G().ended = false; S.modal = null; save(); render(); },
  rematch: () => { const g = G(); S.setup = { ...S.setup, ...g.opts, players: g.players.map((p) => ({ name: p.name, color: p.color })), p1: 0 }; S.game = null; startGame(); },
  abandon: () => { S.modal = { type: 'confirm', title: 'Abandon this game?', text: 'Progress will be deleted from this phone.', ok: 'Abandon', act: 'abandonForce' }; render(); },
  abandonForce: () => { S.game = null; S.undo = []; S.modal = null; S.view = 'home'; save(); render(); },
  // library
  toggleCard: (d) => { const s = new Set(S.settings.disabled); s.has(d.id) ? s.delete(d.id) : s.add(d.id); S.settings.disabled = [...s]; save(); render(); },
  newCard: () => { S.modal = { type: 'editCard', draft: { id: null, q: '', a: { ideo: 'cap', text: 'Yes. ', pay: 'FF' }, b: { ideo: 'ide', text: 'No. ', pay: 'TT' }, spice: 2, adv: '' } }; render(); },
  editCard: (d) => { const c = S.settings.custom.find((x) => x.id === d.id); S.modal = { type: 'editCard', draft: JSON.parse(JSON.stringify({ ...c, adv: c.adv || '' })) }; render(); },
  edPay: (d) => { const s = S.modal.draft[d.k]; if (s.pay.length < 3) s.pay += d.r; render(); },
  edPayClear: (d) => { S.modal.draft[d.k].pay = ''; render(); },
  edSpice: (d) => { S.modal.draft.spice = +d.v; render(); },
  edAdv: (d) => { S.modal.draft.adv = d.v; render(); },
  saveCard: () => {
    const d = S.modal.draft;
    const card = { id: d.id || 'custom-' + Date.now().toString(36), pack: 'custom', q: d.q.trim(), a: { ideo: d.a.ideo, text: d.a.text.trim(), pay: d.a.pay }, b: { ideo: d.b.ideo, text: d.b.text.trim(), pay: d.b.pay }, spice: d.spice, adv: d.adv || null };
    const i = S.settings.custom.findIndex((x) => x.id === card.id);
    if (i >= 0) S.settings.custom[i] = card; else S.settings.custom.push(card);
    rebuildIndex(); S.modal = null; save(); render(); toast('Card saved to “Your Custom Cards”');
  },
  deleteCard: () => { const id = S.modal.draft.id; S.settings.custom = S.settings.custom.filter((x) => x.id !== id); rebuildIndex(); S.modal = null; save(); render(); },
  io: () => { S.modal = { type: 'io' }; render(); },
  copyIO: () => {
    const ta = document.getElementById('io-text');
    const txt = ta.value;
    const fallback = () => { ta.focus(); ta.select(); toast('Selected — copy it with your keyboard or long-press'); };
    try { navigator.clipboard.writeText(txt).then(() => toast('Copied'), fallback); } catch (e) { fallback(); }
  },
  importIO: () => {
    try {
      const d = JSON.parse(document.getElementById('io-text').value);
      const cards = (d.cards || []).filter((c) => c && c.q && c.a && c.b && !cardErrors({ ...c, adv: c.adv || '' }).length);
      const ids = new Set(S.settings.custom.map((c) => c.id));
      for (const c of cards) { const nc = { ...c, pack: 'custom' }; if (ids.has(nc.id)) nc.id = 'custom-' + Math.random().toString(36).slice(2, 9); S.settings.custom.push(nc); }
      if (Array.isArray(d.disabled)) S.settings.disabled = [...new Set([...S.settings.disabled, ...d.disabled])];
      rebuildIndex(); S.modal = null; save(); render(); toast(`Imported ${cards.length} card${cards.length === 1 ? '' : 's'}`);
    } catch (e) { toast('That text isn’t a valid card export'); }
  },
  // lab
  labPack: (d) => { const s = new Set(S.lab.packs); s.has(d.v) ? s.delete(d.v) : s.add(d.v); S.lab.packs = [...s]; S.lab.result = null; render(); },
  labKind: (d) => { S.lab.kind = d.v; S.lab.result = null; render(); },
  labPlayers: (d) => { S.lab.players = +d.v; S.lab.result = null; render(); },
  labGames: (d) => { S.lab.games = +d.v; render(); },
  labRun: () => runLab(),
};

const BIND = {
  pname: (el) => { S.setup.players[+el.dataset.i].name = el.value; save(); },
  opt: (el) => { S.setup[el.dataset.k] = el.checked; save(); render(); },
  timer: (el) => { S.setup.timer = +el.value; save(); },
  viral: (el) => { S.modal.viral = el.checked; render(); },
  volN: (el) => { S.modal.vol = +el.value; render(); },
  libq: (el) => { S.lib.q = el.value; render(); const f = document.getElementById('libq'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); },
  libpack: (el) => { S.lib.pack = el.value; render(); },
  libideo: (el) => { S.lib.ideo = el.value; render(); },
  libspice: (el) => { S.lib.spice = +el.value; render(); },
  ed: (el) => {
    const [a, b] = el.dataset.k.split('.');
    if (b) S.modal.draft[a][b] = el.value; else S.modal.draft[a] = el.value;
    if (el.tagName === 'SELECT') render();
    else { const errs = document.querySelector('.sheet [data-act="saveCard"]'); if (errs) errs.disabled = cardErrors(S.modal.draft).length > 0; }
  },
  io: (el) => { S.modal.text = el.value; },
  labPatch: (el) => { S.lab.patch = el.checked; S.lab.result = null; render(); },
};

function applyTheme() {
  const t = S.settings.theme;
  if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
}

function boot(hot) {
  load();
  if (hot && hot.S) Object.assign(S, hot.S);
  rebuildIndex();
  applyTheme();
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = A[el.dataset.act];
    if (fn) fn(el.dataset, el, ev);
  });
  const onBind = (ev) => {
    const el = ev.target.closest('[data-bind]');
    if (!el) return;
    const fn = BIND[el.dataset.bind];
    if (!fn) return;
    if (ev.type === 'input' && (el.tagName === 'SELECT' || el.type === 'checkbox')) return;
    if (ev.type === 'change' && el.tagName !== 'SELECT' && el.type !== 'checkbox') return;
    fn(el);
  };
  document.addEventListener('input', onBind);
  document.addEventListener('change', onBind);
  if (S.game && !S.game.ended && S.view === 'home') { /* stay on home; resume button shown */ }
  render();
  window.claude?.hot?.snapshot?.(() => ({ S: { view: S.view, tab: S.tab, game: S.game, setup: S.setup, settings: S.settings, undo: S.undo } }));
}
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? null);
