export default {
  id: "money", name: "Money, Markets & Crypto", icon: "💸", color: "#2e9e6b",
  blurb: "Tariff wars, wealth taxes, memecoins and billionaire city names.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should we slap 200% tariffs on our biggest rival and punish anyone who still trades with them?", a: ["sup", "Yes. Make it here or don’t sell it here."], b: ["cap", "No. Tariffs are a tax on our own shoppers wearing a patriotic costume."], s: 3 },
    { q: "Should the central bank put a third of the nation’s reserves into Bitcoin?", a: ["cap", "Yes. Get in before the other central banks do."], b: ["sup", "No. Real nations hold gold and land. A password is not a treasury."], s: 3 },
    { q: "Should foreigners who already own homes here be forced to sell them to citizens?", a: ["sup", "Yes. Our land is for our children."], b: ["cap", "No. Seize foreign property once and foreign money never comes back."], s: 3 },
    { q: "Should strategic companies be nationalised if a foreign firm tries to buy them?", a: ["cap", "No. Highest bidder wins. Sentiment doesn’t pay dividends."], b: ["sup", "Yes. Some things are not for sale — like our steel, or our pride."], s: 2 },
    // Capitalist vs Showstopper
    { q: "Should meme stocks and crypto be advertised during children’s cartoons?", a: ["sho", "Yes. Get them early — diamond hands start in diapers."], b: ["cap", "No. Burned kids grow into adults who never invest again. Bad for the market."], s: 3 },
    { q: "Should the government launch an official national memecoin?", a: ["cap", "No. A government coin crowds out private projects and spooks real investors."], b: ["sho", "Yes! The leader’s face on a coin that pumps 4000% overnight."], s: 2 },
    { q: "Should billionaires be allowed to buy the naming rights to cities?", a: ["sho", "Yes — auction it live. Highest bidder renames the capital for a year."], b: ["cap", "No. Cities are worth more as brand partners year after year. Never sell the asset."], s: 2 },
    { q: "Should influencers who give financial advice need a licence?", a: ["cap", "No. Caveat emptor. If you invest because of a dance video, that’s on you."], b: ["sho", "Yes. A licence is a blue tick for finfluencers. I’ll frame mine."], s: 1 },
    // Capitalist vs Idealist
    { q: "Should all personal wealth above $100 million be taxed at 100%?", a: ["ide", "Yes. Nobody earns a billion; they extract it."], b: ["cap", "No. Tax wealth and the wealth leaves on the next jet."], s: 3 },
    { q: "Should a four-day week be law, with companies fined for contacting staff on day five?", a: ["cap", "No. Let companies compete on perks. Mandates kill small businesses."], b: ["ide", "Yes. Productivity has soared for decades; wages haven’t. Give people time back."], s: 2 },
    { q: "Should landlords’ empty homes be seized and given to homeless families?", a: ["ide", "Yes. A home is a human right, not a hedge fund’s asset class."], b: ["cap", "No. Seize property once and investors never build another home here."], s: 3 },
    { q: "Should all student debt be cancelled and paid for by taxing the richest universities?", a: ["cap", "No. Why should a plumber pay for a lawyer’s degree?"], b: ["ide", "Yes. We bailed out the banks; we can bail out the graduates."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should the government print money for a festival bonus to every citizen right before the election?", a: ["sup", "Yes. The people deserve a gift from the nation that loves them."], b: ["sho", "No. Free money is forgotten in a week. Give them a scandal and they talk for a year."], s: 2 },
    { q: "Should people who keep their savings in foreign currency be branded ‘economic traitors’?", a: ["sho", "Yes — publish the list. Watch the talk shows explode."], b: ["sup", "No. Name them and they flee with the money. Keep the nation’s savings at home quietly."], s: 3 },
    { q: "Should the stock market be shut down during national crises?", a: ["sup", "Yes. Speculators don’t get to profit while the nation bleeds."], b: ["sho", "No — make crashes a live event with a countdown clock. Chaos is engagement."], s: 2 },
    { q: "Should the leader’s portrait be printed on every new banknote?", a: ["sho", "Yes, with a hologram that winks."], b: ["sup", "No. The nation is bigger than one face. Put the soldiers and farmers on the notes."], s: 2 },
    // Supremo vs Idealist
    { q: "Should welfare be cut off for anyone who wasn’t born a citizen?", a: ["sup", "Yes. Contribution before compensation, and birthright before both."], b: ["ide", "No. Hunger doesn’t check your residency history."], s: 3, adv: "m" },
    { q: "Should all inheritance above $1 million be taxed at 90%?", a: ["ide", "Yes. Dynastic wealth is aristocracy with better branding."], b: ["sup", "No. A family’s legacy is sacred. The state shouldn’t rob the grieving."], s: 3 },
    { q: "Should the minimum wage be doubled?", a: ["sup", "No. Double it for everyone and foreign workers flood in. Citizens first."], b: ["ide", "Yes. Nobody working full-time should live in poverty."], s: 3 },
    { q: "Should debts to loan sharks and predatory lending apps be wiped out by decree?", a: ["ide", "Yes — and build public banking so the poor never need the vultures again."], b: ["sup", "No. Debts are a matter of honour. A people that defaults loses its pride."], s: 2 },
    // Showstopper vs Idealist
    { q: "Should lottery winners be forced to give half to charity?", a: ["sho", "No — but put them on a show where the public votes on how they spend it."], b: ["ide", "Yes. Luck that big owes something back to everyone."], s: 1 },
    { q: "Should CEO pay be capped at 10 times the lowest-paid worker, with jail for dodging it?", a: ["ide", "Yes. Nobody’s work is worth a thousand nurses."], b: ["sho", "No — put every CEO’s salary on a giant screen in the city square instead."], s: 3 },
    { q: "Should brands be allowed to pay MPs to wear their logos in parliament?", a: ["sho", "Yes. I’d look great in a sponsored blazer."], b: ["ide", "No. Our representatives should have exactly one sponsor: the public."], s: 2 },
    { q: "Should cash be abolished so the government can see every purchase anyone makes?", a: ["ide", "No. Cash protects privacy and the poorest people, who are shut out of banks."], b: ["sho", "Yes. Every payment trackable, every purchase a data point, every day a headline."], s: 3 },
  ],
  headlines: [
    { t: "Market Crash", tone: "±", x: "The richest player(s) lose any 3 resources. You gain 1 Clout from the angry crowds.", fx: [{ op: "res", who: "richest", d: { any: -3 } }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "Crypto Bubble Pops", tone: "-", x: "Your campaign’s crypto war-chest evaporates. Lose any 2 resources. The player(s) with the fewest Capitalist cards gain 1 Trust.", fx: [{ op: "res", who: "self", d: { any: -2 } }, { op: "res", who: "least:cap", d: { trust: 1 } }] },
    { t: "Stimulus Cheques", tone: "+", x: "Every player gains any 1 resource. You take credit and gain any 2 more.", fx: [{ op: "res", who: "all", d: { any: 1 } }, { op: "res", who: "self", d: { any: 2 } }] },
    { t: "Tax-Haven Leak", tone: "±", x: "Whoever holds the most Capitalist cards loses any 2 resources. You broke the story: gain 2 Media.", fx: [{ op: "res", who: "most:cap", d: { any: -2 } }, { op: "res", who: "self", d: { media: 2 } }] },
    { t: "Unicorn IPO", tone: "+", x: "A startup you backed lists at a $10 billion valuation. Gain 3 Funds.", fx: [{ op: "res", who: "self", d: { funds: 3 } }] },
    { t: "Bank Run", tone: "±", x: "Desperate depositors will vote for anyone who saves them. Auction 3 free voters (minimum bid 3).", fx: [{ op: "auction", n: 3 }] },
  ],
  conspiracies: [
    { t: "Insider Trading", cost: 4, x: "Gain any 4 resources, then snatch 1 resource from the richest opponent.", fx: [{ op: "res", who: "self", d: { any: 4 } }, { op: "snatch", n: 1, from: "richest" }] },
    { t: "Hostile Takeover", cost: 5, x: "Convert 1 opponent voter into yours, then pay any 1 resource in legal fees.", fx: [{ op: "convert", n: 1 }, { op: "res", who: "self", d: { any: -1 } }] },
    { t: "Pump and Dump", cost: 4, x: "Gain 2 free voters now. Then the bubble bursts: lose any 2 resources.", fx: [{ op: "voters", who: "self", n: 2 }, { op: "res", who: "self", d: { any: -2 } }] },
    { t: "Offshore Accounts", cost: 4, x: "Your resource cap rises by 2 for the rest of the game. Gain 2 Funds.", fx: [{ op: "cap", who: "self", delta: 2 }, { op: "res", who: "self", d: { funds: 2 } }] },
  ],
};
