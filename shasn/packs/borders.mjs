export default {
  id: "borders", name: "Borders & Migration", icon: "🛂", color: "#6d5a9c",
  blurb: "Walls, golden passports, deportation flights and sanctuary cities.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should undocumented farm and factory workers be deported even if the crops rot?", a: ["sup", "Yes. Law is law. Let the crops rot before our borders do."], b: ["cap", "No. Give them work visas — the economy runs on their backs."], s: 3 },
    { q: "Should we wall off the entire border and order guards to shoot anyone who climbs it?", a: ["cap", "No. Walls and bullets are a cost centre. Smart visas and cheap labour pay better."], b: ["sup", "Yes. A wall nobody fears is just a fence."], s: 3, adv: "t" },
    { q: "Should citizenship be auctioned to the highest bidders every year?", a: ["cap", "Yes. Golden passports, golden budgets."], b: ["sup", "No. Citizenship is a birthright, not a product."], s: 3 },
    { q: "Should companies be banned from hiring any foreigner while a single citizen is unemployed?", a: ["sup", "Yes. Local jobs for local hands."], b: ["cap", "No. Hire the best person for the job, wherever they were born."], s: 3 },
    // Capitalist vs Showstopper
    { q: "Should asylum seekers be housed on cruise ships moored offshore?", a: ["cap", "Yes — if the cruise line gets the government contract. Win-win."], b: ["sho", "No. Out at sea, out of shot. If we’re housing them, it’s on the front pages."], s: 3, adv: "m" },
    { q: "Should influencers be paid to make videos telling migrants not to come?", a: ["sho", "Yes. ‘Don’t come here’ videos — but make them funny."], b: ["cap", "No. Workers are a resource. Why scare off the labour we need?"], s: 2 },
    { q: "Should skilled-worker visas be auctioned to the highest-bidding companies?", a: ["cap", "Yes. Markets are the fairest allocators of talent."], b: ["sho", "No. An auction rewards the richest firm, and nobody watches a spreadsheet."], s: 2 },
    { q: "Should the citizenship test be based on pop-culture trivia?", a: ["sho", "Yes. If you can’t name our biggest film star, are you really one of us?"], b: ["cap", "No. Better idea: the citizenship test is just your credit score."], s: 1 },
    // Capitalist vs Idealist
    { q: "Should asylum seekers get work permits, welfare and a local vote while their claims are processed?", a: ["ide", "Yes. Dignity is a job and a voice, not a cot in a detention centre."], b: ["cap", "No. Hand everything out up front and the queue becomes a business model."], s: 3 },
    { q: "Should we pay a poorer country to process and keep our asylum seekers?", a: ["cap", "Yes. Offshore processing is cheaper per head."], b: ["ide", "No. Outsourcing our duty is buying our way out of morality."], s: 3 },
    { q: "Should immigrants pay a monthly ‘residence fee’ just for living here?", a: ["ide", "No. Equal taxes, equal rights. There’s no second-class taxpayer."], b: ["cap", "Yes. Think of it as rent for access to the market."], s: 3 },
    { q: "Should birthright citizenship be abolished, even for families who have lived here for generations?", a: ["cap", "Yes. Citizenship by accident cheapens the passport. Make families earn it."], b: ["ide", "No. A child born here is from here. Full stop."], s: 3, adv: "m" },
    // Supremo vs Showstopper
    { q: "Should new citizens swear loyalty to the nation in a televised ceremony?", a: ["sho", "No. A forced oath is a scripted bore. Give me real stories, not a pledge."], b: ["sup", "Yes. Loyalty spoken aloud is loyalty remembered."], s: 1 },
    { q: "Should the army be deployed at the border to stop migrant caravans?", a: ["sup", "Yes. Sovereignty isn’t a polite request."], b: ["sho", "No. Soldiers versus families is the worst footage any government can make."], s: 3 },
    { q: "Should face veils and other religious coverings be banned in public?", a: ["sho", "No. Ban it and the street-style influencers make veils the trend of the year."], b: ["sup", "Yes. Our streets, our customs."], s: 3, adv: "m" },
    { q: "Should naturalised immigrants who commit crimes be stripped of citizenship — even decades later?", a: ["sup", "Yes. Citizenship is a privilege, and privileges can be revoked."], b: ["sho", "No. Decades-old cases are dull. Nobody cares about a 1998 parking fine."], s: 3 },
    // Supremo vs Idealist
    { q: "Should immigrants who fail a national-language test be deported?", a: ["ide", "No. Offer free classes, not ultimatums. Language follows belonging."], b: ["sup", "Yes. Speak our tongue or speak to the border guard."], s: 3 },
    { q: "Should migrant children be separated from their parents in detention to deter crossings?", a: ["sup", "Yes, if it deters illegal crossings."], b: ["ide", "No. No border policy justifies caging children."], s: 3, adv: "t" },
    { q: "Should mayors who refuse to help with deportations be arrested?", a: ["ide", "Yes. Cities should protect the people who live in them."], b: ["sup", "No. A city that defies the nation is a city in rebellion."], s: 3 },
    { q: "Should all immigration be stopped for the next ten years?", a: ["sup", "Yes. A nation that can’t count can’t defend itself. Pause it all."], b: ["ide", "No. Behind every number is a person. Let need decide, not quotas."], s: 3 },
    // Showstopper vs Idealist
    { q: "Should rescue ships that save drowning migrants be fined for ‘assisting illegal entry’?", a: ["ide", "No. Saving drowning people is not a crime. It’s the bare minimum."], b: ["sho", "Yes — then film the trial. A captain in handcuffs is the documentary of the year."], s: 3, adv: "t" },
    { q: "Should famous immigrants be featured on our banknotes and stamps?", a: ["sho", "No. National heroes only. Those who were born here built the nation."], b: ["ide", "Yes. Honour the people who built this country alongside us."], s: 1 },
    { q: "Should the government publish a live public dashboard of migrant arrivals?", a: ["ide", "No. Numbers without stories breed fear."], b: ["sho", "Yes. Big red numbers ticking live. People love a scoreboard."], s: 2 },
    { q: "Should people fleeing climate disasters be legally recognised as refugees?", a: ["sho", "No. Climate is no persecution. Open that door and half the planet qualifies."], b: ["ide", "Yes. A drowned home is as lost as a bombed one."], s: 2 },
  ],
  headlines: [
    { t: "Border Standoff", tone: "-", x: "Tension on the frontier. Every player loses any 1 resource. Whoever holds the most Supremo cards gains 2 Clout.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "res", who: "most:sup", d: { clout: 2 } }] },
    { t: "Migrant Boat Rescued", tone: "+", x: "You were on the dock when they came ashore. Gain 2 Trust and 1 free voter.", fx: [{ op: "res", who: "self", d: { trust: 2 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Labour Shortage", tone: "±", x: "Hospitals and farms are begging for workers. Everyone with no Capitalist cards loses any 1 resource. You gain 2 Funds.", fx: [{ op: "res", who: "none:cap", d: { any: -1 } }, { op: "res", who: "self", d: { funds: 2 } }] },
    { t: "Viral Border Video", tone: "±", x: "Your patrol footage gets 40 million views — and a lawsuit. Gain 2 Media; discard 1 of your non-Volatile voters.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "discard", who: "self", n: 1 }] },
    { t: "Amnesty Declared", tone: "+", x: "Thousands of new voters overnight. Every player gains 1 free voter (you place first).", fx: [{ op: "voters", who: "all", n: 1 }] },
    { t: "Deportation Flights", tone: "-", x: "Every player discards 1 of their non-Volatile voters, starting with you.", fx: [{ op: "discard", who: "all", n: 1 }] },
  ],
  conspiracies: [
    { t: "Fake Visa Ring", cost: 5, x: "Gain 2 free voters; place them both in one zone.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Border Leak", cost: 5, x: "Evict up to 3 voters from one zone (majority voters allowed).", fx: [{ op: "evict", n: 3 }] },
    { t: "Smuggler’s Cut", cost: 4, x: "Snatch 3 resources from one opponent.", fx: [{ op: "snatch", n: 3 }] },
    { t: "Census Fraud", cost: 5, x: "Gain 1 free voter and evict 1 opponent voter.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "evict", n: 1 }] },
  ],
};
