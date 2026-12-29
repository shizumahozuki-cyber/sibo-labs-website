import type { PhotoName } from "./photos";

export const clinic = {
  name: "Novacare Dental",
  phone: "+00 555 0162",
  email: "hello@novacare.example",
  address: ["2nd floor, 48 Linden Avenue", "Port Marin"],
  hours: [["Monday to Thursday", "8:00 to 18:00"], ["Friday", "8:00 to 16:00"], ["Saturday", "9:00 to 13:00"], ["Sunday", "Closed"]] as [string, string][],
};

export type Service = {
  slug: string; name: string; short: string; line: string; photo: PhotoName; alt: string; time: string; visits: string;
  what: string; when: string[]; steps: { name: string; text: string }[]; after: string[]; questions: { q: string; a: string }[];
};

/** General patient information written for a demonstration. It is not medical advice. */
export const services: Service[] = [
  {
    slug: "check-ups", name: "Check-ups and cleaning", short: "Check-ups", line: "The visit that keeps the other visits short.", photo: "check", alt: "Model of a molar with a dental mirror beside it", time: "45 minutes", visits: "One visit",
    what: "We look at your teeth, gums, bite and the lining of your mouth, take X-rays only when they would change what we do, and clean away what brushing leaves behind.",
    when: ["You have not had one in the last six to twelve months", "Your gums bleed when you brush", "You are planning treatment and want a clear starting point"],
    steps: [{ name: "Talk", text: "Anything new, anything that worries you, and any medicine you take." }, { name: "Look", text: "A full examination, with a screen so you can see what we see." }, { name: "Clean", text: "Scaling and polishing, with numbing gel if your teeth are sensitive." }, { name: "Plan", text: "A short written summary. If nothing needs doing, we say so." }],
    after: ["Your teeth may feel sensitive to cold for a day", "You can eat straight away unless we applied fluoride", "We suggest a date for next time based on your own risk"],
    questions: [{ q: "How often should I come?", a: "Many people come every six to twelve months. Your dentist will suggest an interval that fits your teeth and gums." }, { q: "Are X-rays always needed?", a: "No. We take them when they would help us find or rule out something we cannot see." }],
  },
  {
    slug: "fillings", name: "Fillings and repairs", short: "Fillings", line: "Small repairs, colour-matched and done while you listen to something.", photo: "tooth", alt: "Model of a healthy molar with its roots", time: "30 to 60 minutes", visits: "Usually one visit",
    what: "When part of a tooth is lost to decay or a chip, we remove what is damaged and rebuild the shape with a tooth-coloured material.",
    when: ["A tooth is sensitive to sweet, hot or cold", "You can feel a rough edge or a hole", "An old filling has cracked or come loose"],
    steps: [{ name: "Numb", text: "Gel first, then a slow injection. We wait until it works." }, { name: "Prepare", text: "The damaged part is removed and the tooth is kept dry." }, { name: "Build", text: "Material is added in thin layers and set with a light." }, { name: "Check", text: "You bite, we adjust, until you stop noticing it." }],
    after: ["Wait until the numbness is gone before you eat", "Mild sensitivity can last a few days", "Call us if your bite still feels high after a week"],
    questions: [{ q: "Will it hurt?", a: "Most people feel pressure but not pain. Raise a hand at any time and we stop." }, { q: "Will people see it?", a: "We match the shade to your tooth in daylight before we begin." }],
  },
  {
    slug: "whitening-and-veneers", name: "Cosmetic dentistry", short: "Cosmetic", line: "Changes that look like you on a good day.", photo: "clean", alt: "Model of a molar being brushed", time: "Consultation of 40 minutes", visits: "Two to four visits",
    what: "Whitening, bonding and veneers can change colour and shape. We start with a mock-up so you can see a likely result before anything permanent.",
    when: ["Stains do not respond to cleaning", "A tooth is chipped, short or uneven", "You want to know what is possible before deciding"],
    steps: [{ name: "Listen", text: "What bothers you, and what you would like to keep." }, { name: "Mock-up", text: "A temporary preview on your own teeth." }, { name: "Decide", text: "Costs, limits and upkeep in writing. Take it home and think." }, { name: "Treat", text: "In stages, with time to adjust in between." }],
    after: ["Avoid strongly coloured food for two days after whitening", "A night guard may be suggested if you grind your teeth", "Veneers need the same cleaning as natural teeth"],
    questions: [{ q: "Does whitening damage teeth?", a: "Used as directed by a dentist it is generally considered safe. Temporary sensitivity is common." }, { q: "Are veneers permanent?", a: "The preparation usually is, which is why we show you a mock-up and give you time first." }],
  },
  {
    slug: "orthodontics", name: "Orthodontics", short: "Orthodontics", line: "Straighter teeth, at the age you are now.", photo: "brace", alt: "Model of front teeth with braces and blue bands", time: "First visit of 50 minutes", visits: "Every six to ten weeks",
    what: "Fixed braces or clear aligners move teeth gradually. We scan your teeth, show you the plan on screen and explain which option suits you and why.",
    when: ["Teeth are crowded or have gaps", "Your bite makes some teeth do too much work", "You wore braces before and things have moved"],
    steps: [{ name: "Scan", text: "A digital scan in place of a tray of putty." }, { name: "Plan", text: "You see each stage and an estimated length." }, { name: "Fit", text: "Braces are bonded or your first aligners are fitted." }, { name: "Hold", text: "Retainers keep the result. This part matters most." }],
    after: ["Expect tightness for two or three days after each change", "Keep a small brush with you", "Wear retainers for as long as your dentist advises"],
    questions: [{ q: "Am I too old?", a: "Healthy teeth can be moved at most ages. We check gums and bone first." }, { q: "Braces or aligners?", a: "Some movements need braces. When both would work, the choice is yours." }],
  },
  {
    slug: "implants", name: "Implants", short: "Implants", line: "A replacement that stands on its own.", photo: "implant", alt: "Model showing an implant screw, connector and crown", time: "Planning visit of 60 minutes", visits: "Three to five over several months",
    what: "An implant is a small titanium post placed in the jaw to hold a crown. It replaces a missing tooth without relying on the ones beside it.",
    when: ["You are missing one or more teeth", "A denture or bridge no longer fits well", "A tooth cannot be saved and you want to plan ahead"],
    steps: [{ name: "Plan", text: "A 3D scan shows bone, nerves and the best position." }, { name: "Place", text: "The post is placed under local anaesthetic." }, { name: "Heal", text: "Bone joins to the post, usually over three to six months." }, { name: "Restore", text: "A connector and a crown matched to your teeth." }],
    after: ["Some swelling is normal for a few days", "Soft food at first, then as advised", "Clean around it every day and keep your reviews"],
    questions: [{ q: "Is everyone suitable?", a: "Not always. Smoking, some medicines and bone loss can matter, so we check these first." }, { q: "Is there an alternative?", a: "Often a bridge or a denture. We compare them with you honestly, including cost." }],
  },
  {
    slug: "childrens-dentistry", name: "Dental care for children", short: "Children", line: "First visits are for sitting in the big chair and going up and down.", photo: "aligner", alt: "Model of a full arch of teeth", time: "30 minutes", visits: "Every six months",
    what: "We go at your child's pace. Early visits are mostly about getting used to the room, counting teeth and learning to brush properly.",
    when: ["The first tooth has come through", "Your child has a toothache or a knock to a tooth", "Adult teeth are arriving and you would like advice"],
    steps: [{ name: "Say hello", text: "Meet the dentist, choose a sticker, ride the chair." }, { name: "Count", text: "We count teeth out loud and look at how they meet." }, { name: "Protect", text: "Fluoride or sealants when they would help." }, { name: "Practise", text: "Brushing with a mirror, for children and for parents." }],
    after: ["Praise the visit, whatever happened", "Water between meals does more than any toothpaste", "Bring the favourite toy next time too"],
    questions: [{ q: "When should we first come?", a: "Many dental associations suggest around the first birthday, or when the first tooth appears." }, { q: "What if my child refuses?", a: "Then we wave, talk and try another day. That still counts as a good visit." }],
  },
];
export const findService = (slug: string) => services.find((s) => s.slug === slug);

export type Dentist = { id: string; name: string; role: string; focus: string; text: string; days: number[]; look: { skin: string; hair: string; style: "bun" | "short" | "curls" | "bob"; bg: string; glasses?: boolean; beard?: boolean } };

/** Fictional people. No qualifications are listed because none are real. */
export const dentists: Dentist[] = [
  { id: "amara", name: "Dr. Amara Okafor", role: "Lead dentist", focus: "Check-ups, implants", text: "Draws every plan by hand before she explains it. Patients keep the drawings.", days: [1, 2, 3, 4], look: { skin: "#8d5a3b", hair: "#1c1516", style: "bun", bg: "#cfe2f8" } },
  { id: "luis", name: "Dr. Luis Navarro", role: "Orthodontist", focus: "Braces, aligners", text: "Wore braces twice. Will tell you exactly what week two feels like.", days: [2, 3, 5], look: { skin: "#d9a57d", hair: "#2e211b", style: "short", bg: "#f6dcd6", beard: true } },
  { id: "mei", name: "Dr. Mei Tanaka", role: "Children's dentist", focus: "First visits, prevention", text: "Has a sticker for every occasion, including the ones that did not go well.", days: [1, 3, 5, 6], look: { skin: "#f0c9a6", hair: "#251c1f", style: "bob", bg: "#d9eee4" } },
  { id: "sam", name: "Dr. Sam Whitlock", role: "Cosmetic dentist", focus: "Whitening, veneers", text: "Most likely to suggest doing less than you asked for.", days: [2, 4, 5, 6], look: { skin: "#eabf9e", hair: "#9a5a35", style: "curls", bg: "#e3e0f5", glasses: true } },
];

export const faqs = [
  { group: "Before you come", items: [
    { q: "Do I need a referral?", a: "No. You can request an appointment directly, online or by phone." },
    { q: "What should I bring?", a: "A list of any medicine you take, your insurance details if you have cover, and recent X-rays if another clinic has them." },
    { q: "I have not been for years. Will I be told off?", a: "No. We start from where you are, and most people who say this have less to fix than they feared." },
  ] },
  { group: "Cost and payment", items: [
    { q: "How do I know what it will cost?", a: "You get a written estimate before treatment starts. If anything changes, we stop and ask first." },
    { q: "Can I pay in stages?", a: "For longer treatments, yes. We agree the dates with you at the planning visit." },
    { q: "Do you take insurance?", a: "On a real clinic's website, accepted insurers would be listed here. This is a demonstration." },
  ] },
  { group: "Comfort and safety", items: [
    { q: "I am nervous. What can you do?", a: "Tell us when you book. We can plan a visit with no treatment, agree a stop signal, take breaks and talk through ways to numb or relax you." },
    { q: "Is the clinic accessible?", a: "Yes. There is a lift from the street, a step-free entrance and a treatment room with space for a wheelchair." },
  ] },
  { group: "Emergencies", items: [
    { q: "What counts as an emergency?", a: "Severe pain, swelling, a knocked-out tooth or bleeding that will not stop. Call us and we will try to see you the same day." },
    { q: "When should I go to a hospital instead?", a: "Go to emergency care straight away if swelling makes it hard to breathe or swallow, or after a serious injury to the head or face." },
  ] },
];
