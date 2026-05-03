import { PageHero } from "@/components/PageHero";
import { PrimaryCTA, FramedPhoto, Hairline } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata = { title: "A Day in the Life" };

const day = [
  { time: "07:00", title: "Doors open.", body: "A teacher meets you and your child at the door. Coats and lunches go in cubbies. The room is quiet on purpose — a soft landing.", photo: photos.arrival },
  { time: "08:30", title: "Open work cycle.", body: "Children choose. Practical-life shelves, the studio, the reading corner, table work. Teachers circulate, observe, intervene only when needed.", photo: photos.hands },
  { time: "09:30", title: "Snack, family-style.", body: "Real plates, real cups. Children pour their own water from small pitchers. Younger children watch older children pour first.", photo: photos.reading },
  { time: "10:00", title: "Outdoor classroom.", body: "Two acres, mostly. Garden, mud kitchen, climbing logs, a chicken coop. Full rain gear, hats and sunscreen, every day.", photo: photos.outdoor },
  { time: "11:30", title: "Group meeting.", body: "Songs, story, project documentation review. Children share what they've been working on. Listening is taught.", photo: photos.circle },
  { time: "12:00", title: "Lunch.", body: "Cooked on-site. Family-style at small tables. Conversation is the curriculum.", photo: photos.studio },
  { time: "13:00", title: "Rest.", body: "Cots, dim lights, a story. Some sleep. Those who don't read quietly until 14:30.", photo: photos.rest },
  { time: "14:30", title: "Studio time.", body: "Wet clay, paint, paper, wire, fabric. The atelierista works alongside small groups on long projects.", photo: photos.project },
  { time: "15:30", title: "Outdoor again.", body: "A second outdoor block — usually unstructured, often the day's longest. The garden gets watered. The chickens get checked.", photo: photos.garden },
  { time: "17:00", title: "Slow afternoon.", body: "A book corner, quiet music, a few open shelves. We slow the room down before pickup.", photo: photos.reading },
  { time: "17:30", title: "Doors close.", body: "Hand-off at the door, a brief note from the teacher about the day. The room resets for tomorrow.", photo: photos.exterior },
];

export default function ADayPage() {
  return (
    <>
      <PageHero
        num="05"
        eyebrow="A day"
        title={<>7:00 a.m. to 5:30 p.m.</>}
        intro="A child's day, hour by hour. The shape is the same every day; the work inside it is theirs."
      />

      {day.map((m, i) => {
        const dark = i % 4 < 2; // alternate every 2 hours roughly
        return (
          <section
            key={m.time}
            className={
              dark
                ? "relative bg-forest text-bone grain overflow-hidden"
                : "bg-paper text-ink"
            }
          >
            <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-12 gap-10 md:gap-14 items-start">
              <div className="md:col-span-3">
                <p className="font-mono text-base md:text-lg uppercase tracking-[0.22em] text-persimmon">
                  {m.time}
                </p>
                <Hairline light={dark} className="mt-4" />
              </div>
              <div className="md:col-span-5">
                <h2 className={`font-display text-4xl md:text-5xl leading-[1.05] ${dark ? "text-bone" : ""}`}>
                  {m.title}
                </h2>
                <p className={`mt-6 text-lg leading-[1.65] max-w-[42ch] ${dark ? "text-bone-soft" : "text-ink-soft"}`}>
                  {m.body}
                </p>
              </div>
              <div className="md:col-span-4">
                <FramedPhoto src={m.photo} alt={m.title} ratio="4/5" />
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[800px] px-6 md:px-10 py-24 md:py-32 text-center">
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
            See it <em>unfold.</em>
          </h2>
          <p className="text-ink-soft text-lg mt-6">Tours start at 10 a.m. — right in the middle of the open work cycle.</p>
          <div className="mt-10 inline-flex">
            <PrimaryCTA href="/tour">Schedule a Tour</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}
