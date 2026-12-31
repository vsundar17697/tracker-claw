// Core Headline + Conspiracy cards, always shuffled in regardless of which
// domain packs are selected, so small selections still have a varied deck.
export default {
  id: "core", name: "Core Campaign", icon: "🏛️", color: "#666",
  blurb: "Generic campaign-trail Headlines and Conspiracies. Always included.",
  core: true,
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [],
  headlines: [
    { t: "Scandal!", tone: "-", x: "An aide talks to the press. Lose any 2 resources.", fx: [{ op: "res", who: "self", d: { any: -2 } }] },
    { t: "Surprise Endorsement", tone: "+", x: "A beloved local figure backs you. Gain 1 free voter.", fx: [{ op: "voters", who: "self", n: 1 }] },
    { t: "Rally Draws Record Crowd", tone: "+", x: "Gain 2 Clout.", fx: [{ op: "res", who: "self", d: { clout: 2 } }] },
    { t: "Debate Knockout", tone: "+", x: "Gain 2 Media.", fx: [{ op: "res", who: "self", d: { media: 2 } }] },
    { t: "Donor Dinner", tone: "+", x: "Gain 2 Funds.", fx: [{ op: "res", who: "self", d: { funds: 2 } }] },
    { t: "Charity Drive", tone: "+", x: "Gain 2 Trust.", fx: [{ op: "res", who: "self", d: { trust: 2 } }] },
    { t: "Polls Tighten", tone: "±", x: "The leading player(s) lose any 2 resources; the trailing player(s) gain any 2.", fx: [{ op: "res", who: "leader", d: { any: -2 } }, { op: "res", who: "trailer", d: { any: 2 } }] },
    { t: "Hung Assembly", tone: "±", x: "Independents are open to offers. Auction 2 free voters (minimum bid 3).", fx: [{ op: "auction", n: 2 }] },
  ],
  conspiracies: [
    { t: "Sting Operation", cost: 5, x: "Discard 2 voters of one opponent (majority voters allowed, not Volatile).", fx: [{ op: "hit", n: 2 }] },
    { t: "Dirty Money", cost: 4, x: "Gain any 4 resources.", fx: [{ op: "res", who: "self", d: { any: 4 } }] },
    { t: "Vote Bank", cost: 5, x: "Gain 2 free voters.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Opposition Research", cost: 4, x: "Snatch 3 resources from one opponent.", fx: [{ op: "snatch", n: 3 }] },
    { t: "Turncoat", cost: 5, x: "Convert 1 opponent voter into yours.", fx: [{ op: "convert", n: 1 }] },
    { t: "Midnight Redistricting", cost: 4, x: "This turn, Gerrymander up to 3 extra non-majority voters using any rights you hold.", fx: [{ op: "note" }], val: 4 },
    { t: "Leak to the Press", cost: 4, x: "Every other player loses any 2 resources. You gain 1 Media.", fx: [{ op: "res", who: "others", d: { any: -2 } }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "War Chest", cost: 4, x: "Raise your resource cap by 2 for the rest of the game and gain any 2 resources.", fx: [{ op: "cap", who: "self", delta: 2 }, { op: "res", who: "self", d: { any: 2 } }] },
  ],
};
