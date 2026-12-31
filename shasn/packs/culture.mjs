export default {
  id: "culture", name: "Culture Wars & Identity", icon: "🎭", color: "#c2417f",
  blurb: "Statues, boycotts, drag hour, pronouns, blasphemy and textbooks.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should crowds be allowed to tear down statues of colonisers and slave-traders without waiting for permission?", a: ["sup", "No. Erasing history is how nations forget who they are."], b: ["cap", "Yes — then sell them to private collectors. History is a growth asset."], s: 3 },
    { q: "Should companies be allowed to scrap their diversity-hiring programmes?", a: ["cap", "Yes. Hire on merit and let the market sort out the rest."], b: ["sup", "No. Keep the quotas — and make sure they favour the majority for once."], s: 3 },
    { q: "Should religious festivals stop being public holidays in a secular state?", a: ["sup", "No. Our faith built this nation’s calendar."], b: ["cap", "Yes. Fewer holidays, more working days. GDP thanks you."], s: 3, adv: "m" },
    { q: "Should the national broadcaster be privatised?", a: ["cap", "Yes. Let the audience pay for what it watches."], b: ["sup", "No — but bring it under firm national control. Culture is defence."], s: 2 },
    // Capitalist vs Showstopper
    { q: "Should consumers boycott brands that take political stances?", a: ["sho", "Yes! Smashing beer cans on camera is my cardio."], b: ["cap", "No. Brands should take every stance at once and sell to everyone."], s: 2 },
    { q: "Should beauty pageants be banned?", a: ["cap", "No. Pageants sell cosmetics, flights and hotel rooms."], b: ["sho", "Yes — ban them, then host the illegal underground pageant. Sold out."], s: 1 },
    { q: "Should drag story-hours be allowed in public libraries?", a: ["sho", "No. Story time is not a stage show. Libraries are for books."], b: ["cap", "Yes. Story time with sequins — the clips write themselves."], s: 3, adv: "m" },
    { q: "Should Pride parades be banned from city centres?", a: ["cap", "No. Pride brings tourists, sponsors and hotel bookings. Never ban a revenue stream."], b: ["sho", "Yes — ban it and watch a million people march anyway. Broadcast of the year."], s: 3, adv: "m" },
    // Capitalist vs Idealist
    { q: "Should same-sex marriage be legal nationwide?", a: ["ide", "Yes. Love is a right, not a privilege reserved for the majority."], b: ["cap", "No. A nationwide law tramples local tradition. Let communities decide."], s: 3, adv: "m" },
    { q: "Should companies with a gender pay gap be banned from government contracts?", a: ["cap", "No. Pay is a private matter between employer and employee."], b: ["ide", "Yes. Public money shouldn’t fund unequal pay."], s: 2 },
    { q: "Should reparations be paid to descendants of slavery and historic oppression?", a: ["ide", "Yes. Wealth stolen across generations must be returned across generations."], b: ["cap", "No. Don’t send history’s invoice to today’s taxpayers."], s: 3, adv: "m" },
    { q: "Should trans athletes compete in the category of the gender they identify with?", a: ["cap", "No. Let leagues keep separate categories and sell tickets on fair fights."], b: ["ide", "Yes, with fair medical guidelines. Sport should include, not exclude."], s: 3, adv: "m" },
    // Supremo vs Showstopper
    { q: "Should filmmakers who ‘insult the nation’ be jailed?", a: ["sup", "Yes. Art that spits on the nation isn’t art. It’s sabotage."], b: ["sho", "No! A ban is the best marketing a film can get. I’ll be at the premiere."], s: 3 },
    { q: "Should the constitution define family as a man, a woman and their children?", a: ["sho", "No. Freeze one definition in the constitution and you kill a decade of debate shows."], b: ["sup", "Yes. The family is the foundation of the nation."], s: 3, adv: "m" },
    { q: "Should comedians be prosecuted for jokes about religion?", a: ["sup", "Yes. Faith is not a punchline."], b: ["sho", "No. Roast everyone equally. That’s democracy."], s: 3, adv: "m" },
    { q: "Should school history textbooks be rewritten to emphasise national glory?", a: ["sho", "No. Rewrite it with drama — scandals, villains and plot twists. Glory is boring."], b: ["sup", "Yes. Children should learn to be proud before they learn to be critical."], s: 2 },
    // Supremo vs Idealist
    { q: "Should gender-affirming medical care be banned for minors?", a: ["sup", "Yes. Children need protection from adult ideologies."], b: ["ide", "No. Those decisions belong to families and doctors, not politicians."], s: 3, adv: "m" },
    { q: "Should converting to another religion require government approval?", a: ["ide", "No. Faith is the most personal freedom a person has."], b: ["sup", "Yes. Protect our people from coercion and foreign missionaries."], s: 3, adv: "m" },
    { q: "Should deliberately misgendering someone online be a criminal offence?", a: ["ide", "Yes. Words that dehumanise are the first step towards violence."], b: ["sup", "No. The state can’t jail people for refusing to change their language."], s: 3, adv: "m" },
    { q: "Should indigenous land rights override national development projects?", a: ["sup", "No. One nation, one law, one development plan."], b: ["ide", "Yes. They were here first, and their consent matters."], s: 2 },
    // Showstopper vs Idealist
    { q: "Should online pile-ons against celebrities count as harassment?", a: ["sho", "No. Cancelling is a spectator sport, and the stands are full."], b: ["ide", "Yes. Accountability, yes. Mob justice, no."], s: 2 },
    { q: "Should classic books with racist content be removed from school libraries?", a: ["ide", "Yes. Kids shouldn’t learn prejudice at bedtime."], b: ["sho", "No — release the ‘uncut editions’ and watch them sell out."], s: 3 },
    { q: "Should gender-neutral toilets be mandatory in all new buildings?", a: ["sho", "No. Make it optional, then film the ribbon-cutting and enjoy a week of outrage."], b: ["ide", "Yes. Everyone deserves a safe place to pee."], s: 2, adv: "m" },
    { q: "Should the government pay influencers to promote ‘national unity’?", a: ["ide", "No. Unity can’t be bought; it’s built through fairness."], b: ["sho", "Yes. #OneNation trending forever, fully sponsored."], s: 1 },
  ],
  headlines: [
    { t: "Statue Toppled Live on TV", tone: "±", x: "You were there with a megaphone. Gain 2 Media. Whoever holds the most Supremo cards gains 2 Clout from the backlash.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "res", who: "most:sup", d: { clout: 2 } }] },
    { t: "Boycott Goes Viral", tone: "±", x: "The player(s) with the most Capitalist cards lose any 2 resources. You gain 1 Media for starting it.", fx: [{ op: "res", who: "most:cap", d: { any: -2 } }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Culture-War Ceasefire", tone: "+", x: "Everyone with 2+ Idealist cards gains 1 free voter.", fx: [{ op: "voters", who: "has:ide:2", n: 1 }] },
    { t: "Old Tweet Unearthed", tone: "-", x: "Something you posted in 2011 resurfaces. Lose any 2 resources and discard 1 of your non-Volatile voters.", fx: [{ op: "res", who: "self", d: { any: -2 } }, { op: "discard", who: "self", n: 1 }] },
    { t: "Festival Unites the Nation", tone: "+", x: "Every player gains any 1 resource. You hosted it: gain 1 free voter.", fx: [{ op: "res", who: "all", d: { any: 1 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Blasphemy Accusation", tone: "-", x: "Lose any 2 resources. The outrage cycle feeds whoever holds the most Showstopper cards: they gain 2 Media.", fx: [{ op: "res", who: "self", d: { any: -2 } }, { op: "res", who: "most:sho", d: { media: 2 } }] },
  ],
  conspiracies: [
    { t: "Manufactured Outrage", cost: 4, x: "Every other player loses any 1 resource. You gain 2 Media.", fx: [{ op: "res", who: "others", d: { any: -1 } }, { op: "res", who: "self", d: { media: 2 } }] },
    { t: "Dig Up Old Posts", cost: 5, x: "Discard 2 voters belonging to one opponent (majority voters allowed).", fx: [{ op: "hit", n: 2 }] },
    { t: "Astroturf Movement", cost: 5, x: "A ‘grassroots’ movement appears overnight. Gain 2 free voters.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Culture-Ministry Purge", cost: 5, x: "Convert 1 opponent voter and snatch 1 resource from that opponent.", fx: [{ op: "convert", n: 1 }, { op: "snatch", n: 1 }] },
  ],
};
