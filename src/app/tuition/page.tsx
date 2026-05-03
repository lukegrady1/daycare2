import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, Hairline } from "@/components/ui";
import { programs } from "@/lib/programs";

export const metadata = { title: "Tuition" };

const included = [
  "All meals + snacks (cooked on-site)",
  "Diapers, wipes, sunscreen",
  "Studio supplies + classroom materials",
  "Outdoor gear loans (rain suits, boots)",
  "Field trips + transportation",
  "Twice-yearly narrative reports",
];

const notIncluded = [
  "$150 application fee (one-time)",
  "$500 deposit at enrollment (refunded against last month)",
  "Optional aftercare past 5:30 p.m. — $25/hr, by arrangement",
];

export default function TuitionPage() {
  return (
    <>
      <PageHero
        num="06"
        eyebrow="Tuition"
        title={
          <>
            Tuition, <em>plainly stated.</em>
          </>
        }
        intro="No “contact us for pricing.” No surprise fees. The number you see is the number you pay."
      />

      {/* Pricing table */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="02">Monthly tuition</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
            By age group.
          </h2>

          <ul className="mt-14">
            {programs.map((p) => (
              <li
                key={p.slug}
                className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-baseline py-7 md:py-8 border-t border-[var(--color-border-light)]"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                    {p.age}
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl mt-2 leading-[1.05]">
                    {p.shortName}
                  </h3>
                </div>
                <div className="md:col-span-6 text-ink-soft text-base md:text-lg leading-[1.55]">
                  {p.intro}
                </div>
                <div className="md:col-span-3 text-right md:text-right">
                  <p className="font-display text-3xl md:text-4xl leading-none">
                    {p.tuition.split(" ")[0]}
                  </p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ink-soft mt-2">
                    per month · all-inclusive
                  </p>
                </div>
              </li>
            ))}
            <li className="border-b border-[var(--color-border-light)]" />
          </ul>
        </div>
      </section>

      {/* What's included / not */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <SectionLabel num="03">Included</SectionLabel>
            <h3 className="font-display text-bone text-4xl md:text-5xl mt-4 leading-[1.05]">
              No add-ons.
            </h3>
            <ul className="mt-8 space-y-4 text-bone-soft text-base">
              {included.map((i) => (
                <li key={i} className="flex gap-4 border-t border-bone/12 pt-4">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                    ✓
                  </span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel num="04">Other costs</SectionLabel>
            <h3 className="font-display text-bone text-4xl md:text-5xl mt-4 leading-[1.05]">
              The full picture.
            </h3>
            <ul className="mt-8 space-y-4 text-bone-soft text-base">
              {notIncluded.map((i) => (
                <li key={i} className="flex gap-4 border-t border-bone/12 pt-4">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-bone-soft">
                    ·
                  </span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Discounts + assistance */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <div>
            <SectionLabel num="05">Sibling discount</SectionLabel>
            <h3 className="font-display text-4xl md:text-5xl mt-4 leading-[1.05]">
              Second child, 10%.
            </h3>
            <p className="text-ink-soft text-lg mt-6 leading-[1.6] max-w-[44ch]">
              Families with two enrolled children receive 10% off the lower-tuition program. We don&rsquo;t prorate further than that.
            </p>
          </div>
          <div>
            <SectionLabel num="06">Financial assistance</SectionLabel>
            <h3 className="font-display text-4xl md:text-5xl mt-4 leading-[1.05]">
              Yes, we have it.
            </h3>
            <p className="text-ink-soft text-lg mt-6 leading-[1.6] max-w-[44ch]">
              Roughly 12% of our families receive partial tuition assistance funded by our annual scholarship drive. The application is short and reviewed twice a year. Ask on your tour or in the contact form.
            </p>
          </div>
        </div>
      </section>

      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.05]">
            Questions on cost?
          </h2>
          <p className="text-bone-soft text-lg mt-6">Bring them on the tour. Or email us — we answer within a day.</p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
          <Hairline light className="mt-16" />
        </div>
      </section>
    </>
  );
}
