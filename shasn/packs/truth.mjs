export default {
  id: "truth", name: "Media, Speech & Truth", icon: "📡", color: "#3a6ea5",
  blurb: "Fake news, internet shutdowns, billionaire platforms and fact-check ministries.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should all foreign journalists be expelled during election season?", a: ["sup", "Yes. Our news, our narrative, our election."], b: ["cap", "No. Expel the press and foreign investors read it as a coup."], s: 3 },
    { q: "Should the government be able to switch off the internet whenever it declares an emergency?", a: ["cap", "No. Every hour offline costs billions. Riots are cheaper than outages."], b: ["sup", "Yes. Order first, Wi-Fi later."], s: 3 },
    { q: "Should journalists who spread ‘fake news’ go to prison?", a: ["sup", "Yes. Lies against the nation are not journalism. They’re a crime."], b: ["cap", "No. Let advertisers punish them by pulling the money."], s: 3 },
    { q: "Should billionaires be allowed to buy social-media platforms?", a: ["cap", "Yes. Ownership is the ultimate free speech."], b: ["sup", "No. Nobody whose loyalties might lie abroad should own the national megaphone."], s: 2 },
    // Capitalist vs Showstopper
    { q: "Should news channels be allowed to pay sources for exclusive scandals?", a: ["sho", "Yes. Chequebook journalism is still journalism — just faster."], b: ["cap", "No. Paying for scandals inflates the market. Let sources leak for free."], s: 1 },
    { q: "Should podcasters and streamers be regulated like TV broadcasters?", a: ["cap", "No. Regulation kills the creator economy."], b: ["sho", "Yes — license them. Then every banned streamer becomes a martyr with ten million fans."], s: 1 },
    { q: "Should politicians be allowed to charge streaming platforms for exclusive interviews?", a: ["sho", "Yes. Pay-per-view press conferences. Finally, some respect."], b: ["cap", "No. Exclusive deals shrink the audience. Free interviews sell more ads."], s: 2 },
    { q: "Should engagement-maximising algorithms be banned?", a: ["cap", "No. Engagement is revenue. Revenue is jobs."], b: ["sho", "Yes. Ban them, then post the ban. Nothing goes viral like outrage about outrage."], s: 2 },
    // Capitalist vs Idealist
    { q: "Should the public broadcaster be shut down and its budget handed to private news?", a: ["ide", "No. Democracy needs news that isn’t for sale."], b: ["cap", "Yes. If people want it, they’ll subscribe."], s: 3 },
    { q: "Should tech platforms pay news publishers for every article shared?", a: ["cap", "No. Links are free traffic. Publishers should be thanking us."], b: ["ide", "Yes. Journalism is starving while the platforms feast on it."], s: 1 },
    { q: "Should whistleblowers who leak military secrets be pardoned and paid a reward?", a: ["ide", "Yes. Exposing wrongdoing is a public service."], b: ["cap", "No. Leaks scare off investors. Secrets are assets."], s: 3 },
    { q: "Should all political advertising be banned, online and offline?", a: ["cap", "No. Ad budgets are how candidates speak. Banning ads bans speech."], b: ["ide", "Yes. Micro-targeted lies are a threat to democracy."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should journalists who criticise the army be investigated as security threats?", a: ["sup", "Yes. The uniform is sacred."], b: ["sho", "No — invite them on my show and let the audience decide."], s: 3 },
    { q: "Should there be a state-run Ministry of Fact-Checking?", a: ["sho", "No. A ministry fact-checking me? I’ll take my chances with the comment section."], b: ["sup", "Yes. One truth, officially certified."], s: 3 },
    { q: "Should every channel be required to air the leader’s weekly radio address?", a: ["sup", "Yes. The people deserve to hear their leader directly, without filters."], b: ["sho", "No. Forced viewing kills ratings. Make it so good they choose to watch."], s: 2 },
    { q: "Should conspiracy theorists get equal airtime with scientists?", a: ["sho", "Yes. Ratings for a flat-earth debate would be astronomical."], b: ["sup", "No. Airtime belongs to patriots, not cranks or foreign-funded scientists."], s: 3 },
    // Supremo vs Idealist
    { q: "Should police be able to read anyone’s messages without a warrant?", a: ["ide", "No. Privacy is a human right, not a loophole."], b: ["sup", "Yes. Criminals and traitors hide in encrypted chats."], s: 3 },
    { q: "Should anonymous accounts be banned and their owners unmasked?", a: ["sup", "Yes. If you have something to say, say it with your name."], b: ["ide", "No. Anonymity protects the weak from the powerful."], s: 3 },
    { q: "Should blasphemy be a criminal offence?", a: ["ide", "No. Freedom of belief includes the freedom to disbelieve."], b: ["sup", "Yes. Insulting the faith insults the nation."], s: 3, adv: "m" },
    { q: "Should the government be able to order any social-media post taken down?", a: ["sup", "Yes. National interest over individual noise."], b: ["ide", "No. Not without a court order and full public transparency."], s: 3 },
    // Showstopper vs Idealist
    { q: "Should mocking the head of state be a crime?", a: ["ide", "No. The right to mock power is democracy’s canary in the coal mine."], b: ["sho", "Yes. Ban it, and every comedian becomes a viral rebel. Comedy gold."], s: 3 },
    { q: "Should AI news anchors replace human journalists?", a: ["sho", "Yes. They never sleep, never age, and never call a lawyer."], b: ["ide", "No. Accountability needs a human face."], s: 1 },
    { q: "Should reality-TV contestants be protected by labour laws?", a: ["sho", "No. Drama is the job. Read the contract."], b: ["ide", "Yes. Humiliation for profit is still work."], s: 1 },
    { q: "Should ‘misinformation’ be taken down even if it might later turn out to be true?", a: ["ide", "No. Truth deserves due process too."], b: ["sho", "Yes — and when it turns out true, the plot twist is pure gold."], s: 2 },
  ],
  headlines: [
    { t: "Your Private Chats Leaked", tone: "-", x: "Lose any 2 resources. Every other player gains 1 Media from the gossip.", fx: [{ op: "res", who: "self", d: { any: -2 } }, { op: "res", who: "others", d: { media: 1 } }] },
    { t: "Exclusive Interview", tone: "+", x: "The most-watched interview of the year. Gain 3 Media.", fx: [{ op: "res", who: "self", d: { media: 3 } }] },
    { t: "Internet Shutdown", tone: "±", x: "Everyone with 3+ Showstopper cards loses any 2 resources. You gain 1 Clout for ‘restoring order’.", fx: [{ op: "res", who: "has:sho:3", d: { any: -2 } }, { op: "res", who: "self", d: { clout: 1 } }] },
    { t: "Fact-Check Fiasco", tone: "±", x: "The fact-checkers got it wrong. The player(s) with the most Idealist cards lose any 1 resource; the player(s) with the most Showstopper cards gain 2 Media.", fx: [{ op: "res", who: "most:ide", d: { any: -1 } }, { op: "res", who: "most:sho", d: { media: 2 } }] },
    { t: "Trending #1", tone: "+", x: "Gain 1 free voter and 1 Media.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Journalist Arrested", tone: "±", x: "The story belongs to whoever pays. Auction 2 free voters (minimum bid 3).", fx: [{ op: "auction", n: 2 }] },
  ],
  conspiracies: [
    { t: "Paid News", cost: 4, x: "Gain 2 Media and 1 free voter.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Hack and Leak", cost: 5, x: "Snatch 2 resources from one opponent and discard 1 of their voters.", fx: [{ op: "snatch", n: 2 }, { op: "hit", n: 1 }] },
    { t: "Troll Farm", cost: 4, x: "Every other player loses any 2 resources. You gain 1 Media.", fx: [{ op: "res", who: "others", d: { any: -2 } }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Super-Injunction", cost: 4, x: "Choose one: when a Headline would affect you, ignore its effects on you and gain 1 Media — OR gain any 3 resources right now.", fx: [{ op: "res", who: "self", d: { any: 3 } }], val: 4 },
  ],
};
