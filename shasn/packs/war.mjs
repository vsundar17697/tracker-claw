export default {
  id: "war", name: "War & Geopolitics", icon: "🎖️", color: "#8a3b2e",
  blurb: "Arms deals, annexations, ceasefires, nukes and front-line photo-ops.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should we keep selling weapons to an ally accused of war crimes?", a: ["cap", "Yes. Contracts are contracts, and our factories employ thousands."], b: ["sup", "No. Arm a war criminal and their shame becomes our shame. Our flag stays clean."], s: 3, adv: "t" },
    { q: "Should young people who refuse military service lose the right to vote?", a: ["sup", "Yes. No service, no say. Citizenship is earned in uniform."], b: ["cap", "No. Punish them and our best young workers emigrate."], s: 3 },
    { q: "Should we fund our pensions with cheap oil from a regime that is bombing its neighbour?", a: ["cap", "Yes. Sanctions are for countries that can afford expensive fuel."], b: ["sup", "No. We don’t fill our tanks with an aggressor’s oil. Patriots pay full price."], s: 3, adv: "t" },
    { q: "Should we hire a private military company to fight our wars abroad?", a: ["sup", "No. Only our own soldiers carry our flag. Mercenaries have no motherland."], b: ["cap", "Yes. Efficient, outsourced, and no flag-draped coffins on the evening news."], s: 3 },
    // Capitalist vs Showstopper
    { q: "Should we arm a neighbour’s rebel army if they promise us their lithium mines?", a: ["cap", "Yes. Freedom fighters and favourable mining rights."], b: ["sho", "No. Nobody tunes in for a quiet proxy war. If we fight, we fight on camera."], s: 3 },
    { q: "Should soldiers be allowed to post live combat footage on social media?", a: ["sho", "Yes. War was always propaganda — now it has a comments section."], b: ["cap", "No. Leaked footage tanks defence stocks. Keep the war off the timeline."], s: 3, adv: "t" },
    { q: "Should a superpower be allowed to station nuclear missiles on our soil in exchange for billions?", a: ["cap", "Yes. Rent the land, take the money, keep the jobs."], b: ["sho", "No. I won’t play the sidekick in someone else’s war movie."], s: 3 },
    { q: "Should weapons makers be allowed to advertise during children’s TV?", a: ["sho", "Yes. Toy tanks today, recruits tomorrow. Patriotic synergy."], b: ["cap", "No. Parents will boycott every brand in the ad break."], s: 3 },
    // Capitalist vs Idealist
    { q: "Should all foreign aid be scrapped until our army is the strongest in the region?", a: ["cap", "Yes. Aid is charity; defence protects our markets."], b: ["ide", "No. Every school we build abroad prevents a war we’d have to fight later."], s: 3 },
    { q: "Should the state boycott companies still doing business with a country waging an illegal invasion?", a: ["ide", "Yes. You can’t condemn a war and keep cashing its cheques."], b: ["cap", "No. Commerce keeps channels open. Isolation never toppled a dictator."], s: 2 },
    { q: "Should we take in refugees from a war that our weapons helped fuel?", a: ["ide", "Yes. If we sold the bombs, we owe shelter to the people fleeing them."], b: ["cap", "No. We sold them weapons, not a welfare scheme."], s: 3, adv: "t" },
    { q: "Should we give up our nuclear weapons even if our rivals keep theirs?", a: ["cap", "No. Deterrence is the cheapest insurance policy in history."], b: ["ide", "Yes. Someone has to go first, or the bombs fall eventually."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should we annex a disputed border territory where most residents speak our language?", a: ["sup", "Yes. Our people should live under our flag. History demands it."], b: ["sho", "No. A quiet win gets one news cycle; a long standoff gets a whole season."], s: 3, adv: "t" },
    { q: "Should citizens who protest against a war be charged with sedition?", a: ["sho", "No — film them, meme them, turn the protest into a punchline."], b: ["sup", "Yes. In wartime, dissent is a gift to the enemy."], s: 3 },
    { q: "Should the leader’s own children be first in line for the front?", a: ["sho", "Yes. Nothing sells a war like the leader’s son in a trench, on camera."], b: ["sup", "No. The leader’s family is the nation’s future. They serve from safety."], s: 3 },
    { q: "Should state TV broadcast interviews with captured enemy soldiers?", a: ["sup", "Yes. Show the people what defeat looks like."], b: ["sho", "No. Humanise the enemy on prime time and our audience starts rooting for them."], s: 3, adv: "t" },
    // Supremo vs Idealist
    { q: "Should we close our borders to refugees fleeing a war next door?", a: ["sup", "Yes. Our first duty is to our own families, not the whole region."], b: ["ide", "No. Turning away people fleeing bombs is how history judges nations."], s: 3, adv: "t" },
    { q: "Should we recognise a breakaway state’s independence even if it enrages a superpower?", a: ["ide", "Yes. Self-determination isn’t a gift that the powerful hand out."], b: ["sup", "No. Principles are luxury goods in geopolitics. We don’t pick fights we can’t win."], s: 2 },
    { q: "Should our own soldiers be prosecuted for war crimes committed abroad?", a: ["sup", "No. Heroes don’t stand trial for winning."], b: ["ide", "Yes. Justice that stops at our border isn’t justice."], s: 3, adv: "t" },
    { q: "Should we accept a ceasefire that hands half our territory to the invader?", a: ["ide", "Yes. Land can be argued over for generations; the dead don’t come back."], b: ["sup", "No. Not one inch. A ceasefire on their terms is surrender in a suit."], s: 3, adv: "t" },
    // Showstopper vs Idealist
    { q: "Should celebrities tour active war zones to raise awareness?", a: ["sho", "Yes. One pop star crying at a rubble pile beats a hundred UN reports."], b: ["ide", "No. Suffering is not a backdrop. Fund the hospitals and stay home."], s: 2 },
    { q: "Should peace talks be run as a reality show, with the public voting on proposals?", a: ["ide", "No. Peace needs patience and quiet rooms, not phone-in votes."], b: ["sho", "Yes! ‘Ceasefire Island’. Biggest ratings since the moon landing."], s: 1 },
    { q: "Should platforms remove graphic footage of civilian casualties?", a: ["ide", "No. The world must see what war does. Hiding it protects the guilty."], b: ["sho", "Yes — then leak it on purpose. Nothing trends like ‘the footage they banned’."], s: 3, adv: "t" },
    { q: "Should we pay reparations to every country our ancestors colonised?", a: ["sho", "No. Apologies and cheques are for losers. Strong nations never say sorry."], b: ["ide", "Yes. A nation that won’t pay for its past can’t be trusted with its future."], s: 3 },
  ],
  headlines: [
    { t: "Missile Strike Near the Border", tone: "-", x: "Panic everywhere. Every player loses any 1 resource. Whoever holds the most Supremo cards gains 2 Clout as the nation rallies.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "res", who: "most:sup", d: { clout: 2 } }] },
    { t: "Arms Deal Signed", tone: "+", x: "Gain 3 Funds. Whoever holds the most Capitalist cards gets a cut: 1 Funds.", fx: [{ op: "res", who: "self", d: { funds: 3 } }, { op: "res", who: "most:cap", d: { funds: 1 } }] },
    { t: "Ceasefire Collapses", tone: "-", x: "Discard 1 of your non-Volatile voters. Gain 2 Clout from the war-hawks.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "res", who: "self", d: { clout: 2 } }] },
    { t: "War Correspondent Goes Viral", tone: "+", x: "Your interview from the front is everywhere. Gain 2 Media and 1 free voter.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Sanctions Bite", tone: "±", x: "The richest player(s) lose any 2 resources. You gain 1 Trust.", fx: [{ op: "res", who: "richest", d: { any: -2 } }, { op: "res", who: "self", d: { trust: 1 } }] },
    { t: "Refugee Crisis at the Border", tone: "±", x: "Thousands of new arrivals; every party wants them. Auction 3 free voters (minimum bid 3).", fx: [{ op: "auction", n: 3 }] },
  ],
  conspiracies: [
    { t: "False-Flag Operation", cost: 5, x: "Discard 2 voters of one opponent (majority voters allowed, not Volatile). Gain 1 Clout.", fx: [{ op: "hit", n: 2 }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "Defence Contract Kickback", cost: 4, x: "Every other player pays you any 1 resource.", fx: [{ op: "tax", n: 1 }] },
    { t: "Martial Law", cost: 5, x: "Evict up to 3 voters from one zone (majority voters allowed). Their owners re-place them next turn.", fx: [{ op: "evict", n: 3 }] },
    { t: "War Bonds", cost: 4, x: "Gain 2 Funds and 1 free voter.", fx: [{ op: "res", who: "self", d: { funds: 2 } }, { op: "voters", who: "self", n: 1 }] },
  ],
};
