import { PageHero } from "@/components/PageHero";
import { SectionLabel, FramedPhoto, GhostCTA } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata = { title: "The Journal" };

const featured = {
  date: "April 2026",
  category: "Inside our classrooms",
  title: "On the year-long mushroom project.",
  excerpt:
    "It started in October with a single mushroom found on the way to the chicken coop. By April, we had a class herbarium, three field trips, and a four-year-old who can name twelve species by hand.",
  photo: photos.studio,
};

const posts = [
  {
    date: "March 2026",
    category: "For parents",
    title: "Why we don't run a reading program.",
    excerpt: "And why most of our graduates leave reading anyway. A short essay on what early literacy actually looks like at three and four.",
    photo: photos.reading,
  },
  {
    date: "February 2026",
    category: "Child development",
    title: "Big feelings are not problems to solve.",
    excerpt: "On the difference between a tantrum and a child in distress, and how a teacher's posture changes both.",
    photo: photos.toddlers,
  },
  {
    date: "January 2026",
    category: "News",
    title: "We added a third infant teacher.",
    excerpt: "A note about why we made the decision, what it means for ratios, and what it means for your monthly tuition (it doesn't change).",
    photo: photos.infants,
  },
  {
    date: "December 2025",
    category: "Inside our classrooms",
    title: "The chicken coop, year three.",
    excerpt: "Eight hens, four-year-old maintenance schedule, two egg-related tantrums, and one funeral. A year in livestock.",
    photo: photos.garden,
  },
  {
    date: "November 2025",
    category: "For parents",
    title: "Holiday slowness.",
    excerpt: "How we keep the room calm in the weeks between Halloween and winter break, and a few things you can do at home.",
    photo: photos.rest,
  },
  {
    date: "October 2025",
    category: "Child development",
    title: "On schedules — ours and yours.",
    excerpt: "Why predictability is the most underrated tool in early childhood. Our daily rhythm in 600 words.",
    photo: photos.circle,
  },
];

const categories = [
  "For parents",
  "Inside our classrooms",
  "Child development",
  "News",
];

export default function JournalPage() {
  return (
    <>
      <PageHero
        num="09"
        eyebrow="The Journal"
        title={<>The <em>Journal.</em></>}
        intro="A monthly note from our director. Occasional essays on early childhood, classroom dispatches, and the rare bit of news. No noise."
      />

      {/* Categories */}
      <section className="bg-paper text-ink border-b border-[var(--color-border-light)]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft">
            Categories
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
            All
          </span>
          {categories.map((c) => (
            <span
              key={c}
              className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft hover:text-ink cursor-pointer"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-6">
            <FramedPhoto src={featured.photo} alt={featured.title} ratio="4/5" />
          </div>
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">
              {featured.date} · {featured.category}
            </p>
            <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05] underline-draw inline-block">
              {featured.title}
            </h2>
            <p className="text-ink-soft text-lg md:text-xl mt-6 max-w-[55ch] leading-[1.6]">
              {featured.excerpt}
            </p>
            <div className="mt-8">
              <GhostCTA href="#">Read the entry</GhostCTA>
            </div>
          </div>
        </div>
      </section>

      {/* Recent posts */}
      <section className="relative bg-forest text-bone grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
          <SectionLabel num="02">Recent entries</SectionLabel>
          <h2 className="font-display text-bone text-5xl md:text-6xl mt-6 leading-[1.05]">
            From the journal.
          </h2>

          <ul className="grid md:grid-cols-3 gap-10 md:gap-12 mt-16">
            {posts.map((p) => (
              <li key={p.title}>
                <FramedPhoto src={p.photo} alt={p.title} ratio="4/5" />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon mt-5">
                  {p.date} · {p.category}
                </p>
                <h3 className="font-display text-2xl md:text-3xl mt-3 leading-[1.15] underline-draw inline-block">
                  {p.title}
                </h3>
                <p className="text-bone-soft text-base mt-4 leading-[1.55]">
                  {p.excerpt}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[700px] px-6 md:px-10 py-24 md:py-32 text-center">
          <SectionLabel num="03">Subscribe</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1.05]">
            One entry, <em>monthly.</em>
          </h2>
          <p className="text-ink-soft text-lg mt-6">
            From our director, by email. No noise, no marketing — just a long-form note from inside the school.
          </p>
          <form
            action="#"
            method="post"
            className="mt-10 flex border-b border-[var(--color-border-light)] focus-within:border-persimmon"
          >
            <input
              type="email"
              placeholder="you@email.com"
              aria-label="Email"
              className="bg-transparent flex-1 py-3 text-lg placeholder:text-ink-soft/60 focus:outline-none"
            />
            <button
              type="submit"
              className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon hover:text-ink-soft px-3"
            >
              Subscribe →
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
