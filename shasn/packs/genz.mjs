export default {
  id: "genz", name: "Gen Z, Work & Love", icon: "💼", color: "#b84fd6",
  blurb: "Return-to-office, gig work, dating apps, kidfluencers and the loneliness economy.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should staff who refuse to return to the office be fired without severance?", a: ["cap", "Yes. Office real estate isn’t going to fill itself."], b: ["sup", "No. A strong worker serves the nation from wherever they stand."], s: 2 },
    { q: "Should the state pay women under 30 a cash bonus for every child they have?", a: ["sup", "Yes. Strong families make strong nations."], b: ["cap", "No. Subsidies distort the market. Let people have kids when they can afford them."], s: 3, adv: "m" },
    { q: "Should gig apps be banned from hiring foreign workers until every citizen courier gets full benefits?", a: ["cap", "No. Flexibility is the product. Benefits and quotas break the model."], b: ["sup", "Yes. Platforms are exploiting our sons and daughters. Citizens first."], s: 3 },
    { q: "Should city kids spend a year doing manual labour on farms and building sites?", a: ["sup", "Yes. Hands in the soil, heads out of phones."], b: ["cap", "No. Forced labour is lost productivity. Pay people and they’ll work harder."], s: 2 },
    // Capitalist vs Showstopper
    { q: "Should dating apps be allowed to charge people to ‘boost’ their profiles?", a: ["sho", "No. Pay-to-win love kills the drama. Let the chaos stay organic."], b: ["cap", "Yes. Love is a marketplace. Always has been."], s: 1 },
    { q: "Should employers be allowed to monitor staff’s personal social media?", a: ["cap", "Yes. Brand reputation is everything."], b: ["sho", "No. Let staff post freely — then fire them live when it goes wrong."], s: 2 },
    { q: "Should children under 13 be banned from all paid online content, including their parents’ vlogs?", a: ["sho", "No. Child stars always existed; now they have ring lights."], b: ["cap", "Yes. Kid influencers mean lawsuits later. Hire adults who look young."], s: 3 },
    { q: "Should employers be allowed to track staff keystrokes and fire the slowest 10% every year?", a: ["cap", "Yes. You’re paid to work, not to coast."], b: ["sho", "No. Let them coast — then film HR panicking."], s: 3 },
    // Capitalist vs Idealist
    { q: "Should unpaid internships be banned?", a: ["ide", "Yes. Only rich kids can afford to work for free."], b: ["cap", "No. Experience is the payment."], s: 1 },
    { q: "Should anyone be banned from owning more than two homes?", a: ["cap", "No. Property is the backbone of wealth creation."], b: ["ide", "Yes. Homes are for living in, not hoarding."], s: 3 },
    { q: "Should the right to ignore work messages after hours be law?", a: ["ide", "Yes. Your boss doesn’t own your evenings."], b: ["cap", "No. Global business never sleeps."], s: 1 },
    { q: "Should loneliness be treated as a public-health crisis with its own minister?", a: ["cap", "No. There’s an app for that, and it’s a growth market."], b: ["ide", "Yes. Isolation kills like smoking. It deserves policy."], s: 1 },
    // Supremo vs Showstopper
    { q: "Should young people who skip national service be barred from university?", a: ["sup", "Yes. Duty before degrees."], b: ["sho", "No. A whole generation in uniform? That’s millions of boring stories."], s: 3 },
    { q: "Should unmarried couples living together be discouraged by law?", a: ["sho", "No. ‘Love Island: Live-In Edition’ is ratings gold."], b: ["sup", "Yes. Our traditions, our families."], s: 3, adv: "m" },
    { q: "Should the government run its own matchmaking app to raise the birth rate?", a: ["sho", "Yes. ‘Swipe for the Nation’."], b: ["sup", "No. Marriage is a family matter, arranged by elders, not apps."], s: 2 },
    { q: "Should violent video games be banned for everyone, adults included?", a: ["sup", "Yes. A nation of trigger-happy gamers is a nation in decay."], b: ["sho", "No. Launch a national esports league instead."], s: 2 },
    // Supremo vs Idealist
    { q: "Should men’s-rights groups get the same public funding as women’s groups?", a: ["ide", "No. Don’t turn pain into a gender war. Fund mental health for everyone."], b: ["sup", "Yes. Men are the forgotten backbone of the nation."], s: 3 },
    { q: "If military service is compulsory, should women be conscripted too?", a: ["sup", "No. Women serve the nation by protecting the home."], b: ["ide", "Yes. If service is mandatory, it applies equally."], s: 3 },
    { q: "Should young people be guaranteed a public job if they can’t find work?", a: ["ide", "Yes. Unemployment wastes talent and hope."], b: ["sup", "No. A guaranteed job breeds dependence. Let them hustle for the nation."], s: 2 },
    { q: "Should adult websites be banned nationwide?", a: ["sup", "Yes. Protect our children from moral decay."], b: ["ide", "No. Ban it and you build a censorship machine that won’t stop there."], s: 3, adv: "m" },
    // Showstopper vs Idealist
    { q: "Should employers be allowed to fire people for their political posts?", a: ["ide", "No. Private opinions shouldn’t cost you your livelihood."], b: ["sho", "Yes. Post responsibly, or post your CV."], s: 3 },
    { q: "Should ‘hustle-culture’ influencers have to disclose their real income?", a: ["sho", "No — mystery is the brand."], b: ["ide", "Yes. Teenagers are going broke chasing fake lifestyles."], s: 1 },
    { q: "Should every worker get a legal minimum of paid holidays?", a: ["ide", "Yes. Rest is a right."], b: ["sho", "No. Holidays are dead air. Nobody trends from a beach chair."], s: 1 },
    { q: "Should parents be fined for posting their children online without consent?", a: ["sho", "No. Family vlogs are the backbone of the internet."], b: ["ide", "Yes. Children deserve a childhood without a digital footprint."], s: 2 },
  ],
  headlines: [
    { t: "Mass Layoffs", tone: "-", x: "Every player loses any 1 resource. Stocks soar on the cuts: whoever holds the most Capitalist cards gains 2 Funds.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "res", who: "most:cap", d: { funds: 2 } }] },
    { t: "Gen Z Adopts You", tone: "+", x: "Teenagers decide you’re iconic. Gain 2 Media and 1 Trust.", fx: [{ op: "res", who: "self", d: { media: 2, trust: 1 } }] },
    { t: "Housing Bubble Bursts", tone: "±", x: "The richest player(s) lose any 2 resources. You gain 1 Clout.", fx: [{ op: "res", who: "richest", d: { any: -2 } }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "General Strike", tone: "±", x: "Everyone with no Idealist cards loses any 1 resource. You march with the workers: gain 1 free voter.", fx: [{ op: "res", who: "none:ide", d: { any: -1 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Youth Turnout Surge", tone: "+", x: "The trailing player(s) gain 1 free voter. You gain 1 Media.", fx: [{ op: "voters", who: "trailer", n: 1 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Dating-App Data Leak", tone: "-", x: "Your profile is now public. Discard 1 of your non-Volatile voters; gain 1 Media.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "res", who: "self", d: { media: 1 } }] },
  ],
  conspiracies: [
    { t: "Union Busting", cost: 4, x: "Every other player loses any 1 resource. You gain 2 Funds.", fx: [{ op: "res", who: "others", d: { any: -1 } }, { op: "res", who: "self", d: { funds: 2 } }] },
    { t: "Fake Grassroots Page", cost: 5, x: "Gain 2 free voters.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Catfish Scandal", cost: 5, x: "Discard 2 voters of one opponent and gain 1 Media.", fx: [{ op: "hit", n: 2 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Gig-Platform Deal", cost: 4, x: "Gain 2 Funds, 1 Clout and any 1 resource.", fx: [{ op: "res", who: "self", d: { funds: 2, clout: 1, any: 1 } }] },
  ],
};
