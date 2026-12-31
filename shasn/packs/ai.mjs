export default {
  id: "ai", name: "AI & The Machine Age", icon: "🤖", color: "#2f80ed",
  blurb: "Robot taxes, deepfakes, killer drones and chatbot girlfriends.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should companies pay a sacked worker’s full salary for five years for every job they hand to AI?", a: ["cap", "No. Make robots that expensive and the factories move to a country that loves machines."], b: ["sup", "Yes. A company that sacks our people for a machine pays until they’re back on their feet."], s: 3 },
    { q: "Should every foreign chatbot be banned, leaving citizens only a state AI that follows the national line?", a: ["sup", "Yes. Our culture, our data, our machine. Foreign chatbots are digital colonialism."], b: ["cap", "No. Ban the best tools and our startups lose to every rival on earth."], s: 3 },
    { q: "Should selling AI chips to rival nations be punished as treason, with prison for the executives?", a: ["sup", "Yes. Selling the enemy a brain is treason with a receipt."], b: ["cap", "No. Jail our chip bosses and the talent emigrates by Friday."], s: 3 },
    { q: "Should predictive-policing algorithms be deployed in every major city?", a: ["cap", "Yes — outsourced to a private vendor with a per-arrest performance bonus."], b: ["sup", "No. Our police know our streets; no Silicon Valley black box tells them where to march."], s: 3 },
    // Capitalist vs Showstopper
    { q: "Should AI girlfriends and boyfriends be legal to sell to anyone over 16?", a: ["cap", "Yes. Loneliness is a trillion-dollar market and we’re already late."], b: ["sho", "No — keep them illegal. Nothing goes viral like a black market and a moral panic."], s: 3, adv: "m" },
    { q: "Should fake videos of politicians committing crimes be legal if they carry a tiny ‘satire’ label?", a: ["sho", "Yes. I’ve already commissioned one of my rival singing karaoke in prison."], b: ["cap", "No. Deepfake lawsuits will bankrupt every platform that hosts them."], s: 3 },
    { q: "Should tech CEOs be personally liable when their AI causes a death?", a: ["cap", "No. Nobody jails the car maker for a drunk driver. Innovation needs immunity."], b: ["sho", "Yes — and the trial should be prime-time, with the audience voting on the verdict."], s: 3 },
    { q: "Should universities be scrapped and employers hire whoever passes an AI-graded test?", a: ["sho", "Yes. Degrees are old money’s moat. Let the genius from nowhere win."], b: ["cap", "No. Universities are a trillion-dollar export industry. Don’t burn the brand."], s: 2 },
    // Capitalist vs Idealist
    { q: "Should AI companies be nationalised and their profits paid to every citizen as a monthly cheque?", a: ["ide", "Yes. If machines take the jobs, the dividends belong to everyone."], b: ["cap", "No. Seize the labs and the next breakthrough happens in someone else’s country."], s: 3 },
    { q: "Should AI models trained on artists’ work without permission be deleted by court order?", a: ["cap", "No. Everything online is public. Learning from it isn’t stealing."], b: ["ide", "Yes. Built on theft, it dies with the theft. No exemption for billion-dollar scrapers."], s: 3 },
    { q: "Should AI decide who gets organ transplants and ICU beds, with no human appeal?", a: ["cap", "Yes. It’s cheaper, faster, and it never plays favourites."], b: ["ide", "No. Who lives and dies must stay a human decision someone answers for."], s: 3, adv: "t" },
    { q: "Should researchers who secretly build superintelligent AI go to prison like nuclear smugglers?", a: ["ide", "Yes. We don’t get a second try at creating something smarter than us."], b: ["cap", "No. Jail the scientists and the lead goes to whoever ignores the treaty."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should the government run an AI that scores every citizen’s loyalty from their online activity?", a: ["sup", "Yes. Good citizens have nothing to fear — and plenty of points to earn."], b: ["sho", "No. A secret score is boring. Give me public scandals, not quiet spreadsheets."], s: 3 },
    { q: "Should chatbots be required to refuse questions that criticise the national leadership?", a: ["sho", "No — let them roast everyone. The clips will write my campaign for me."], b: ["sup", "Yes. A machine that mocks the nation is an enemy machine."], s: 3 },
    { q: "Should autonomous drones be allowed to patrol the border with lethal force?", a: ["sup", "Yes. Machines don’t hesitate and don’t take bribes."], b: ["sho", "No. One viral clip of a drone mistake and the whole government falls."], s: 3, adv: "t" },
    { q: "Should the ruling party be allowed to run ads with AI clones of dead national heroes endorsing it?", a: ["sho", "Yes. Nothing says ‘endorsement’ like a resurrected freedom fighter."], b: ["sup", "No. Our heroes are sacred, not puppets for whoever buys the ad slot."], s: 3 },
    // Supremo vs Idealist
    { q: "Should facial-recognition cameras watch every street, school gate and front door?", a: ["sup", "Yes. Safety first. The innocent have nothing to hide."], b: ["ide", "No. A free society doesn’t treat every citizen as a suspect."], s: 3 },
    { q: "Should an AI decide who receives welfare benefits?", a: ["ide", "No. Algorithms quietly punish the poor, and nobody is ever responsible."], b: ["sup", "Yes. It will finally catch the freeloaders and the fake claimants."], s: 3 },
    { q: "When AI wipes out jobs, should immigrants be the first ones laid off?", a: ["sup", "Yes. Our people first in line, always — for jobs and for protection."], b: ["ide", "No. Layoffs go by merit and need, not by passport."], s: 3, adv: "m" },
    { q: "Should online anonymity be abolished, with every post linked to your national ID?", a: ["ide", "No. Anonymity protects whistleblowers, dissidents and abuse survivors."], b: ["sup", "Yes. Anonymous trolls are cowards sabotaging the nation."], s: 3 },
    // Showstopper vs Idealist
    { q: "Should influencers be legally required to label AI-edited faces and bodies?", a: ["ide", "Yes. A generation is growing up hating its own reflection."], b: ["sho", "No. Everyone knows it’s fake. That’s the fun."], s: 1 },
    { q: "Should AI chatbots be allowed to act as therapists for teenagers?", a: ["sho", "Yes. It’s free, it’s 24/7, and it never tells their parents."], b: ["ide", "No. Kids in crisis need people, not autocomplete."], s: 2 },
    { q: "Should an AI that seems conscious get the right to vote?", a: ["sho", "Yes! Robot voters, robot rallies — and I’m the first candidate they endorse."], b: ["ide", "No. Not while millions of humans still can’t vote."], s: 2 },
    { q: "Should parents be fined for giving a smartphone to a child under 16?", a: ["ide", "Yes. Childhood shouldn’t be an engagement metric."], b: ["sho", "No. Ban kids from phones and you’ve banned the next generation of creators."], s: 3 },
  ],
  headlines: [
    { t: "Manifesto Written by a Chatbot", tone: "-", x: "Your speeches were auto-generated, and everyone knows. Lose any 2 resources. Everyone with 3+ Showstopper cards gains 1 Media from the memes.", fx: [{ op: "res", who: "self", d: { any: -2 } }, { op: "res", who: "has:sho:3", d: { media: 1 } }] },
    { t: "Automation Wave", tone: "±", x: "A million jobs vanish overnight. Everyone with no Idealist cards loses any 1 resource. You gain 1 free voter from the newly unemployed.", fx: [{ op: "res", who: "none:ide", d: { any: -1 } }, { op: "voters", who: "self", n: 1 }] },
    { t: "Deepfake Wins the Debate", tone: "+", x: "A deepfake of you destroyed your rival on live TV. Gain 2 Media. Whoever holds the most Showstopper cards gains 1 Media for spreading it.", fx: [{ op: "res", who: "self", d: { media: 2 } }, { op: "res", who: "most:sho", d: { media: 1 } }] },
    { t: "Data-Centre Gold Rush", tone: "+", x: "Chip stocks explode. Gain 2 Funds. Whoever holds the most Capitalist cards also gains 2 Funds.", fx: [{ op: "res", who: "self", d: { funds: 2 } }, { op: "res", who: "most:cap", d: { funds: 2 } }] },
    { t: "Shadow-Banned", tone: "-", x: "The platforms quietly bury your campaign. Discard 1 of your non-Volatile voters.", fx: [{ op: "discard", who: "self", n: 1 }] },
    { t: "Robot Strike-Breakers", tone: "±", x: "Automated factory towns are up for grabs. Auction 2 free voters (minimum bid 3).", fx: [{ op: "auction", n: 2 }] },
  ],
  conspiracies: [
    { t: "Bot Army", cost: 5, x: "Flood every feed. Gain 2 free voters; place them in one zone.", fx: [{ op: "voters", who: "self", n: 2 }] },
    { t: "Deepfake Dossier", cost: 5, x: "Discard 2 voters belonging to one opponent (majority voters allowed, not Volatile).", fx: [{ op: "hit", n: 2 }] },
    { t: "Scraped Their Data", cost: 4, x: "Snatch 3 resources from one opponent.", fx: [{ op: "snatch", n: 3 }] },
    { t: "Algorithmic Takeover", cost: 5, x: "Convert 1 opponent voter anywhere into yours, then gain 1 Media.", fx: [{ op: "convert", n: 1 }, { op: "res", who: "self", d: { media: 1 } }] },
  ],
};
