import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, FramedPhoto, Hairline } from "@/components/ui";
import { programs } from "@/lib/programs";
import Link from "next/link";

export const metadata = { title: "Programs" };

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        num="02"
        eyebrow="Programs"
        title={
          <>
            Four programs. <em>One</em> philosophy.
          </>
        }
        intro="The room changes with the age. The values don't: small ratios, real materials, unhurried days, and teachers who stay."
      />

      {/* Detailed program rows */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
          <ul className="flex flex-col">
            {programs.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/programs/${p.slug}`}
                  className="group grid md:grid-cols-12 gap-10 md:gap-14 items-center py-14 md:py-20 border-t border-[var(--color-border-light)]"
                  style={i === programs.length - 1 ? { borderBottom: "1px solid var(--color-border-light)" } : undefined}
                >
                  <div className="md:col-span-5">
                    <FramedPhoto src={p.photo} alt={`${p.name} classroom`} ratio="4/5" />
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                      {p.age}
                    </p>
                    <h2 className="font-display text-5xl md:text-6xl leading-[1.05] mt-4 underline-draw inline-block">
                      {p.name}.
                    </h2>
                    <p className="text-ink-soft text-lg md:text-xl mt-6 max-w-[55ch] leading-[1.6]">
                      {p.longIntro}
                    </p>
                    <dl className="grid grid-cols-3 gap-6 mt-10 max-w-[36rem]">
                      {[
                        { k: "Ratio", v: p.ratio },
                        { k: "Group", v: p.groupSize },
                        { k: "Tuition", v: p.tuition },
                      ].map(({ k, v }) => (
                        <div key={k}>
                          <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ink-soft">
                            {k}
                          </dt>
                          <dd className="font-display text-xl md:text-2xl mt-1">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon mt-10">
                      Read more →
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison table */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="03">At a glance</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
            Side by side.
          </h2>

          <div className="mt-14 overflow-x-auto">
            <table className="w-full border-collapse min-w-[640px]">
              <thead>
                <tr className="text-left">
                  <th className="font-mono text-xs uppercase tracking-[0.2em] text-bone-soft pb-4 pr-6 align-bottom">
                    Program
                  </th>
                  {programs.map((p) => (
                    <th key={p.slug} className="pb-4 pr-6 align-bottom">
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-persimmon">
                        {p.age}
                      </p>
                      <p className="font-display text-2xl md:text-3xl mt-1 leading-tight">
                        {p.shortName}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { k: "Ratio", get: (p: typeof programs[number]) => p.ratio },
                  { k: "Group size", get: (p: typeof programs[number]) => p.groupSize },
                  { k: "Hours", get: (p: typeof programs[number]) => p.hours },
                  { k: "Tuition", get: (p: typeof programs[number]) => p.tuition },
                ].map((row) => (
                  <tr key={row.k} className="border-t border-bone/12">
                    <td className="font-mono text-xs uppercase tracking-[0.2em] text-bone-soft py-5 pr-6 align-top">
                      {row.k}
                    </td>
                    {programs.map((p) => (
                      <td key={p.slug} className="py-5 pr-6 align-top text-bone">
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Hairline light className="mt-16" />
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            See the room <em>that fits.</em>
          </h2>
          <p className="text-ink-soft mt-6 text-lg">Tours include a visit to the classroom your child would join.</p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
