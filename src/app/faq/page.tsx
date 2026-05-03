import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel } from "@/components/ui";

export const metadata = { title: "FAQ" };

const categories = [
  {
    n: "01",
    name: "Enrollment",
    items: [
      { q: "Is there a waitlist?", a: "Usually, yes. We hold positions in 6-month bands. The honest answer: tour first, then we'll tell you what's actually available for your child's age and start window." },
      { q: "How does the application work?", a: "After your tour, you'll receive an application link. It's short. We respond within two business days with either an offer, a waitlist position, or — rarely — a decline. We tell you which and why." },
      { q: "Do you offer financial assistance?", a: "Yes. Roughly 12% of our families receive partial assistance funded by our annual scholarship drive. Application is on the contact form or in person." },
      { q: "What's the deposit?", a: "$500 at enrollment, refunded against your last month's tuition. No first-and-last." },
    ],
  },
  {
    n: "02",
    name: "Daily operations",
    items: [
      { q: "What are your hours?", a: "Doors open at 7:00 a.m., close at 5:30 p.m. Optional aftercare to 6:30 p.m. by arrangement at $25/hr." },
      { q: "Holidays and closures?", a: "Major federal holidays. Two days for staff development each year (announced in summer). One week of closure between Christmas and New Year." },
      { q: "What's the illness policy?", a: "24-hour fever-free. We're strict, on purpose. Daily symptom check at drop-off." },
      { q: "Do you provide meals?", a: "Yes. Breakfast (until 8:30), morning snack, lunch, and afternoon snack. Cooked on-site by our chef." },
      { q: "Diapers, wipes, sunscreen?", a: "All included. Don't bring your own — we standardize on a few brands to keep things simple." },
    ],
  },
  {
    n: "03",
    name: "Curriculum & approach",
    items: [
      { q: "Are you Montessori?", a: "No. We use some Montessori materials, but our pedagogical roots are in Reggio Emilia. The curriculum page is the long answer." },
      { q: "Do you teach reading?", a: "We don't run a reading program. Pre-K children who are ready receive individual support. Most leave us reading; some don't, and that's expected." },
      { q: "Screens?", a: "None during the day. Not as a marketing point — just because we don't need them." },
      { q: "Languages?", a: "English is the lead language. Several teachers speak Spanish; songs and books appear in multiple languages weekly." },
    ],
  },
  {
    n: "04",
    name: "Safety & accreditation",
    items: [
      { q: "Are you licensed?", a: "Yes — DEEC licensed for ages 6 weeks to 5 years. NAEYC-accredited since 2019. Quality Rated 5/5." },
      { q: "Are teachers background-checked?", a: "All staff complete state and federal background checks plus fingerprinting before start. Re-checks every two years." },
      { q: "Security?", a: "Doors are locked at 8:30 a.m. and unlocked at 4:30 p.m. Family-only pickup with photo ID until trust is established. Indoor cameras viewable by leadership only." },
      { q: "What about emergencies?", a: "Quarterly drills (fire, lockdown, severe weather). Detailed family communication plan included in your enrollment packet." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        num="08"
        eyebrow="FAQ"
        title={
          <>
            Questions, <em>answered.</em>
          </>
        }
        intro="The questions families ask most. Anything missing — ask on the tour or send us a note."
      />

      {/* Search-style hairline input (decorative) */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[900px] px-6 md:px-10 py-12">
          <label className="block">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
              Find a question
            </span>
            <input
              type="search"
              placeholder="Type a keyword — &lsquo;tuition&rsquo;, &lsquo;nap&rsquo;, &lsquo;ratio&rsquo;…"
              className="mt-3 w-full bg-transparent border-0 border-b border-[var(--color-border-light)] py-3 text-lg placeholder:text-ink-soft/60 focus:outline-none focus:border-persimmon transition-colors"
            />
          </label>
        </div>
      </section>

      {categories.map((cat) => (
        <section key={cat.n} className="bg-paper text-ink">
          <div className="mx-auto max-w-[900px] px-6 md:px-10 py-16 md:py-20">
            <SectionLabel num={cat.n}>{cat.name}</SectionLabel>
            <h2 className="sr-only">{cat.name}</h2>

            <div className="mt-10">
              {cat.items.map((qa) => (
                <details key={qa.q} className="group border-t border-[var(--color-border-light)] py-6">
                  <summary className="flex justify-between items-baseline gap-6 cursor-pointer list-none">
                    <span className="font-display text-2xl md:text-3xl leading-[1.2]">
                      {qa.q}
                    </span>
                    <span className="font-mono text-base text-persimmon group-open:hidden">+</span>
                    <span className="font-mono text-base text-persimmon hidden group-open:inline">−</span>
                  </summary>
                  <p className="text-ink-soft mt-4 text-base md:text-lg max-w-[60ch] leading-[1.6]">
                    {qa.a}
                  </p>
                </details>
              ))}
              <hr className="border-t border-[var(--color-border-light)]" />
            </div>
          </div>
        </section>
      ))}

      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.05]">
            Still have questions?
          </h2>
          <p className="text-bone-soft text-lg mt-6">Bring them on the tour. We&rsquo;ll answer all of them.</p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
