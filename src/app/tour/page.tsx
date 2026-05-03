import { SectionLabel, FramedPhoto } from "@/components/ui";
import { photos } from "@/lib/photos";
import { TourForm } from "@/components/TourForm";

export const metadata = { title: "Schedule a Tour" };

export default function TourPage() {
  return (
    <>
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-28 pb-12 md:pb-16">
          <SectionLabel num="07">Schedule a Tour</SectionLabel>
          <h1 className="font-display text-bone mt-6 leading-[0.98] tracking-[-0.02em] text-[3rem] sm:text-[4rem] md:text-[5.5rem] max-w-[18ch]">
            Come <em>see</em> for yourself.
          </h1>
          <p className="text-bone-soft mt-8 text-lg md:text-xl max-w-[58ch] leading-[1.55]">
            Tours are 45 minutes, Tuesdays and Thursdays at 10 a.m. or 10:45 a.m. Maren or one of our lead teachers will walk you through each room, answer every question, and send you home with no pressure.
          </p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pb-24 md:pb-32 grid md:grid-cols-12 gap-10 md:gap-14">
          <div className="md:col-span-7">
            <div className="bg-paper text-ink p-8 md:p-12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
              <TourForm />
            </div>
          </div>

          <aside className="md:col-span-5">
            <FramedPhoto src={photos.studio} alt="The studio in afternoon light." ratio="4/5" />
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-persimmon mt-5">
              FIG. 05 — THE STUDIO, 14:30
            </p>

            <div className="mt-12">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-bone-soft">
                What to expect
              </p>
              <ul className="mt-6 space-y-4 text-bone">
                {[
                  "A 45-minute walk-through of every room your child might join.",
                  "A frank conversation about ratios, tuition, and the waitlist.",
                  "Time with the lead teacher in the relevant classroom.",
                  "A page of notes you can take home.",
                  "Zero pressure to enroll. Most families take a week to decide.",
                ].map((t) => (
                  <li key={t} className="flex gap-4 border-t border-bone/12 pt-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                      ·
                    </span>
                    <span className="text-base">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 border-t border-bone/12 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-bone-soft">
                Already know your time?
              </p>
              <a
                href="tel:+15555550101"
                className="font-display text-3xl underline-draw inline-block mt-2"
              >
                Call (555) 555-0101
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
