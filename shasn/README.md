# Ballot Fever — custom packs & pass-the-phone companion for SHASN

Fan-made, unofficial expansion kit for **SHASN** (Memesys Lab), the political strategy board game where every turn
starts with a polarising policy question and your answer decides which Ideologue you're becoming.

| | |
|---|---|
| **12 domain packs** | 288 original Ideology cards about the world right now — AI, war, climate, money, migration, culture wars, bioethics, media, policing, democracy, Gen Z life and an India-specific pack. Every card is a **yes/no question**: one answer says Yes, the other says No, each in a different Ideologue's voice. 187 of 288 are 🌶🌶🌶 nuclear. Each pack also adds 6 Headlines and 4 Conspiracies (plus 8 + 8 core cards). |
| **Phone app** | `build/ballot-fever.html` — one offline HTML file. Pick domains and heat level, then pass the phone around: reader view, blind answer, stamped reveal, resource & power tracking, Headlines, hidden Conspiracy hands, zone tracker, scoring, end-of-game legacy and alignment compass. |
| **Validator** | `scripts/validate.mjs` — schema, the Yes/No rule, phone-length limits, Ideologue/pairing/resource balance per pack, filter robustness, effect sanity, voter deck balance. |
| **Simulator** | `scripts/simulate.mjs` — Monte-Carlo bots play ~100,000 games to check seat order, Ideologue strength, every domain, filters, and card-level outliers. |
| **Reports** | `reports/validation.md`, `reports/simulation.md` |

## Play

1. Open `build/ballot-fever.html` on a phone (send it over AirDrop, WhatsApp or Drive — no install, works offline;
   without network it falls back to system fonts), or use the hosted link.
2. **New campaign** → names in clockwise seat order, mark Player 1, choose battlegrounds (domains), heat level and
   advisory filters, and the mode:
   - **With the board** — your physical board, pegs, tokens and voter cards. The phone runs the Ideology, Headline and
     Conspiracy decks and tracks everyone's Ideology cards, passives, powers and Elites. Resource/zone tracking optional.
   - **Phone-only** — the phone also tracks resources (with the 12 cap), the 3-card voter market (60-card digital
     voter deck), all nine zones, majorities, Gerrymandering rights, Volatile Areas and scores.
3. Each turn:
   - **Pass to the reader** (the player on the active player's right). The reader sees the question and both answers
     (A/B order is shuffled every draw, so neither position nor "Yes"/"No" gives the Ideologue away), reads them aloud,
     and taps the answer the active player picks. A reader-only toggle shows Ideologues and payouts. Redraw costs 4.
   - **Reveal** — the Ideologue stamp, resources gained (+ passives), any Level 3/5 power or Elite unlocked.
   - **Actions** — influence voter cards, place voters, flag Volatile Areas (queues a Headline), buy/play
     Conspiracies, trade, tick off power uses.
   - **End turn** — queued Headlines resolve one by one; the app works out who "the richest", "whoever holds the most
     Idealist cards" etc. are and auto-applies fixed resource changes.
4. **Hands** tab — each player's Conspiracies stay behind a tap-to-reveal cover, and can be played right before an
   opponent answers, as the rulebook allows.
5. **Undo** in the top bar reverses the last step. The game autosaves on the device.

Other screens: **Card library** (browse/search/filter, switch cards off, write your own yes/no cards with live rule
checks, import/export as text), **Balance lab** (200–1000 simulated games on any deck, on the phone), **Rules & powers**.

### House rules (optional toggles, sim-tuned)

| Toggle | What it does | Why |
|---|---|---|
| Seat compensation | Free starting voters for later seats: 3p 0/1/2 · 4p 0/1/1/2 · 5p 0/0/1/1/2 | Even with the rulebook's 1–5 starting resources, P1 wins ~31% of 4p bot games vs ~21% for P4. Compensation cuts the seat spread from ~10 to ~4 pp (3p: 12 → 4, 5p: 5 → 2). |
| Power patch | Capitalist *Prospecting* usable twice per turn | In mirror matches Capitalist focus wins least (~22%) and Idealist most (~28%). The patch lifts Capitalist to ~27% but Showstopper becomes weakest, so the overall spread only improves ~1 pp. Off by default. |
| Auto-balance deck | Trims cards after filtering so all four Ideologues appear equally | Content filters remove cards unevenly. |

## The packs

| Pack | Flavour |
|---|---|
| 🤖 AI & The Machine Age | AI deciding organ transplants, state-only chatbots, killer drones, AI therapists |
| 🎖️ War & Geopolitics | arms to war criminals, conscription vs the vote, annexation, nuclear disarmament |
| 🔥 Climate & Energy | rainforest mining, seized farmland, jailing road-blockers, SUV bans |
| 💸 Money, Markets & Crypto | 200% tariffs, 100% wealth tax, seized empty homes, Bitcoin reserves |
| 🛂 Borders & Migration | shoot-to-stop walls, citizenship auctions, ending birthright citizenship |
| 🎭 Culture Wars & Identity | toppling statues, Pride bans, misgendering laws, jailing filmmakers |
| 🧬 Body & Bioethics | fat taxes, childless taxes, legal heroin, abortion, assisted dying |
| 📡 Media, Speech & Truth | expelling journalists, internet kill-switch, warrantless message reading |
| ⚖️ Crime, Police & Justice | for-profit prisons, mandatory gun ownership, abolishing police, encounter killings |
| 🗳️ Democracy & Power | CEO rule, jailed opposition, voting at 12, lottery parliament |
| 💼 Gen Z, Work & Love | keystroke tracking, baby bonuses, national service, porn bans |
| 🪔 Desi Durbar (India) | language, reservations, UCC, renamed cities, compulsory yoga, resort politics |

Heat levels: 🌶 mild (36 cards) · 🌶🌶 hot (65) · 🌶🌶🌶 nuclear (187). Advisories follow the rulebook: **Mature**
(sexuality, religion, identity) and **Trigger warning** (violence, war crimes, suicide, sexual violence). Answers are
written in each Ideologue's voice — Capitalist (markets, money), Supremo (majority, nation, order), Showstopper
(spectacle, outrage), Idealist (rights, dignity) — and never name the Ideologue.

### Card design rules (enforced by the validator)

- A yes/no question. One answer starts with **"Yes"**, the other with **"No"**.
- Two answers from **different** Ideologues; each pays **exactly 3 resources**, at least one of its own type
  (Capitalist → Funds, Supremo → Clout, Showstopper → Media, Idealist → Trust).
- Per 24-card pack: each Ideologue on 12 sides, each of the 6 Ideologue pairings on 4 cards, equal supply of each
  resource, ~1 in 6 answers paying an "any". No Ideologue says Yes more than 80% or less than 20% of the time.
- Payouts come from a deterministic balancer (`balancePack` in `engine/core.mjs`); authors write only the question,
  answers and Ideologues. An explicit `pay: "FFT"` on a side overrides it.
- Headlines mix boons and blows; Conspiracies cost 4–5 and should be worth about their cost.

### Writing a pack

```js
// packs/space.mjs, then add it to packs/index.mjs
export default {
  id: "space", name: "Space Race", icon: "🚀", color: "#334", blurb: "Mars, moon mining, orbital ads.",
  cards: [
    { q: "Should billionaires be allowed to claim land on Mars?",
      a: ["cap", "Yes. Whoever pays for the rocket owns the crater."],
      b: ["ide", "No. Space belongs to all of humanity."], s: 3 },   // s = heat 1–3, adv: "m" | "t"
  ],
  headlines: [{ t: "Rocket Explodes on Launch", tone: "-", x: "Lose any 2 resources.", fx: [{ op: "res", who: "self", d: { any: -2 } }] }],
  conspiracies: [{ t: "Orbital Spy Satellite", cost: 4, x: "Snatch 3 resources from one opponent.", fx: [{ op: "snatch", n: 3 }] }],
};
```

Effect ops and selectors are documented above `selectPlayers` in `engine/core.mjs`. Then run `npm run validate`,
`npm run simulate:quick` and `npm run build` from this folder.

## Commands (from `shasn/`, no dependencies)

```bash
npm test                 # builds the app, then runs the engine/validator/simulator tests
npm run validate         # → reports/validation.md
npm run simulate         # ~100k games, ~3 min → reports/simulation.md
npm run simulate:quick   # ~15k games, ~30 s
npm run build            # → build/ballot-fever.html (standalone) + build/artifact.html (for hosted publishing)
```

## Simulator model

`engine/sim.mjs` plays the base game from the rulebook: 9 zones (11/21/11/17/9/17/11/21/11 areas, majorities
6/11/6/9/5/9/6/11/6, 11 Volatile Areas), staggered starting resources, Ideology answers with passives and all eight
Level 3/5 powers, the 12 cap, a 3-card voter market, Gerrymandering, Headlines from Volatile placements,
Conspiracies, auctions, evictions/discards/conversions, majority forming and breaking, end when every zone is decided.

Bots: *greedy* (answer that best fits the open voter cards and next power unlock), *focus:X* (chase one Ideologue,
recognising it from the answer's voice 80% of the time), *random*, *spread*. Simplifications: no trading or deals, no
IOU debts, Conspiracies played on purchase, note-only effects not modelled, board adjacency approximated, Elites not
simulated. Treat absolute numbers as indicative and comparisons as the signal. Card wording doesn't enter the model
(bots pick on payouts and Ideologue), so rewording cards leaves the balance results unchanged.

### What the simulations changed

- **Headline targeting** originally rewarded Idealist/Supremo collectors far more than Capitalist or Showstopper;
  eight Headlines were re-pointed.
- **Free-voter Conspiracies** (2 voters for 4) netted +6–9 over cost; repriced to 5 or split into voter + evict.
  "Baby Boom" (+10 swing) cut to 1 voter + 1 Trust. Weak economy cards buffed.
- **Payout shape tilts** moved win rates < 1 pp, so packs keep one neutral scheme; the residual Ideologue gap comes
  from the printed powers.
- **Seat order** → optional seat compensation. Finishing the round instead of ending immediately was tested and made
  the last seat too strong (up to 47% in 3p), so it is not offered.
- Playing **one domain alone** recycles a 24-card deck and widens the Ideologue gap; pick 3+ domains (the app
  defaults to 4).

## Layout

```
shasn/
  packs/        12 domain packs + core Headlines/Conspiracies, index.mjs
  engine/       core.mjs (rules data, balancer, deck builder, effects), voters.mjs, sim.mjs
  app/          app.js + style.css (vanilla JS, no framework)
  scripts/      build.mjs, validate.mjs, simulate.mjs
  test/         node:test suite
  build/        ballot-fever.html (open this), artifact.html
  reports/      validation.md, simulation.md
```

SHASN is © Memesys Lab. This kit contains no card text from the published game — every question, answer, Headline,
Conspiracy and epilogue here is original. Powers and rules are paraphrased for reference; you need the game to play
with the board.
