import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, FramedPhoto, Hairline } from "@/components/ui";
import { programs, getProgram } from "@/lib/programs";
import { photos } from "@/lib/photos";
import Link from "next/link";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProgram(slug);
  if (!p) return {};
  return { title: p.name };
}

const dayMoments = [
  { time: "07:30", label: "Arrival", src: photos.arrival },
  { time: "09:00", label: "Circle", src: photos.circle },
  { time: "11:30", label: "Outdoor", src: photos.outdoor },
  { time: "13:00", label: "Rest", src: photos.rest },
  { time: "15:30", label: "Project", src: photos.project },
];

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  return (
    <>
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-24 pb-20 md:pb-24 grid md:grid-cols-12 gap-10 md:gap-14 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
              {program.age}
            </p>
            <h1 className="font-display text-bone mt-6 leading-[0.98] tracking-[-0.02em] text-[3rem] sm:text-[4rem] md:text-[5.5rem]">
              {program.name}. <em>{program.ageBrief}.</em>
            </h1>
            <p className="text-bone-soft mt-8 text-lg md:text-xl max-w-[55ch] leading-[1.55]">
              {program.longIntro}
            </p>
            <dl className="grid grid-cols-3 gap-6 mt-12 max-w-[40rem]">
              {[
                { k: "Ratio", v: program.ratio },
                { k: "Group size", v: program.groupSize },
                { k: "Tuition", v: program.tuition },
              ].map(({ k, v }) => (
                <div key={k}>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-bone-soft">
                    {k}
                  </dt>
                  <dd className="font-display text-2xl md:text-3xl mt-1 text-bone">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:col-span-5">
            <FramedPhoto src={program.photo} alt={`${program.name} classroom`} ratio="4/5" priority />
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-persimmon mt-5">
              FIG. 01 — {program.name.toUpperCase()} ROOM
            </p>
          </div>
        </div>
      </section>

      {/* A day */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="02">A day for our {program.shortName.toLowerCase()}</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl mt-6 leading-[1.05]">
            7:00 to 5:30, in moments.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-12 mt-14">
            {dayMoments.map((m) => (
              <div key={m.time}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-persimmon">
                  {m.time}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft mt-1">
                  {m.label}
                </p>
                <div className="mt-5">
                  <FramedPhoto src={m.src} alt={m.label} ratio="3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of focus */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="03">Areas of focus</SectionLabel>
          <h2 className="font-display text-bone text-5xl md:text-6xl mt-6 leading-[1.05]">
            Four areas, integrated.
          </h2>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-14 mt-16">
            {program.focus.map((f) => (
              <div key={f.n}>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                  {f.n}
                </p>
                <h3 className="font-display text-3xl md:text-4xl mt-3 leading-[1.1]">
                  {f.title}
                </h3>
                <p className="text-bone-soft text-base md:text-lg mt-4 leading-[1.6] max-w-[48ch]">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly rhythm */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="04">Weekly rhythm</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl mt-6 leading-[1.05]">
            A sample week.
          </h2>

          <div className="mt-14 overflow-x-auto">
            <table className="w-full border-collapse min-w-[640px]">
              <thead>
                <tr className="text-left">
                  <th className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft pb-4 pr-6 align-bottom">
                    Day
                  </th>
                  <th className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft pb-4 pr-6 align-bottom">
                    Morning
                  </th>
                  <th className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft pb-4 align-bottom">
                    Afternoon
                  </th>
                </tr>
              </thead>
              <tbody className="text-base">
                {program.weekly.map((w) => (
                  <tr key={w.day} className="border-t border-[var(--color-border-light)]">
                    <td className="font-display text-xl md:text-2xl py-5 pr-6 align-top">
                      {w.day}
                    </td>
                    <td className="text-ink-soft py-5 pr-6 align-top">{w.morning}</td>
                    <td className="text-ink-soft py-5 align-top">{w.afternoon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="05">Your child&rsquo;s teachers</SectionLabel>
          <h2 className="font-display text-bone text-5xl md:text-6xl mt-6 leading-[1.05]">
            People who stay.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 mt-16">
            {program.staff.map((s) => (
              <article key={s.name}>
                <FramedPhoto src={s.photo} alt={s.name} ratio="4/5" />
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-persimmon mt-5">
                  {s.tenure} on team
                </p>
                <h3 className="font-display text-3xl mt-2 leading-[1.1]">{s.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-bone-soft mt-2">
                  {s.role}
                </p>
                <p className="text-bone-soft text-sm mt-4">{s.cert}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <SectionLabel num="06">Tuition</SectionLabel>
            <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
              Plainly stated.
            </h2>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
              {program.shortName}
            </p>
            <p className="font-display text-5xl md:text-6xl mt-2 leading-none">
              {program.tuition}
            </p>
            <ul className="mt-8 space-y-3 text-base text-ink-soft">
              <li className="flex justify-between border-t border-[var(--color-border-light)] pt-3">
                <span>Hours</span>
                <span>{program.hours}</span>
              </li>
              <li className="flex justify-between border-t border-[var(--color-border-light)] pt-3">
                <span>Ratio</span>
                <span>{program.ratio}</span>
              </li>
              <li className="flex justify-between border-t border-[var(--color-border-light)] pt-3">
                <span>Group size</span>
                <span>{program.groupSize}</span>
              </li>
              <li className="flex justify-between border-y border-[var(--color-border-light)] py-3">
                <span>Includes</span>
                <span className="text-right max-w-[20rem]">All meals + snacks · diapers · supplies</span>
              </li>
            </ul>
            <Link href="/tuition" className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon mt-8 inline-block underline-draw">
              See full tuition page →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[900px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="07">Common questions</SectionLabel>
          <h2 className="font-display text-bone text-5xl md:text-6xl mt-6 leading-[1.05]">
            Asked of the {program.shortName.toLowerCase()} room.
          </h2>

          <div className="mt-14">
            {program.faq.map((qa) => (
              <details key={qa.q} className="group border-t border-bone/12 py-6">
                <summary className="flex justify-between items-baseline gap-6 cursor-pointer list-none">
                  <span className="font-display text-2xl md:text-3xl leading-[1.2]">
                    {qa.q}
                  </span>
                  <span className="font-mono text-base text-persimmon group-open:hidden">+</span>
                  <span className="font-mono text-base text-persimmon hidden group-open:inline">−</span>
                </summary>
                <p className="text-bone-soft mt-4 text-base md:text-lg max-w-[60ch] leading-[1.6]">
                  {qa.a}
                </p>
              </details>
            ))}
            <hr className="border-t border-bone/12" />
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            Visit the {program.shortName.toLowerCase()} <em>room.</em>
          </h2>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
