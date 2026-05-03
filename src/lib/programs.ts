import { photos } from "./photos";

export type Program = {
  slug: "infants" | "toddlers" | "preschool" | "pre-k";
  age: string;
  ageBrief: string;
  name: string;
  shortName: string;
  ratio: string;
  groupSize: string;
  hours: string;
  tuition: string;
  intro: string;
  longIntro: string;
  photo: string;
  focus: { n: string; title: string; body: string }[];
  weekly: { day: string; morning: string; afternoon: string }[];
  staff: { n: string; name: string; role: string; tenure: string; cert: string; photo: string }[];
  faq: { q: string; a: string }[];
};

export const programs: Program[] = [
  {
    slug: "infants",
    age: "06 WK — 12 MO",
    ageBrief: "6 weeks to 12 months",
    name: "Infants",
    shortName: "Infants",
    ratio: "4 : 1",
    groupSize: "Up to 8",
    hours: "7:00 a.m. – 5:30 p.m.",
    tuition: "$2,485 / month",
    intro: "Slow days. One primary caregiver. Sleep, feeding, and connection on your child's schedule.",
    longIntro:
      "Infants get a primary caregiver for the year — one person who learns your baby first. Days are quiet, predictable, and shaped around feeding and sleep. We do not run a schedule for infants. We respond to one.",
    photo: photos.infants,
    focus: [
      { n: "01", title: "Attachment", body: "Primary-caregiver model. The same person greets your child each morning and writes the daily note each evening." },
      { n: "02", title: "Movement", body: "Floor time. Pikler triangles. Real grass underfoot. We don't 'contain' babies; we give them space to figure out their bodies." },
      { n: "03", title: "Language", body: "Narrated days, slow songs, books at every diaper change. Receptive vocabulary builds long before children speak." },
      { n: "04", title: "Sleep & food", body: "Cribs in a separate quiet room. Real food, prepared in our kitchen. Your routines, not ours." },
    ],
    weekly: [
      { day: "Monday", morning: "Outdoor blanket time, music basket", afternoon: "Story corner, sensory bins" },
      { day: "Tuesday", morning: "Stroller walk to the park", afternoon: "Mirrors and movement" },
      { day: "Wednesday", morning: "Garden visit (weather permitting)", afternoon: "Family-style snack" },
      { day: "Thursday", morning: "Music with Ms. Joelle", afternoon: "Tummy time + reading" },
      { day: "Friday", morning: "Open studio (paint, paper, water)", afternoon: "Quiet song time before pickup" },
    ],
    staff: [
      { n: "01", name: "Joelle Park", role: "Lead Infant Teacher", tenure: "8 years", cert: "ECE B.A., CPR/First Aid", photo: photos.staff1 },
      { n: "02", name: "Naomi Wells", role: "Infant Teacher", tenure: "5 years", cert: "ECE A.A., IMH-E® Endorsed", photo: photos.staff2 },
    ],
    faq: [
      { q: "Can I drop in to feed or visit?", a: "Yes. We have a quiet nursing chair and a refrigerator for stored milk. Parents drop in routinely — it doesn't disrupt the room." },
      { q: "Do you accept babies who aren't sleep-trained?", a: "Yes. We don't sleep-train at school. We follow whatever you do at home." },
      { q: "How do you handle illness?", a: "Strict 24-hour fever-free policy. Daily symptom check at drop-off. We'd rather send a child home than risk the room." },
    ],
  },
  {
    slug: "toddlers",
    age: "12 MO — 30 MO",
    ageBrief: "12 to 30 months",
    name: "Toddlers",
    shortName: "Toddlers",
    ratio: "6 : 1",
    groupSize: "Up to 12",
    hours: "7:00 a.m. – 5:30 p.m.",
    tuition: "$2,285 / month",
    intro: "Language explodes. So does autonomy. We give them work to do — pouring, sorting, cleaning up.",
    longIntro:
      "The toddler year is when children begin to do things on purpose. We meet that with real work — small pitchers of water, dustpans, child-sized brooms, glass bowls. The room respects their competence, and they rise to it.",
    photo: photos.toddlers,
    focus: [
      { n: "01", title: "Practical life", body: "Pouring, sweeping, washing, dressing. The Montessori tradition got this right: toddlers thrive when the world fits their hands." },
      { n: "02", title: "Language", body: "Picture books read three times a day. Vocabulary expanded through real objects, not flashcards." },
      { n: "03", title: "Big feelings", body: "We name emotions, hold the boundary, stay close. Tantrums are not problems to solve quickly." },
      { n: "04", title: "Outdoor every day", body: "Two outdoor blocks. Mud kitchen, water table, garden beds. Full rain gear in winter." },
    ],
    weekly: [
      { day: "Monday", morning: "Practical-life work cycle", afternoon: "Garden tending + free play" },
      { day: "Tuesday", morning: "Forest walk", afternoon: "Playdough + open shelves" },
      { day: "Wednesday", morning: "Music with Ms. Joelle", afternoon: "Group story + rest" },
      { day: "Thursday", morning: "Cooking project", afternoon: "Studio (clay, paint)" },
      { day: "Friday", morning: "Outdoor classroom — full morning", afternoon: "Slow afternoon, family-style snack" },
    ],
    staff: [
      { n: "01", name: "Tomás Reyes", role: "Lead Toddler Teacher", tenure: "7 years", cert: "ECE B.A., Spanish bilingual", photo: photos.staff3 },
      { n: "02", name: "Priya Shah", role: "Toddler Teacher", tenure: "4 years", cert: "ECE A.A., RIE-Trained", photo: photos.staff4 },
    ],
    faq: [
      { q: "Are children potty-trained here?", a: "We support potty-learning when your child shows readiness, with no pressure. We don't require it for any age." },
      { q: "Naps?", a: "One afternoon nap on cots, ~12:30 to 2:30. Children who don't sleep have a quiet book corner." },
      { q: "Screen time?", a: "None. Not as a policy statement — just because we don't need it." },
    ],
  },
  {
    slug: "preschool",
    age: "2.5 — 4 YR",
    ageBrief: "2.5 to 4 years",
    name: "Preschool",
    shortName: "Preschool",
    ratio: "10 : 1",
    groupSize: "Up to 20",
    hours: "7:00 a.m. – 5:30 p.m.",
    tuition: "$2,085 / month",
    intro: "Long projects, real materials, mixed-age learning. The day belongs to the children.",
    longIntro:
      "Our preschool room is Reggio-inspired in earnest, not as a marketing line. Children pursue interests across weeks: a single bird-feeder might become months of work. Mixed-age groups mean younger children apprentice with older peers, and older children consolidate by teaching.",
    photo: photos.preschool,
    focus: [
      { n: "01", title: "Project work", body: "Long, child-driven inquiries documented in a class journal. We don't pre-plan the year." },
      { n: "02", title: "Studio (atelier)", body: "Dedicated art studio with a part-time atelierista. Real paint, real clay, real tools." },
      { n: "03", title: "Early literacy", body: "Books, dictation, name-writing on demand. We do not push reading; we surround children with it." },
      { n: "04", title: "Community", body: "Daily morning meeting. Children take turns sharing, listening, problem-solving with the group." },
    ],
    weekly: [
      { day: "Monday", morning: "Project work cycle", afternoon: "Studio open" },
      { day: "Tuesday", morning: "Outdoor classroom (long block)", afternoon: "Library visit (alternating weeks)" },
      { day: "Wednesday", morning: "Cooking + math through baking", afternoon: "Yoga with Ms. Sarah" },
      { day: "Thursday", morning: "Documentation review (kids review their own work)", afternoon: "Free-choice studio" },
      { day: "Friday", morning: "Forest field trip (weekly)", afternoon: "Music + rest" },
    ],
    staff: [
      { n: "01", name: "Ada Okonkwo", role: "Lead Preschool Teacher", tenure: "9 years", cert: "ECE M.Ed., Reggio Study Abroad", photo: photos.staff5 },
      { n: "02", name: "Wren Eklund", role: "Preschool Teacher", tenure: "3 years", cert: "ECE B.A., Forest School Certified", photo: photos.staff6 },
      { n: "03", name: "Margot Kerr", role: "Atelierista (Studio)", tenure: "6 years", cert: "MFA, Visual Arts", photo: photos.staff2 },
    ],
    faq: [
      { q: "Do you teach reading?", a: "We do not run a reading program. Children who are interested are supported individually. Most leave us reading; some don't, and that's expected." },
      { q: "How structured is the day?", a: "Two long open work cycles, two outdoor blocks, one rest. Within those, children choose." },
      { q: "Field trips?", a: "Weekly forest walks. Monthly venture (library, farm, museum)." },
    ],
  },
  {
    slug: "pre-k",
    age: "4 — 5 YR",
    ageBrief: "4 to 5 years",
    name: "Pre-K",
    shortName: "Pre-K",
    ratio: "10 : 1",
    groupSize: "Up to 16",
    hours: "7:00 a.m. – 5:30 p.m.",
    tuition: "$2,085 / month",
    intro: "Kindergarten readiness without the worksheets. Literacy and numeracy through real work.",
    longIntro:
      "By Pre-K, children are ready for sustained work and a recognizable academic shape. We give them that — but through real materials and meaningful tasks, not worksheets. Children leave us prepared for any kindergarten, public or independent.",
    photo: photos.preK,
    focus: [
      { n: "01", title: "Emergent literacy", body: "Daily reading, journals, dictation. Most leave us reading. Those who don't, leave us loving books." },
      { n: "02", title: "Numeracy", body: "Concrete materials first: counting bears, base-ten blocks, real measuring in cooking." },
      { n: "03", title: "Self-direction", body: "Children plan their own work cycle each morning and reflect on it at the end." },
      { n: "04", title: "Kindergarten transition", body: "Every spring, we visit local kindergartens with the cohort and host a transition meeting with families." },
    ],
    weekly: [
      { day: "Monday", morning: "Morning meeting + plan-do-review", afternoon: "Studio" },
      { day: "Tuesday", morning: "Outdoor classroom + map-making", afternoon: "Library" },
      { day: "Wednesday", morning: "Cooking + measurement", afternoon: "Yoga" },
      { day: "Thursday", morning: "Project work", afternoon: "Read-aloud + journaling" },
      { day: "Friday", morning: "Forest field trip", afternoon: "Reflection circle" },
    ],
    staff: [
      { n: "01", name: "Hannah Liu", role: "Lead Pre-K Teacher", tenure: "10 years", cert: "ECE M.Ed., Public-school Cert.", photo: photos.staff4 },
      { n: "02", name: "Ben Carter", role: "Pre-K Teacher", tenure: "5 years", cert: "ECE B.A., SPED Endorsement", photo: photos.staff3 },
    ],
    faq: [
      { q: "Will my child be ready for kindergarten?", a: "Yes — and ready in ways tests don't measure. Kindergarten teachers in our area regularly send notes about our graduates." },
      { q: "Do you accept transfers in Pre-K?", a: "Sometimes. The classroom is small and tight; mid-year transfers are case-by-case." },
      { q: "Do you give homework?", a: "Never." },
    ],
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
