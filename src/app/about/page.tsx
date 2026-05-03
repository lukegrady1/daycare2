import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, FramedPhoto, Hairline, BigNum } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata = { title: "About" };

const milestones = [
  { year: "2014", event: "Little Compass opens with one classroom and seven children." },
  { year: "2017", event: "Outdoor classroom and garden completed." },
  { year: "2019", event: "NAEYC accreditation achieved." },
  { year: "2022", event: "Second building added — infants and pre-K rooms." },
  { year: "2026", event: "84 children enrolled. 14 teachers. Same waitlist policy as day one." },
];

const values = [
  {
    n: "01",
    title: "Calm is a curriculum.",
    body: "We design every room, schedule, and transition to lower the temperature. Children who aren't fighting their environment have more attention left for the work.",
  },
  {
    n: "02",
    title: "Real materials, real work.",
    body: "Glass cups. Sharp pencils. A working oven. Trust looks like trust. Children rise to it.",
  },
  {
    n: "03",
    title: "Small numbers, on purpose.",
    body: "We could enroll more. We don't. Ratios determine relationships, and relationships determine everything else.",
  },
  {
    n: "04",
    title: "Tell the truth, even when it's harder.",
    body: "About tuition. About waitlists. About the mistakes we made last year and what we changed.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        num="01"
        eyebrow="About"
        title={
          <>
            We started Little Compass because we couldn&rsquo;t <em>find</em> it ourselves.
          </>
        }
      />

      {/* Founder story */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <FramedPhoto
              src={photos.founder}
              alt="Maren Holt, founder, in the studio."
              ratio="3/4"
            />
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft mt-5">
              FIG. 02 — Maren, in the studio
            </p>
          </div>

          <div className="md:col-span-7 max-w-[62ch]">
            <SectionLabel num="02">A note from the founder</SectionLabel>
            <div className="mt-8 space-y-6 text-lg leading-[1.65]">
              <p>
                When my daughter was eight months old, I visited eleven daycares in three weeks. They fell into two camps: cheerful and chaotic, or cheerful and corporate. Either way the children seemed to be performing for the adults — and the adults seemed tired.
              </p>
              <p>
                I had spent twelve years in classrooms before that. I knew what calm looked like in a room of three-year-olds. I knew the difference between a teacher who&rsquo;d been somewhere for six months and a teacher who&rsquo;d been somewhere for six years. I went home, made a list of what I wanted, and discovered I was going to have to build it.
              </p>
              <blockquote className="border-l-2 border-persimmon pl-6 my-8 font-display italic text-2xl md:text-3xl leading-[1.3]">
                &ldquo;Calm is a curriculum. The day, the room, the rhythm — they&rsquo;re all teaching, before anyone says a word.&rdquo;
              </blockquote>
              <p>
                Twelve years later, Little Compass is what I would have wanted that morning. We&rsquo;re a small program by design. Our teachers have been with us for an average of 6.4 years. The children are unhurried, and the adults are not exhausted. That&rsquo;s the whole pitch.
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                — Maren Holt, Founder &amp; Director
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="03">Twelve years, briefly</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
            A timeline.
          </h2>

          <ul className="mt-16">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="grid grid-cols-[5rem_1fr] md:grid-cols-[10rem_1fr] gap-6 md:gap-12 items-baseline py-8 md:py-10 border-t border-bone/12"
                style={i === milestones.length - 1 ? { borderBottom: "1px solid rgba(239,233,221,0.12)" } : undefined}
              >
                <p className="font-mono text-sm uppercase tracking-[0.22em] text-persimmon">{m.year}</p>
                <p className="font-display text-2xl md:text-3xl leading-[1.2] text-bone">{m.event}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="04">What we believe</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
            Four things, plainly.
          </h2>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-16 mt-16">
            {values.map((v) => (
              <div key={v.n}>
                <BigNum>{v.n}</BigNum>
                <h3 className="font-display text-3xl md:text-4xl mt-4 leading-[1.1]">
                  {v.title}
                </h3>
                <p className="text-ink-soft text-lg mt-4 leading-[1.6] max-w-[50ch]">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-20 md:py-24">
          <SectionLabel num="05">Accreditations</SectionLabel>
          <Hairline light className="mt-10" />
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-px bg-bone/10 mt-px">
            {["DEEC Licensed", "NAEYC Accredited", "Quality Rated 5/5", "ACA Day-Camp Cert."].map(
              (a) => (
                <li
                  key={a}
                  className="bg-forest aspect-[3/2] flex items-center justify-center font-mono text-xs md:text-sm uppercase tracking-[0.22em] text-bone-soft text-center px-4"
                >
                  {a}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            See it for <em>yourself.</em>
          </h2>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
