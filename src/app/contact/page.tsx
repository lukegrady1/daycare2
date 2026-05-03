import { PageHero } from "@/components/PageHero";
import { SectionLabel, PrimaryCTA, FramedPhoto } from "@/components/ui";
import { photos } from "@/lib/photos";
import Link from "next/link";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        num="10"
        eyebrow="Contact"
        title={<>Find <em>us.</em></>}
        intro="The fastest way to reach us is the tour booking page. For everything else — questions, financial assistance, partnerships — write below."
      />

      {/* Contact info + map */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5 space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                Address
              </p>
              <p className="font-display text-2xl md:text-3xl mt-2 leading-[1.2]">
                412 Birch Lane
                <br />
                Portland, OR 97214
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                Phone
              </p>
              <a
                href="tel:+15555550101"
                className="font-display text-2xl md:text-3xl mt-2 leading-[1.2] block underline-draw"
              >
                (555) 555-0101
              </a>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                Email
              </p>
              <a
                href="mailto:hello@littlecompass.example"
                className="font-display text-2xl md:text-3xl mt-2 leading-[1.2] block underline-draw"
              >
                hello@littlecompass.example
              </a>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
                Hours
              </p>
              <p className="text-lg mt-2 leading-[1.6] text-ink-soft">
                Monday – Friday · 7:00 a.m. – 5:30 p.m.
                <br />
                Tours · Tuesdays &amp; Thursdays · 10:00 a.m.
              </p>
            </div>

            <div className="bg-bone-soft/30 p-6 border-l-2 border-persimmon">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
                For tours
              </p>
              <p className="mt-2 text-base">
                Please use the booking page — it goes straight to our calendar.
              </p>
              <Link
                href="/tour"
                className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon underline-draw inline-block mt-4"
              >
                Schedule a tour →
              </Link>
            </div>
          </div>

          <div className="md:col-span-7">
            <FramedPhoto
              src={photos.exterior}
              alt="Little Compass — exterior on a fall morning."
              ratio="4/5"
            />
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-persimmon mt-5">
              FIG. 06 — 412 BIRCH LANE
            </p>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 pb-12">
          <div className="aspect-[16/7] w-full overflow-hidden border border-[var(--color-border-light)]">
            <iframe
              title="Little Compass on the map"
              loading="lazy"
              className="w-full h-full"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.660,45.510,-122.640,45.530&layer=mapnik"
              style={{ filter: "saturate(0.6) contrast(1.05) sepia(0.05)" }}
            />
          </div>
        </div>
      </section>

      {/* General contact form */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[900px] px-6 md:px-10 py-24 md:py-32">
          <SectionLabel num="02">A note</SectionLabel>
          <h2 className="font-display text-bone text-5xl md:text-6xl mt-6 leading-[1.05]">
            Send us a message.
          </h2>

          <form className="mt-14 grid md:grid-cols-2 gap-x-8 gap-y-7">
            <DarkField label="Name">
              <input className={darkInput} placeholder="Your name" autoComplete="name" />
            </DarkField>
            <DarkField label="Email">
              <input className={darkInput} type="email" placeholder="you@email.com" autoComplete="email" />
            </DarkField>
            <DarkField label="Topic" full>
              <select className={darkInput}>
                <option>Tuition or enrollment question</option>
                <option>Financial assistance</option>
                <option>Partnership or media</option>
                <option>Something else</option>
              </select>
            </DarkField>
            <DarkField label="Message" full>
              <textarea rows={5} className={`${darkInput} resize-none`} placeholder="Write as much or as little as you'd like." />
            </DarkField>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-persimmon text-forest px-7 py-3.5 text-base font-medium hover:bg-persimmon-deep transition-colors"
              >
                Send →
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-20 md:py-28 text-center">
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">
            Or come <em>in person.</em>
          </h2>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}

const darkInput =
  "w-full bg-transparent border-0 border-b border-bone/25 py-2.5 text-base text-bone placeholder:text-bone-soft/60 focus:outline-none focus:border-persimmon transition-colors";

function DarkField({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-bone-soft block mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}
