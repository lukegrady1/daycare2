import { PrimaryCTA, GhostCTA, SectionLabel, FramedPhoto, BigNum } from "@/components/ui";
import { photos, photoCaptions } from "@/lib/photos";
import Link from "next/link";

const heroWords = ["A", "quieter", "kind", "of", "preschool."];

const promises = [
  {
    n: "01",
    title: "Small ratios, deliberately.",
    body: "4:1 in infants. 6:1 in toddlers. 10:1 in preschool. We don't stretch the limits — we stay well below them.",
  },
  {
    n: "02",
    title: "A real outdoor classroom.",
    body: "A 1/3-acre nature playscape with a mud kitchen, garden beds, and a chicken coop the kids tend.",
  },
  {
    n: "03",
    title: "Teachers who actually stay.",
    body: "Average tenure on our team is 6.4 years. Your child won't get a new teacher every quarter.",
  },
];

const dayMoments = [
  { time: "07:30", label: "Arrival", src: photos.arrival },
  { time: "09:00", label: "Circle", src: photos.circle },
  { time: "11:30", label: "Outdoor", src: photos.outdoor },
  { time: "13:00", label: "Rest", src: photos.rest },
  { time: "15:30", label: "Project", src: photos.project },
];

const programs = [
  {
    age: "06 WK — 12 MO",
    name: "Infants",
    body: "Slow days. One primary caregiver. Sleep, feeding, and connection on your child's schedule.",
    href: "/programs/infants",
    photo: photos.infants,
  },
  {
    age: "12 MO — 30 MO",
    name: "Toddlers",
    body: "Language explodes. So does autonomy. We give them work to do — pouring, sorting, cleaning up.",
    href: "/programs/toddlers",
    photo: photos.toddlers,
  },
  {
    age: "2.5 — 4 YR",
    name: "Preschool",
    body: "Long projects, real materials, mixed-age learning. The day belongs to the children.",
    href: "/programs/preschool",
    photo: photos.preschool,
  },
  {
    age: "4 — 5 YR",
    name: "Pre-K",
    body: "Kindergarten readiness without the worksheets. Literacy and numeracy through real work.",
    href: "/programs/pre-k",
    photo: photos.preK,
  },
];

export default function Home() {
  return (
    <>
      {/* ─── HERO ───────────────────────────────────────────── */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pt-16 md:pt-24 pb-24 md:pb-32">
          <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
            {/* Type column */}
            <div className="md:col-span-7 order-2 md:order-1">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                01 — Now Enrolling · Fall 2026
              </p>
              <hr className="hairline mt-12 mb-10 text-bone w-20" />

              <h1 className="font-display leading-[0.95] tracking-[-0.02em] text-bone text-[3.25rem] sm:text-[4.5rem] md:text-[5.75rem] lg:text-[6.5rem]">
                {heroWords.map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                    <span
                      className="word-rise"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      {w === "quieter" ? <em className="italic">quieter</em> : w}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="text-bone-soft mt-10 max-w-[36ch] text-lg md:text-xl leading-[1.55]">
                A small, licensed early learning center in Portland for ages 6
                weeks through 5 years. Reggio-inspired, evidence-based, and
                genuinely calm — which turns out to be what kids and parents
                both need.
              </p>

              <div className="mt-12 flex flex-col sm:flex-row gap-5 sm:items-center">
                <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
                <GhostCTA href="/curriculum" light>
                  Read our approach
                </GhostCTA>
              </div>

              {/* Trust strip */}
              <div className="mt-14 hidden md:flex flex-wrap items-center text-bone-soft font-mono text-[0.7rem] uppercase tracking-[0.2em]">
                {[
                  "Licensed · DEEC",
                  "NAEYC Accredited",
                  "4.9 ★ Google (147)",
                  "Est. 2014",
                ].map((t, i) => (
                  <span
                    key={t}
                    className={`px-5 ${i === 0 ? "pl-0" : ""} ${i < 3 ? "border-r border-bone/15" : ""}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Photo column */}
            <div className="md:col-span-5 order-1 md:order-2 relative">
              <div className="relative inline-block">
                <FramedPhoto
                  src={photos.heroChildAtTable}
                  alt="A child working with materials at a low table by a window."
                  ratio="4/5"
                  priority
                />
                {/* Vertical persimmon anchor */}
                <span
                  aria-hidden
                  className="hidden md:block absolute right-[-30px] top-8 w-[2px] h-[120px] bg-persimmon"
                />
              </div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-persimmon mt-5">
                {photoCaptions.hero}
              </p>
            </div>
          </div>

          {/* Scroll affordance */}
          <div className="hidden md:flex items-center gap-3 mt-20 text-bone-soft">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] vertical-rl">
              Scroll
            </span>
            <span className="scroll-line" />
          </div>
        </div>
      </section>

      {/* ─── 02 · THREE PROMISES (light) ─────────────────────── */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-36">
          <SectionLabel num="02">Why families choose us</SectionLabel>

          <ol className="mt-16 md:mt-20">
            {promises.map((p, i) => (
              <li
                key={p.n}
                className="grid grid-cols-[auto_1fr] md:grid-cols-[8rem_1fr] gap-6 md:gap-12 items-baseline py-10 md:py-14 border-t border-[var(--color-border-light)]"
                style={i === promises.length - 1 ? { borderBottom: "1px solid var(--color-border-light)" } : undefined}
              >
                <BigNum>{p.n}</BigNum>
                <div className="max-w-[58ch]">
                  <h2 className="font-display text-3xl md:text-[2.5rem] leading-[1.1] tracking-[-0.02em]">
                    {p.title}
                  </h2>
                  <p className="text-ink-soft mt-4 text-lg leading-[1.6]">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── 03 · DAY IN THE LIFE (dark) ─────────────────────── */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-32">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <div>
              <SectionLabel num="03">A day here</SectionLabel>
              <h2 className="font-display text-bone text-5xl md:text-6xl mt-5 leading-[1.05]">
                <em>7:00</em> to <em>5:30.</em>
              </h2>
            </div>
            <p className="text-bone-soft max-w-[40ch]">
              Long stretches of unhurried work. Two outdoor blocks. Real food at the table together.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-12">
            {dayMoments.map((m) => (
              <div key={m.time}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-persimmon">
                  {m.time}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-bone-soft mt-1">
                  {m.label}
                </p>
                <div className="mt-5">
                  <FramedPhoto src={m.src} alt={`${m.label} — a moment from the day.`} ratio="3/4" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <GhostCTA href="/a-day" light>See a full day</GhostCTA>
          </div>
        </div>
      </section>

      {/* ─── 04 · PROGRAMS (light) ───────────────────────────── */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-36">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <SectionLabel num="04">Programs</SectionLabel>
              <h2 className="font-display text-5xl md:text-6xl mt-5 leading-[1.05]">
                <em>Four</em> programs. <em>One</em> philosophy.
              </h2>
            </div>
            <GhostCTA href="/programs">All programs</GhostCTA>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border-light)] border border-[var(--color-border-light)]">
            {programs.map((p) => (
              <li key={p.name} className="bg-paper hover:bg-bone-soft/30 transition-colors">
                <Link href={p.href} className="block p-7 md:p-8 h-full">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft">
                    {p.age}
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl mt-4 leading-[1.05]">
                    {p.name}
                  </h3>
                  <p className="text-ink-soft mt-4 text-[0.95rem] leading-[1.55]">
                    {p.body}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon mt-6">
                    Read more →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── 05 · TESTIMONIAL (forest-deep) ──────────────────── */}
      <section className="relative bg-forest-deep text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[900px] px-6 md:px-10 py-32 md:py-44 text-center">
          <p className="font-display italic text-bone text-3xl md:text-[2.5rem] leading-[1.35] max-w-[28ch] mx-auto">
            They knew our son&rsquo;s name on day two. By week two, they knew which sock he prefers on which foot. That&rsquo;s the level of attention that surprised us.
          </p>
          <hr className="hairline text-bone mt-14 mx-auto w-32" />
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-bone-soft mt-6">
            — Parent of Theo, 3 · with us since 2023
          </p>
        </div>
      </section>

      {/* ─── 06 · FINAL CTA (light) ──────────────────────────── */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-32 md:py-44 text-center">
          <SectionLabel num="06">Next step</SectionLabel>
          <h2 className="font-display text-5xl md:text-7xl mt-6 leading-[1.05]">
            Come <em>visit</em> us.
          </h2>
          <p className="text-ink-soft mt-6 text-lg max-w-[48ch] mx-auto">
            Tours run Tuesdays and Thursdays at 10 a.m. Forty-five minutes. Bring your hardest questions.
          </p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
