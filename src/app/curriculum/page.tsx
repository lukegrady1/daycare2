import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, FramedPhoto, Hairline } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata = { title: "Curriculum" };

const sections = [
  {
    n: "01",
    title: "Philosophy",
    body: [
      "We are Reggio-inspired — but the word has been stretched to mean nothing in the U.S., so it's worth saying what we mean by it. We mean that the child is competent, the environment is the third teacher, and learning is documented as it unfolds, not planned in advance.",
      "We are not Montessori. We use some Montessori materials in the toddler room because they are excellent. We are not a forest school, although our outdoor classroom rivals one. We are a small, deliberate program that takes children seriously.",
    ],
    quote: "We don't plan the year. We plan how to listen.",
  },
  {
    n: "02",
    title: "How children learn here",
    body: [
      "Children pursue questions for as long as the questions hold. A study of leaves becomes a study of decay becomes a study of the dirt itself. The teacher's job is to provide materials, language, and time — and to know when to step back.",
      "Direct instruction has its place, but it is not the default. The default is invitation: a tray of objects, a question, a piece of paper, a pause.",
    ],
    fig: { src: photos.studio, caption: "FIG. 03 — STUDIO TIME, AGE 4" },
  },
  {
    n: "03",
    title: "Daily rhythms",
    body: [
      "Children thrive in predictability. The order of the day is the same every day: arrival, work cycle, snack, outdoor, lunch, rest, work cycle, outdoor, departure. Within each block, the work itself is open.",
      "We don't run transitions on a clock. We run them on cues — songs, lights dimming, a specific bell. By week two, every child knows them.",
    ],
  },
  {
    n: "04",
    title: "Assessment & communication",
    body: [
      "We document what we see — in writing, in photos, in the children's own work. Twice a year, families receive a long-form narrative report on their child. Between, we send a weekly classroom journal entry and a daily note for infants and toddlers.",
      "We do not test children. Standardized assessments at this age measure compliance and test-taking, not learning.",
    ],
    quote: "Documentation is for the family, the child, and the teacher — in that order.",
  },
  {
    n: "05",
    title: "What “Reggio-inspired” means here, exactly",
    body: [
      "It means: long-form project work. A studio with a trained atelierista. The hundred languages of children — clay, paint, fabric, wire, words. Documentation panels in every classroom. Mixed-age groupings (in preschool and Pre-K). And a daily commitment to taking children's questions seriously.",
      "It does not mean: rigid adherence to one Italian school's practice from forty years ago. We borrow generously from research that has come since. We are a U.S. school that has learned from Reggio, not a Reggio school in the U.S.",
    ],
    fig: { src: photos.hands, caption: "FIG. 04 — A DOCUMENTATION PANEL" },
  },
];

export default function CurriculumPage() {
  return (
    <>
      <PageHero
        num="04"
        eyebrow="Our approach"
        title={
          <>
            What we <em>actually</em> mean when we say curriculum.
          </>
        }
        intro="The page that converts the educated, researching parent. If that's you: settle in. We've thought about every line."
      />

      {sections.map((s, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={s.n}
            className={
              dark
                ? "relative bg-forest text-bone grain overflow-hidden"
                : "bg-paper text-ink"
            }
          >
            <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <p className="font-mono text-sm uppercase tracking-[0.22em] text-persimmon">
                  {s.n}
                </p>
                <h2 className={`font-display text-4xl md:text-5xl mt-3 leading-[1.05] ${dark ? "text-bone" : ""}`}>
                  {s.title}
                </h2>
              </div>
              <div className="md:col-span-8 max-w-[62ch]">
                <div className="space-y-6 text-lg leading-[1.65]">
                  {s.body.map((p, j) => (
                    <p key={j} className={dark ? "text-bone-soft" : "text-ink-soft"}>
                      {p}
                    </p>
                  ))}
                </div>
                {s.quote && (
                  <blockquote
                    className={`mt-12 pl-6 border-l-2 border-persimmon font-display italic text-3xl md:text-4xl leading-[1.25] ${dark ? "text-bone" : "text-ink"}`}
                  >
                    &ldquo;{s.quote}&rdquo;
                  </blockquote>
                )}
                {s.fig && (
                  <figure className="mt-12">
                    <FramedPhoto src={s.fig.src} alt={s.fig.caption} ratio="3/4" />
                    <figcaption className={`font-mono text-[0.7rem] uppercase tracking-[0.22em] mt-4 ${dark ? "text-persimmon" : "text-persimmon"}`}>
                      {s.fig.caption}
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
            <Hairline light={dark} />
          </section>
        );
      })}

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            See it <em>in practice.</em>
          </h2>
          <p className="text-ink-soft text-lg mt-6">A tour is the only honest way to evaluate a curriculum.</p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
