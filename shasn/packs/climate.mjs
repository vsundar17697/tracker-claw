export default {
  id: "climate", name: "Climate & Energy", icon: "🔥", color: "#e0752d",
  blurb: "Rainforest mining, jet bans, soup on paintings and drowned towns.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should a protected rainforest be opened to mining to pay off the national debt?", a: ["cap", "Yes. Trees don’t pay interest."], b: ["sup", "No. The forest is our ancestors’ land. No mining company takes it, foreign or local."], s: 3 },
    { q: "Should petrol cars be banned by 2030, with fines for anyone still driving one?", a: ["sup", "No. The working man’s truck is not negotiable."], b: ["cap", "Yes. Set the deadline and watch the EV makers race to win it."], s: 3 },
    { q: "Should farmland be seized and turned back into forest to hit climate targets?", a: ["cap", "Yes — if carbon credits pay for it. Land should earn where it earns most."], b: ["sup", "No. Farmers feed this nation. City elites don’t get to turn villages into bear parks."], s: 3 },
    { q: "Should we build a nuclear power plant in every state?", a: ["sup", "No. A reactor in every state makes every state a target. Keep it all in one fortress."], b: ["cap", "Yes. Cheap power, giant contracts, no excuses."], s: 2 },
    // Capitalist vs Showstopper
    { q: "Should private jets be banned and frequent flyers taxed until flying is a luxury again?", a: ["sho", "Yes — and auction the last flight on live TV. Charity and comedy."], b: ["cap", "No. Jets are productivity machines. Tax the airport coffee instead."], s: 3 },
    { q: "Should climate activists who block roads be jailed for years, like terrorists?", a: ["cap", "Yes. Every blocked motorway costs the economy millions."], b: ["sho", "No — give them a talk show. They’re the most-watched people in the country."], s: 3 },
    { q: "Should oil companies be allowed to sponsor — and host — climate summits?", a: ["sho", "Yes. A climate summit on an oil rig is a headline machine."], b: ["cap", "No. Let the market decide which energy wins, not a summit stage."], s: 2 },
    { q: "Should we spray particles into the sky to cool the planet (geoengineering)?", a: ["cap", "Yes — privately. Whoever controls the world’s thermostat sends the invoice."], b: ["sho", "No. Saving the planet quietly is terrible television. Let the crisis play out on air."], s: 2 },
    // Capitalist vs Idealist
    { q: "Should rich countries pay climate reparations to poorer ones?", a: ["ide", "Yes. They burned the planet to get rich. The bill is overdue."], b: ["cap", "No. Growth lifts everyone; guilt payments lift nobody."], s: 3 },
    { q: "Should meat be banned in schools, hospitals and the army to save the planet?", a: ["cap", "No. Let lab-grown meat win on price. Hands off my steak."], b: ["ide", "Yes. The planet can’t afford cheap burgers on the public bill."], s: 3 },
    { q: "Should the richest 1% be limited to one home and one car to cut emissions?", a: ["ide", "Yes. The planet can’t afford a billionaire’s seven houses."], b: ["cap", "No. Cap success and you cap investment in the green tech we need."], s: 3 },
    { q: "Should ‘ecocide’ be an international crime, like genocide?", a: ["cap", "No. Today’s ecocide is tomorrow’s industrial park. Progress is messy."], b: ["ide", "Yes. Killing a river kills people, only slower."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should climate change be dropped from the school curriculum as ‘foreign propaganda’?", a: ["sup", "Yes. Our children should learn our history, not Western panic."], b: ["sho", "No — make it a reality show. Kids vote on which city floods first."], s: 3 },
    { q: "Should we host the World Cup in the desert, with stadiums built by migrant workers in 50°C heat?", a: ["sho", "Yes. Snow machines at half-time. The spectacle is the point."], b: ["sup", "No. Our money builds our people’s homes, not air-conditioning for foreign fans."], s: 3, adv: "t" },
    { q: "Should the leader declare a climate emergency with powers to override the courts?", a: ["sup", "Yes. Emergencies need strongmen, not committees."], b: ["sho", "No. A fake emergency is a ratings dip waiting to happen. Save the drama for a real one."], s: 3 },
    { q: "Should flooded coastal towns be abandoned rather than rebuilt?", a: ["sho", "Yes — turn the drowned town into an underwater theme park. Tourism!"], b: ["sup", "No. Never abandon our ancestral homes. Build the walls higher."], s: 2 },
    // Supremo vs Idealist
    { q: "Should every country be forced to take climate refugees in proportion to its historic emissions?", a: ["ide", "Yes. They lost their country to our emissions."], b: ["sup", "No. Sympathy, yes. Passports, no."], s: 3 },
    { q: "Should religious festivals that pollute rivers be restricted?", a: ["sup", "No. Tradition outlives every environmental regulation."], b: ["ide", "Yes. Faith and clean water can coexist with a few sensible rules."], s: 3, adv: "m" },
    { q: "Should private cars be banned from cities entirely, except for emergency services?", a: ["ide", "Yes. Streets are for people, children and trees — not parking."], b: ["sup", "No. Bureaucrats on bicycles don’t get to tell families how to travel."], s: 2 },
    { q: "Should tribal villages be relocated to build a gigantic solar park?", a: ["sup", "Yes. National progress outweighs a few villages."], b: ["ide", "No. Green colonialism is still colonialism."], s: 3 },
    // Showstopper vs Idealist
    { q: "Should children skip school every Friday to protest for the climate?", a: ["sho", "Yes. Nothing gets coverage like a twelve-year-old with a megaphone."], b: ["ide", "No. Study the solutions on Friday, protest on Saturday."], s: 1 },
    { q: "Should activists who destroy famous paintings for the climate be pardoned?", a: ["ide", "No. Wrecking shared culture alienates the people we need to win over."], b: ["sho", "Yes. Pardon them on live TV. History will call them heroes."], s: 3 },
    { q: "Should SUVs be banned outright, not just their adverts?", a: ["sho", "No. Ban them and every SUV becomes a rebel icon. Tax them and paint them villains."], b: ["ide", "Yes. We banned leaded petrol. These kill more people."], s: 3 },
    { q: "Should people be encouraged to have fewer children to save the climate?", a: ["sho", "Yes! ‘Child-free for the planet’ — get the influencers on it."], b: ["ide", "No. The problem is consumption, not people. Blame the jets, not the babies."], s: 3, adv: "m" },
  ],
  headlines: [
    { t: "Heatwave Breaks Every Record", tone: "±", x: "Everyone with no Idealist cards loses any 2 resources. You gain 1 Trust for opening cooling centres.", fx: [{ op: "res", who: "none:ide", d: { any: -2 } }, { op: "res", who: "self", d: { trust: 1 } }] },
    { t: "Oil Price Spike", tone: "±", x: "Whoever holds the most Capitalist cards gains 3 Funds. You lose any 1 resource at the pump.", fx: [{ op: "res", who: "most:cap", d: { funds: 3 } }, { op: "res", who: "self", d: { any: -1 } }] },
    { t: "Flood Displaces Thousands", tone: "-", x: "Discard 1 of your non-Volatile voters. Every player gains 1 Trust in solidarity.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "res", who: "all", d: { trust: 1 } }] },
    { t: "Green Jobs Boom", tone: "+", x: "Solar factories open in your district. Gain 2 Funds and 1 Trust.", fx: [{ op: "res", who: "self", d: { funds: 2, trust: 1 } }] },
    { t: "Climate Summit Fiasco", tone: "+", x: "The summit was a disaster — and you were the only one on camera. Gain 3 Media. The player(s) with most Idealist cards lose any 1 resource.", fx: [{ op: "res", who: "self", d: { media: 3 } }, { op: "res", who: "most:ide", d: { any: -1 } }] },
    { t: "Wildfire Evacuation", tone: "±", x: "You lead the evacuation (gain 1 Clout). Then auction 2 free voters (minimum bid 3).", fx: [{ op: "res", who: "self", d: { clout: 1 } }, { op: "auction", n: 2 }] },
  ],
  conspiracies: [
    { t: "Greenwashing Campaign", cost: 4, x: "Paint the coal plant green. Gain 2 Trust and 2 Funds.", fx: [{ op: "res", who: "self", d: { trust: 2, funds: 2 } }] },
    { t: "Cloud-Seeding Sabotage", cost: 5, x: "Rain out their rally. Evict up to 2 voters from one zone and gain 1 Media.", fx: [{ op: "evict", n: 2 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Carbon-Credit Scam", cost: 5, x: "Snatch 2 resources from each of up to two opponents.", fx: [{ op: "snatch", n: 4 }] },
    { t: "Pipeline Lobby", cost: 4, x: "Every other player pays you any 1 resource.", fx: [{ op: "tax", n: 1 }] },
  ],
};
