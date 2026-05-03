/**
 * Photo placeholder library — Unsplash photos that fit the cinematic
 * editorial aesthetic from DESIGN.md (warm highlights, deeper shadows,
 * slightly desaturated). To swap, replace with your own /public asset paths.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  // Hero — child working with materials, window light
  heroChildAtTable: u("1503454537195-1dcabb73ffb9", 1200),

  // Day timeline / classroom moments
  arrival: u("1492538368677-f6e0afe31dcc", 900),
  circle: u("1587653263995-422546a7a569", 900),
  outdoor: u("1597392582469-a697322d5c16", 900),
  rest: u("1571210862729-78a52d3779a2", 900),
  project: u("1503676260728-1c00da094a0b", 900),

  // Programs
  infants: u("1519689680058-324335c77eba", 900),
  toddlers: u("1571210059434-edf0dbafe5b8", 900),
  preschool: u("1611532736597-de2d4265fba3", 900),
  preK: u("1606092195730-5d7b9af1efc5", 900),

  // Misc editorial
  hands: u("1488521787991-ed7bbaae773c", 900),
  garden: u("1500382017468-9049fed747ef", 900),
  studio: u("1503676593-3567afa6e2b2", 900),
  reading: u("1490633874781-1c63cc424610", 900),

  // Staff portraits (placeholders — use your own)
  staff1: u("1544005313-94ddf0286df2", 700),
  staff2: u("1573496359142-b8d87734a5a2", 700),
  staff3: u("1438761681033-6461ffad8d80", 700),
  staff4: u("1580489944761-15a19d654956", 700),
  staff5: u("1531123897727-8f129e1688ce", 700),
  staff6: u("1542596594-649edbc13630", 700),

  // Founder / about
  founder: u("1573497019418-b400bb3ab074", 900),
  exterior: u("1497366216548-37526070297c", 1200),
};

export const photoCaptions = {
  hero: "FIG. 01 — A TUESDAY MORNING",
  arrival: "07:30 — ARRIVAL",
  circle: "09:00 — CIRCLE",
  outdoor: "11:30 — OUTDOOR",
  rest: "13:00 — REST",
  project: "15:30 — PROJECT TIME",
};
