export default {
  id: "desi", name: "Desi Durbar (India)", icon: "🪔", color: "#e08a00",
  blurb: "Language wars, reservations, freebies, renamed cities, cricket and resort politics.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should cow slaughter be banned nationwide?", a: ["sup", "Yes. Faith and tradition must be protected by law."], b: ["cap", "No. The leather and meat export industry is worth billions."], s: 3, adv: "m" },
    { q: "Should Hindi be mandatory in schools in every state?", a: ["cap", "No. Teach English and coding. That’s what pays."], b: ["sup", "Yes. One nation, one language."], s: 3 },
    { q: "Should farmland be acquired for industrial corridors without the farmers’ consent?", a: ["cap", "Yes. Factories create more jobs than fields."], b: ["sup", "No. The farmer is the soul of the nation. No corporate corridor takes his land."], s: 3 },
    { q: "Should cricket broadcasting rights be sold to foreign companies?", a: ["sup", "No. Cricket is our religion — it stays in Indian hands."], b: ["cap", "Yes. Highest bidder wins. Cricket is a business."], s: 1 },
    // Capitalist vs Showstopper
    { q: "Should election freebies — free power, laptops, TVs — be banned?", a: ["cap", "Yes. Freebies wreck state budgets."], b: ["sho", "No! Free TVs that only broadcast my rallies. Genius."], s: 2 },
    { q: "Should film stars have to declare their political endorsements and payments?", a: ["sho", "Yes. Declare everything — and charge more for the endorsements that survive."], b: ["cap", "No. Brand deals are private contracts."], s: 1 },
    { q: "Should every state get its own IPL franchise, even if it loses money?", a: ["cap", "No. Not with public money. Corporate owners or nothing."], b: ["sho", "Yes. More matches, more fireworks, more rallies at the strategic time-out."], s: 1 },
    { q: "Should fantasy-sports and real-money gaming apps be banned as gambling?", a: ["sho", "No — sponsor the national team and put my face on the app."], b: ["cap", "Yes — ban them, and the legal betting market I’m funding takes over."], s: 2 },
    // Capitalist vs Idealist
    { q: "Should caste-based reservations be replaced with income-based ones?", a: ["cap", "Yes. Merit plus need — not birth."], b: ["ide", "No. Caste discrimination isn’t about income; it’s about dignity."], s: 3, adv: "m" },
    { q: "Should manual scavenging be ended immediately with publicly funded sewer robots?", a: ["ide", "Yes, now. No human being should clean sewers by hand."], b: ["cap", "No. Public money is slow. Let sanitation startups compete for it."], s: 2, adv: "t" },
    { q: "Should a Uniform Civil Code replace religious personal laws?", a: ["cap", "Yes. One legal system is simpler for contracts and business."], b: ["ide", "No. Not if it erases minorities. Equal rights must come without forced sameness."], s: 3, adv: "m" },
    { q: "Should entire tribal villages be relocated to make way for coal and lithium mines?", a: ["ide", "No. Forests are home to people who were here before the nation was."], b: ["cap", "Yes. Coal and lithium won’t mine themselves."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should cities with colonial or Mughal-era names be renamed?", a: ["sup", "Yes. Reclaim our heritage."], b: ["sho", "No. Renaming is a one-day story. Fight about it for years instead."], s: 3, adv: "m" },
    { q: "Should a grand temple be built on a disputed religious site?", a: ["sho", "No. Build it somewhere neutral — then broadcast the opening worldwide."], b: ["sup", "Yes. Faith delayed for centuries must not be denied."], s: 3, adv: "m" },
    { q: "Should India boycott Pakistan in all international cricket?", a: ["sup", "Yes. No cricket with those who harbour terror."], b: ["sho", "No! India versus Pakistan is the biggest show on earth."], s: 3 },
    { q: "Should yoga and Sanskrit prayers be compulsory in every school, including minority schools?", a: ["sho", "No. Make it optional and stage a world-record attempt every Yoga Day instead."], b: ["sup", "Yes. Our ancient gift to the world, starting at home — for every child."], s: 3, adv: "m" },
    // Supremo vs Idealist
    { q: "Should inter-faith marriages require prior notice to, and verification by, the government?", a: ["ide", "No. Adults choose whom to love. The state has no say."], b: ["sup", "Yes. Protect our daughters from coercion."], s: 3, adv: "m" },
    { q: "Should fast-track citizenship for refugees depend on their religion?", a: ["sup", "Yes. Protect persecuted minorities of our civilisation first."], b: ["ide", "No. Persecution doesn’t check religion, and neither should we."], s: 3, adv: "m" },
    { q: "Should honour killings be prosecuted under anti-terror laws?", a: ["ide", "Yes. Murder in the name of honour is terror against love."], b: ["sup", "No. Treat it as murder — but don’t let activists defame entire communities."], s: 3, adv: "t" },
    { q: "Should states be allowed to ban meat sales during religious festivals?", a: ["sup", "Yes. Respect the majority’s sentiments."], b: ["ide", "No. Diet is personal. Festivals shouldn’t empty anyone’s plate."], s: 2, adv: "m" },
    // Showstopper vs Idealist
    { q: "Should self-styled godmen be arrested and their ashram wealth seized?", a: ["sho", "No. Their satsangs are the best TV in the country."], b: ["ide", "Yes. Too many have exploited faith for money and worse."], s: 3 },
    { q: "Should dowry cases get fast-track courts and harsher punishment?", a: ["ide", "Yes. Dowry still kills thousands of women every year."], b: ["sho", "No. Fast-track courts are quiet. A ‘Dowry-Free Wedding’ contest with celebrity judges does more."], s: 2, adv: "t" },
    { q: "Should the anti-defection law be scrapped so MLAs can switch parties freely?", a: ["sho", "Yes. Resort politics is the best reality TV we have."], b: ["ide", "No. A voter’s mandate shouldn’t be auctioned in a five-star hotel."], s: 2 },
    { q: "Should films be censored for ‘hurting religious sentiments’?", a: ["ide", "No. Art must be free to question everything, faith included."], b: ["sho", "Yes. A censored film becomes the most pirated film in history. Free marketing."], s: 2 },
  ],
  headlines: [
    { t: "Monsoon Fails", tone: "-", x: "Drought across the farm belt. Every player loses any 1 resource; grain hoarders profit — whoever holds the most Capitalist cards gains 2 Funds.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "res", who: "most:cap", d: { funds: 2 } }] },
    { t: "World Cup Victory!", tone: "+", x: "The nation is delirious. Every player gains 1 Clout; you were in the stands — gain 2 Media.", fx: [{ op: "res", who: "all", d: { clout: 1 } }, { op: "res", who: "self", d: { media: 2 } }] },
    { t: "Resort Politics", tone: "±", x: "MLAs are holed up in a five-star hotel. Auction 3 free voters (minimum bid 3).", fx: [{ op: "auction", n: 3 }] },
    { t: "Income-Tax Raid", tone: "±", x: "The player(s) with the most Capitalist cards lose any 3 resources. You gain 1 Clout.", fx: [{ op: "res", who: "most:cap", d: { any: -3 } }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "Big Fat Viral Wedding", tone: "+", x: "You danced at the wedding of the year. Gain 1 free voter and 1 Media.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Communal Clash", tone: "-", x: "Discard 1 of your non-Volatile voters. Whoever holds the most Supremo cards gains 2 Clout.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "res", who: "most:sup", d: { clout: 2 } }] },
  ],
  conspiracies: [
    { t: "Resort Horse-Trading", cost: 5, x: "Convert 1 opponent voter into yours and gain 1 Funds.", fx: [{ op: "convert", n: 1 }, { op: "res", who: "self", d: { funds: 1 } }] },
    { t: "IT-Cell Blitz", cost: 4, x: "Gain 2 Media and 1 free voter.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Bag of Black Money", cost: 4, x: "Gain any 4 resources.", fx: [{ op: "res", who: "self", d: { any: 4 } }] },
    { t: "Booth Capture", cost: 5, x: "Gain 1 free voter and evict up to 2 opponent voters from that zone.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "evict", n: 2 }] },
  ],
};
