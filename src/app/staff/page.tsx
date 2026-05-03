import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, SectionLabel, FramedPhoto, Hairline } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata = { title: "The Team" };

const team = {
  Leadership: [
    { name: "Maren Holt", role: "Founder & Director", tenure: "12 years", certs: "M.Ed., DEEC Director Cert.", quote: "I take the schedule seriously because the children take it seriously.", photo: photos.founder },
  ],
  Infants: [
    { name: "Joelle Park", role: "Lead Infant Teacher", tenure: "8 years", certs: "ECE B.A., CPR/First Aid", quote: "Slow rooms grow careful children.", photo: photos.staff1 },
    { name: "Naomi Wells", role: "Infant Teacher", tenure: "5 years", certs: "ECE A.A., IMH-E® Endorsed", quote: "Babies tell us when they're ready. We listen.", photo: photos.staff2 },
  ],
  Toddlers: [
    { name: "Tomás Reyes", role: "Lead Toddler Teacher", tenure: "7 years", certs: "ECE B.A., Spanish bilingual", quote: "I keep my voice down so the children can keep theirs steady.", photo: photos.staff3 },
    { name: "Priya Shah", role: "Toddler Teacher", tenure: "4 years", certs: "ECE A.A., RIE-Trained", quote: "The job is mostly noticing.", photo: photos.staff4 },
  ],
  Preschool: [
    { name: "Ada Okonkwo", role: "Lead Preschool Teacher", tenure: "9 years", certs: "ECE M.Ed., Reggio study", quote: "I haven't planned a year in advance in nine years. The children plan it.", photo: photos.staff5 },
    { name: "Wren Eklund", role: "Preschool Teacher", tenure: "3 years", certs: "ECE B.A., Forest School", quote: "Outside is the best classroom. I keep saying it because it's true.", photo: photos.staff6 },
    { name: "Margot Kerr", role: "Atelierista (Studio)", tenure: "6 years", certs: "MFA, Visual Arts", quote: "Real materials. Always.", photo: photos.staff2 },
  ],
  "Pre-K": [
    { name: "Hannah Liu", role: "Lead Pre-K Teacher", tenure: "10 years", certs: "ECE M.Ed., Public Cert.", quote: "By Pre-K, I'm a little less in the way. Which is the goal.", photo: photos.staff4 },
    { name: "Ben Carter", role: "Pre-K Teacher", tenure: "5 years", certs: "ECE B.A., SPED Endorsed", quote: "Reading happens when it happens. I just keep books in reach.", photo: photos.staff3 },
  ],
};

export default function StaffPage() {
  return (
    <>
      <PageHero
        num="03"
        eyebrow="The team"
        title={
          <>
            You can&rsquo;t have a great preschool without <em>great people.</em>
          </>
        }
        intro="Average tenure on our team: 6.4 years. Eleven of our fourteen teachers hold degrees in early childhood education. All are CPR & First Aid certified. The rest you'll feel within the first ten minutes of a tour."
      />

      {/* Sidebar metrics */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--color-border-light)] border border-[var(--color-border-light)]">
            {[
              { k: "Average tenure", v: "6.4 years" },
              { k: "ECE degrees", v: "78%" },
              { k: "CPR / First Aid", v: "100%" },
              { k: "Languages spoken", v: "5" },
            ].map((m) => (
              <div key={m.k} className="bg-paper p-7 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
                  {m.k}
                </p>
                <p className="font-display text-4xl md:text-5xl mt-3 leading-none">
                  {m.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team by classroom */}
      {Object.entries(team).map(([room, members], i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={room}
            className={
              dark
                ? "relative bg-forest text-bone grain overflow-hidden"
                : "bg-paper text-ink"
            }
          >
            <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <SectionLabel num={String(i + 1).padStart(2, "0")}>
                    {room}
                  </SectionLabel>
                  <h2 className={`font-display text-4xl md:text-5xl mt-4 leading-[1.05] ${dark ? "text-bone" : ""}`}>
                    {room} room.
                  </h2>
                </div>
              </div>
              <Hairline light={dark} className="mt-8" />

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 mt-12">
                {members.map((m) => (
                  <article key={m.name}>
                    <FramedPhoto src={m.photo} alt={m.name} ratio="4/5" />
                    <p className={`font-mono text-xs uppercase tracking-[0.2em] mt-5 ${dark ? "text-persimmon" : "text-persimmon"}`}>
                      {m.tenure} on team
                    </p>
                    <h3 className="font-display text-3xl mt-2 leading-[1.05] underline-draw inline-block">
                      {m.name}
                    </h3>
                    <p className={`font-mono text-xs uppercase tracking-[0.22em] mt-2 ${dark ? "text-bone-soft" : "text-ink-soft"}`}>
                      {m.role}
                    </p>
                    <p className={`text-sm mt-4 ${dark ? "text-bone-soft" : "text-ink-soft"}`}>
                      {m.certs}
                    </p>
                    <p className={`mt-5 italic font-display text-lg leading-snug ${dark ? "text-bone" : "text-ink"}`}>
                      &ldquo;{m.quote}&rdquo;
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            Meet them <em>in person.</em>
          </h2>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
