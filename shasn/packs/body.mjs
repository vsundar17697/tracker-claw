export default {
  id: "body", name: "Body & Bioethics", icon: "🧬", color: "#1aa39a",
  blurb: "Weight-loss jabs, designer babies, organ markets, abortion and assisted dying.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should obese people pay higher taxes unless they take weight-loss injections?", a: ["cap", "Yes. Price the risk. Healthier citizens, cheaper insurance."], b: ["sup", "No. The state doesn’t shame its own people. Fund the jabs and make them strong."], s: 3, adv: "m" },
    { q: "Should childless adults over 35 pay a special tax?", a: ["sup", "Yes. The nation needs babies, not excuses."], b: ["cap", "No. Children are a private choice. Tax the cradle and you tax freedom."], s: 3, adv: "m" },
    { q: "Should people be allowed to sell their kidneys legally?", a: ["cap", "Yes. Your body, your market. Regulated, taxed, efficient."], b: ["sup", "No. A citizen’s body is not merchandise for foreigners."], s: 3, adv: "m" },
    { q: "Should gene-editing embryos be allowed?", a: ["sup", "Yes — to make our people stronger, healthier and smarter than other nations."], b: ["cap", "No. Regulation would choke it; keep it legal elsewhere and sell the clinics abroad."], s: 3 },
    // Capitalist vs Showstopper
    { q: "Should experimental life-extension treatments be sold to billionaires before they’re fully tested?", a: ["cap", "Yes. Rich early adopters fund the cheap mass version later."], b: ["sho", "No. If a billionaire dies on a drip, the whole sector crashes. Test first, sell second."], s: 2 },
    { q: "Should cosmetic-surgery ads be banned on social media?", a: ["sho", "No. Before-and-after reels are the highest-performing content ever made."], b: ["cap", "Yes. Unregulated ads mean botched jobs and class actions. Clean up the market."], s: 1 },
    { q: "Should all drugs, including cocaine and heroin, be legal and sold in licensed shops?", a: ["cap", "Yes. Tax it, brand it, regulate it. Cartels hate competition."], b: ["sho", "No. Keep it illegal. A celebrity drug bust beats a dispensary opening every time."], s: 3, adv: "m" },
    { q: "Should drug companies be allowed to advertise prescription medicines on TV?", a: ["sho", "Yes. Every ad break a medical drama."], b: ["cap", "No. Ads drive up prices and invite lawsuits. Sell to doctors, not viewers."], s: 1 },
    // Capitalist vs Idealist
    { q: "Should private healthcare be banned so rich and poor wait in the same queue?", a: ["ide", "Yes. Nobody should buy their way past a dying child."], b: ["cap", "No. Ban private care and the best doctors leave the country."], s: 3 },
    { q: "Should the state seize vaccine patents and jail executives who price-gouge in a pandemic?", a: ["cap", "No. Break patents and the next vaccine never gets invented."], b: ["ide", "Yes. Profit shouldn’t decide who survives a pandemic."], s: 3 },
    { q: "Should commercial surrogacy be legal?", a: ["ide", "No. Wombs aren’t a gig economy."], b: ["cap", "Yes. Fair pay for a service, clear contracts, happy families."], s: 3, adv: "m" },
    { q: "Should employers be allowed to screen job applicants’ DNA?", a: ["cap", "Yes. Better data, better hiring."], b: ["ide", "No. Nobody should be punished for the genes they were born with."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should people who refuse vaccines in a pandemic be denied hospital treatment?", a: ["sup", "Yes. Discipline saves lives. Those who break ranks go to the back."], b: ["sho", "No. Turn them away and every anti-vaxxer gets a martyr’s documentary."], s: 3 },
    { q: "Should traditional medicine get equal status with modern medicine in public hospitals?", a: ["sho", "No. Equal status is dull. Make them battle it out on prime time instead."], b: ["sup", "Yes. Our ancient wisdom predates their laboratories."], s: 2 },
    { q: "Should doping be legal in a separate ‘Enhanced Games’?", a: ["sho", "Yes. Superhuman world records every weekend. Bring it."], b: ["sup", "No. Our athletes win clean. Purity is national pride."], s: 1 },
    { q: "Should every newborn’s DNA be stored in a national database?", a: ["sup", "Yes. Know your citizens from their first breath."], b: ["sho", "No. A database is boring. Run an ancestry-reveal show instead: ‘Who’s Really One of Us?’"], s: 3 },
    // Supremo vs Idealist
    { q: "Should abortion be legal on request?", a: ["ide", "Yes. Bodily autonomy is non-negotiable."], b: ["sup", "No. Life is sacred, and the nation must protect the unborn."], s: 3, adv: "m" },
    { q: "Should assisted dying be legal for the terminally ill?", a: ["sup", "No. Life is not ours to end. Faith and family first."], b: ["ide", "Yes. Dignity in death is part of a dignified life."], s: 3, adv: "t" },
    { q: "Should drug dealers face the death penalty?", a: ["ide", "No. Addiction needs clinics, not executions."], b: ["sup", "Yes. Dealers murder the nation’s youth one dose at a time."], s: 3, adv: "t" },
    { q: "Should doctors be allowed to refuse procedures that conflict with their religion?", a: ["sup", "Yes. Conscience is a doctor’s first oath."], b: ["ide", "No. Patients come first; doctors serve everyone."], s: 3, adv: "m" },
    // Showstopper vs Idealist
    { q: "Should influencers be banned from promoting diet pills and extreme fasting?", a: ["sho", "No. Just tag it #notmedicaladvice and move on."], b: ["ide", "Yes. Eating disorders are not a trend."], s: 2, adv: "t" },
    { q: "If technology allows, should the minds of dead geniuses be uploaded and ‘revived’?", a: ["ide", "No. The dead have rights too."], b: ["sho", "Yes! A digital Einstein versus a digital Gandhi debate, prime time."], s: 1 },
    { q: "Should mental-health days be legally protected like sick days?", a: ["sho", "No. Every day off becomes a selfie with a face mask. Keep the drama for the office."], b: ["ide", "Yes. A broken mind is as real as a broken leg."], s: 1 },
    { q: "Should psychedelics be legalised for therapy?", a: ["ide", "Yes. The evidence for treating trauma and depression is compelling."], b: ["sho", "No. Legal means regulated, and regulated means boring. Keep the underground retreats."], s: 2 },
  ],
  headlines: [
    { t: "New Pandemic Declared", tone: "-", x: "Every player loses any 1 resource. Whoever holds the most Capitalist cards gains 2 Funds selling masks.", fx: [{ op: "res", who: "all", d: { any: -1 } }, { op: "res", who: "most:cap", d: { funds: 2 } }] },
    { t: "Miracle Drug Approved", tone: "+", x: "You championed the trial. Gain 2 Funds and 1 Trust.", fx: [{ op: "res", who: "self", d: { funds: 2, trust: 1 } }] },
    { t: "Hospital Scandal", tone: "-", x: "Discard 1 of your non-Volatile voters. Everyone with 2+ Showstopper cards gains 1 Media.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "res", who: "has:sho:2", d: { media: 1 } }] },
    { t: "Viral Health Hoax", tone: "±", x: "You shared a miracle cure. It was fake. Gain 2 Media, lose any 1 resource.", fx: [{ op: "res", who: "self", d: { media: 2, any: -1 } }] },
    { t: "Baby Boom", tone: "+", x: "Your baby-bonus scheme is a hit. Gain 1 free voter and 1 Trust.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "res", who: "self", d: { trust: 1 } }] },
    { t: "Organ-Trafficking Ring Busted", tone: "±", x: "Everyone with no Supremo cards gains 1 Trust. Then auction 2 free voters (minimum bid 3).", fx: [{ op: "res", who: "none:sup", d: { trust: 1 } }, { op: "auction", n: 2 }] },
  ],
  conspiracies: [
    { t: "Placebo Campaign", cost: 4, x: "Gain any 3 resources and raise your resource cap by 1 for the rest of the game.", fx: [{ op: "res", who: "self", d: { any: 3 } }, { op: "cap", who: "self", delta: 1 }] },
    { t: "Leaked Medical Records", cost: 5, x: "Discard 2 voters of one opponent and gain 1 Media.", fx: [{ op: "hit", n: 2 }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Pharma Lobbying", cost: 4, x: "Every other player pays you any 1 resource.", fx: [{ op: "tax", n: 1 }] },
    { t: "Quarantine Zone", cost: 5, x: "Choose a zone. Every opponent there discards 1 non-Volatile voter (max 2 voters total).", fx: [{ op: "hit", n: 2 }] },
  ],
};
