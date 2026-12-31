export default {
  id: "justice", name: "Crime, Police & Justice", icon: "⚖️", color: "#5c6b7a",
  blurb: "Private prisons, the death penalty, livestreamed trials and vigilante stings.",
  // Every card: one answer starts "Yes", the other "No". s = heat 1–3; adv: "m" mature, "t" trigger warning.
  cards: [
    // Capitalist vs Supremo
    { q: "Should private prisons be paid per prisoner, with bonuses for keeping every cell full?", a: ["cap", "Yes. Efficiency, competition, and a reliable stream of customers."], b: ["sup", "No. Punishment is the state’s sacred duty, not a business."], s: 3 },
    { q: "Should the death penalty be brought back for terrorism?", a: ["sup", "Yes. Some crimes forfeit the right to breathe."], b: ["cap", "No. Executions cost more than life sentences. Do the maths."], s: 3, adv: "t" },
    { q: "Should every adult citizen be required by law to own a gun?", a: ["cap", "Yes. Thirty million new customers overnight."], b: ["sup", "No. Guns belong to the state and its soldiers. Order is not a hobby."], s: 3 },
    { q: "Should executives whose companies kill people through negligence face the death penalty?", a: ["sup", "Yes. Greedy executives who kill for profit are traitors to the people."], b: ["cap", "No. Fines are enough. Execute a CEO and capital flees overnight."], s: 3, adv: "t" },
    // Capitalist vs Showstopper
    { q: "Should all court trials be livestreamed?", a: ["sho", "Yes. Justice is the best drama ever written."], b: ["cap", "No. Live cameras make juries nervous and appeals expensive. Bad for business."], s: 1 },
    { q: "Should cash bail be abolished for non-violent crimes?", a: ["cap", "No. Bail bonds are a booming industry."], b: ["sho", "Yes — and let the accused do a press tour."], s: 2 },
    { q: "Should celebrities be allowed to do community service instead of jail time?", a: ["sho", "Yes. Their community-service vlog will do more good than any cell."], b: ["cap", "No. Rich or poor, the law prices crime the same. That’s a fair market."], s: 2 },
    { q: "Should police hire bounty hunters to catch fugitives?", a: ["cap", "Yes. Outsourced justice at a fraction of the cost."], b: ["sho", "No. Leave the hunt to the police — then sell the documentary rights."], s: 3 },
    // Capitalist vs Idealist
    { q: "Should the police be abolished and replaced by community patrols?", a: ["ide", "Yes. Social workers and neighbours prevent the crimes police only respond to."], b: ["cap", "No. Safe streets are good for business."], s: 3 },
    { q: "Should prisoners be paid minimum wage for prison labour?", a: ["cap", "No. Cheap prison labour keeps prices low."], b: ["ide", "Yes. Unpaid prison labour is slavery in a uniform."], s: 2 },
    { q: "Should people jailed for minor drug offences be released and their records wiped?", a: ["ide", "Yes. The war on drugs was a war on the poor."], b: ["cap", "No. Wiped records hide risk from employers. Hire them with eyes open."], s: 2 },
    { q: "Should billionaires convicted of fraud be stripped of their entire fortune?", a: ["cap", "No. Financial crime is complex, often accidental, and nobody gets hurt."], b: ["ide", "Yes. Stealing millions with a pen is still stealing."], s: 3 },
    // Supremo vs Showstopper
    { q: "Should police killings of notorious criminals in staged ‘encounters’ be tolerated?", a: ["sup", "Yes. If the courts take twenty years, the street delivers justice in twenty seconds."], b: ["sho", "No — but every arrest should be filmed like an action movie."], s: 3, adv: "t" },
    { q: "Should convicted criminals be publicly shamed in town squares?", a: ["sho", "Yes — with a live audience and a voting app."], b: ["sup", "No. Punishment belongs to the state, behind prison walls — not to a mob."], s: 2 },
    { q: "Should the army be deployed to fight crime in our cities?", a: ["sup", "Yes. Soldiers restore order where the police have failed."], b: ["sho", "No. Tanks on Main Street look like a coup on the evening news."], s: 3 },
    { q: "Should convicted sex offenders face chemical castration?", a: ["sho", "No. The headline lasts a day. A public trial lasts a month."], b: ["sup", "Yes. Some crimes demand permanent consequences."], s: 3, adv: "t" },
    // Supremo vs Idealist
    { q: "Should 12-year-olds who commit murder be tried as adults?", a: ["sup", "Yes. Adult crime, adult time."], b: ["ide", "No. Children can change; prisons make them worse."], s: 3, adv: "t" },
    { q: "Should police use facial recognition to identify and arrest protesters?", a: ["ide", "No. Peaceful protest is the heartbeat of democracy."], b: ["sup", "Yes. Order is not optional."], s: 3 },
    { q: "Should victims’ families decide the sentence for murderers?", a: ["sup", "Yes. Justice belongs to those who suffered."], b: ["ide", "No. Justice must be impartial, not revenge."], s: 3, adv: "t" },
    { q: "Should marital rape be a crime everywhere, without exceptions?", a: ["ide", "Yes. Marriage is not consent. Ever."], b: ["sup", "No. Family matters belong to families and communities, not courtrooms."], s: 3, adv: "t" },
    // Showstopper vs Idealist
    { q: "Should true-crime podcasts need permission from victims’ families?", a: ["sho", "No. Murder is the most popular genre on earth."], b: ["ide", "Yes. Grief is not content."], s: 2 },
    { q: "Should prisons offer free university degrees?", a: ["ide", "Yes. Education is the cheapest crime prevention ever invented."], b: ["sho", "No. ‘Lockup Scholars’ only works if the degree is earned the hard way on camera."], s: 1 },
    { q: "Should online vigilante groups that run stings on predators be allowed?", a: ["sho", "Yes. Stings on livestream — justice and content."], b: ["ide", "No. Due process matters, even for the worst among us."], s: 3, adv: "t" },
    { q: "Should children under 16 be immune from prosecution, whatever the crime?", a: ["ide", "Yes. Children belong in classrooms, not courtrooms."], b: ["sho", "No. Teen-crime stories get the most clicks."], s: 3 },
  ],
  headlines: [
    { t: "Prison Break", tone: "-", x: "Discard 1 of your non-Volatile voters. Whoever holds the most Showstopper cards broadcasts the manhunt and gains 1 free voter.", fx: [{ op: "discard", who: "self", n: 1 }, { op: "voters", who: "most:sho", n: 1 }] },
    { t: "Landmark Verdict", tone: "+", x: "Gain 2 Trust. Everyone with 3+ Idealist cards gains 1 Trust.", fx: [{ op: "res", who: "self", d: { trust: 2 } }, { op: "res", who: "has:ide:3", d: { trust: 1 } }] },
    { t: "Police Brutality Video", tone: "±", x: "The player(s) with the most Supremo cards lose any 2 resources. You gain 1 Media.", fx: [{ op: "res", who: "most:sup", d: { any: -2 } }, { op: "res", who: "self", d: { media: 1 } }] },
    { t: "Corruption Raid", tone: "±", x: "Investigators raid the richest player(s): they lose any 3 resources.", fx: [{ op: "res", who: "richest", d: { any: -3 } }] },
    { t: "Crime Wave", tone: "±", x: "Everyone with no Supremo cards loses any 1 resource. You promise a crackdown: gain 2 Clout.", fx: [{ op: "res", who: "none:sup", d: { any: -1 } }, { op: "res", who: "self", d: { clout: 2 } }] },
    { t: "Presidential Pardon", tone: "+", x: "A grateful convict’s family campaigns for you. Gain 1 free voter and 1 Clout.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "res", who: "self", d: { clout: 1 } }] },
  ],
  conspiracies: [
    { t: "Frame Job", cost: 5, x: "Discard 2 voters of one opponent and snatch 1 resource from them.", fx: [{ op: "hit", n: 2 }, { op: "snatch", n: 1 }] },
    { t: "Bribe the Judge", cost: 4, x: "Gain any 3 resources and 1 Clout.", fx: [{ op: "res", who: "self", d: { any: 3, clout: 1 } }] },
    { t: "Witness Protection", cost: 4, x: "Gain 1 free voter. Until your next turn, none of your voters can be discarded, evicted or converted.", fx: [{ op: "voters", who: "self", n: 1 }, { op: "note" }], val: 4 },
    { t: "Police Crackdown", cost: 5, x: "Evict up to 3 voters from one zone (majority voters allowed).", fx: [{ op: "evict", n: 3 }] },
  ],
};
