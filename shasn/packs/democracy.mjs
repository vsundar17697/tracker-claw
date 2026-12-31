export default {
  id: "democracy", name: "Democracy & Power", icon: "🗳️", color: "#7a5c2e",
  blurb: "Term limits, jailed opposition leaders, paid votes and suspended elections.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should term limits for the head of state be abolished?", a: ["sup", "Yes. Why change a winning captain mid-match?"], b: ["cap", "No. Markets need a predictable handover, not a ruler for life."], s: 3 },
    { q: "Should corporations be allowed unlimited donations to political parties?", a: ["cap", "Yes. Money is speech, and we have a lot to say."], b: ["sup", "No. Foreign money is foreign interference, and corporations go where the money is."], s: 2 },
    { q: "Should the opposition leader be jailed for ‘anti-national activities’?", a: ["sup", "Yes. If they work against the nation, the nation works against them."], b: ["cap", "No. Political instability spooks the stock market."], s: 3 },
    { q: "Should elections be suspended and the country run by billionaire CEOs for ten years?", a: ["cap", "Yes. Run the country like a company — citizens are shareholders."], b: ["sup", "No. A nation needs one strong leader, not a boardroom."], s: 3 },
    // Capitalist vs Showstopper
    { q: "Should national elections move to app-based voting?", a: ["sho", "Yes! Vote with a swipe, results with fireworks."], b: ["cap", "No. One hack and the market crashes on election night. Keep the paper."], s: 2 },
    { q: "Should sitting politicians be allowed to host their own reality shows?", a: ["cap", "No. Unpaid exposure. Make them buy ad slots like everyone else."], b: ["sho", "Yes. Transparency through entertainment."], s: 1 },
    { q: "Should parliament broadcasts carry commercial breaks to raise money?", a: ["sho", "Yes — and half-time shows."], b: ["cap", "No. Ads in parliament cheapen the brand. Charge for premium access instead."], s: 1 },
    { q: "Should citizens be paid to vote?", a: ["cap", "Yes, a small fee. Incentives drive behaviour."], b: ["sho", "No. Paid voters are boring. Angry voters turn out for free."], s: 2 },
    // Capitalist vs Idealist
    { q: "Should people who skip voting be fined a week’s wages?", a: ["ide", "Yes. Democracy is a duty, not a hobby."], b: ["cap", "No. Forced votes are uninformed votes."], s: 3 },
    { q: "Should lobbying be a crime punishable by prison?", a: ["cap", "No. Lobbyists provide expertise that lawmakers don’t have."], b: ["ide", "Yes. Laws should be written for people, not paying clients."], s: 3 },
    { q: "Should campaigns be publicly funded, with a strict spending cap?", a: ["ide", "Yes. It levels the playing field."], b: ["cap", "No. Fundraising is the first test of a candidate’s appeal."], s: 1 },
    { q: "Should the voting age be lowered to 12?", a: ["cap", "No. Twelve-year-olds can’t even sign a contract."], b: ["ide", "Yes. They’ll live longest with today’s decisions."], s: 2 },
    // Supremo vs Showstopper
    { q: "Should the leader be able to declare an emergency and postpone elections?", a: ["sup", "Yes. In a crisis, stability comes first."], b: ["sho", "No. Cancel the election and you cancel the biggest show in the country."], s: 3 },
    { q: "Should all opposition rallies be banned during national festivals and wartime?", a: ["sho", "No! Rival rallies on the same street — event of the year."], b: ["sup", "Yes. Festivals are sacred; division is not."], s: 3 },
    { q: "Should children of politicians be banned from running for office?", a: ["sup", "No. Leadership runs in good blood."], b: ["sho", "Yes. Ban them and the family feud becomes a soap opera anyway."], s: 2 },
    { q: "Should the constitution be rewritten from scratch?", a: ["sho", "No. Crowdsourced constitutions get rewritten every season. Too much work, even for me."], b: ["sup", "Yes. A new nation needs a new founding document. Ours."], s: 3 },
    // Supremo vs Idealist
    { q: "Should the ruling government appoint all judges?", a: ["sup", "Yes. The people’s mandate should shape the courts."], b: ["ide", "No. An independent judiciary protects us from every government."], s: 3 },
    { q: "Should any region be allowed to break away with a simple majority vote?", a: ["ide", "Yes. Self-determination is a basic democratic right."], b: ["sup", "No. The nation is indivisible."], s: 3 },
    { q: "Should anyone over 70 be banned from holding public office?", a: ["sup", "No. Wisdom grows with age, and our leader is ageless."], b: ["ide", "Yes. Leaders should live long enough to face the consequences."], s: 3 },
    { q: "Should non-citizens who pay taxes be allowed to vote in national elections?", a: ["ide", "Yes. If you live here and pay taxes, you have a stake."], b: ["sup", "No. The vote is the soul of citizenship."], s: 3 },
    // Showstopper vs Idealist
    { q: "Should election debates be scored live by the audience on an app?", a: ["sho", "Yes. Swipe left on boring candidates."], b: ["ide", "No. Policy depth matters more than one-liners."], s: 1 },
    { q: "Should elected representatives be banned from switching parties mid-term?", a: ["ide", "Yes. Voters elected a platform, not a free agent."], b: ["sho", "No. Mid-season transfers keep the league exciting."], s: 3 },
    { q: "Should exit polls be banned until every vote is cast?", a: ["sho", "No. The suspense is half the fun."], b: ["ide", "Yes. Every voter deserves an uninfluenced choice."], s: 1 },
    { q: "Should parliament be replaced entirely by citizens picked at random?", a: ["ide", "Yes. Ordinary people deliberate better than career politicians."], b: ["sho", "No. Random people on a panel make terrible television."], s: 3 },
  ],
  headlines: [
    { t: "Election Rigging Exposed", tone: "±", x: "The leading player(s) discard 1 non-Volatile voter each. You blew the whistle: gain 2 Trust.", fx: [{ op: "discard", who: "leader", n: 1 }, { op: "res", who: "self", d: { trust: 2 } }] },
    { t: "Coalition Collapse", tone: "±", x: "Every player loses any 1 resource. You pick up a defector: gain 1 free voter.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Landslide Poll", tone: "+", x: "Gain 2 Clout and 1 Media.", fx: [{ op: "res", who: "self", d: { clout: 2, media: 1 } }] },
    { t: "Horse-Trading Season", tone: "±", x: "Representatives are for sale. Auction 3 free voters (minimum bid 3).", fx: [{ op: "auction", n: 3 }] },
    { t: "Snap Election Called", tone: "±", x: "Every player gains any 2 resources.", fx: [{ op: "res", who: "all", d: { any: 2 } }] },
    { t: "Defection Wave", tone: "±", x: "Sympathy for the underdog. The trailing player(s) gain 2 free voters.", fx: [{ op: "voters", who: "trailer", n: 2 }] },
  ],
  conspiracies: [
    { t: "Ballot Stuffing", cost: 5, x: "Gain 2 free voters.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Poach a Representative", cost: 5, x: "Convert 1 opponent voter into yours and gain 1 Trust.", fx: [{ op: "convert", n: 1 }, { op: "res", who: "self", d: { trust: 1 } }] },
    { t: "Redraw the Map", cost: 4, x: "Evict up to 2 voters (majority voters allowed) and gain 1 Clout.", fx: [{ op: "evict", n: 2 }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "Party-Fund Laundering", cost: 4, x: "Gain 3 Funds and raise your resource cap by 1 for the rest of the game.", fx: [{ op: "res", who: "self", d: { funds: 3 } }, { op: "cap", who: "self", delta: 1 }] },
  ],
};
