/**
 * Demo content for CaféConnect while there is no backend. Pages read from here only;
 * replacing this module with real data later must not require changes to the pages' shapes.
 */

export type Interest =
  | "Coffee"
  | "Language exchange"
  | "Hiking"
  | "Board games"
  | "Live music"
  | "Football"
  | "Photography"
  | "Cooking"
  | "Surf"
  | "Volunteering";

export interface Member {
  id: string;
  name: string;
  /** Where they are from, as they would say it. */
  from: string;
  kind: "newcomer" | "local";
  interests: Interest[];
}

export interface Community {
  id: string;
  name: string;
  kind: "established" | "informal";
  about: string;
  neighbourhood: string;
  memberCount: number;
  interests: Interest[];
  organiserId: string;
}

export interface Plan {
  id: string;
  title: string;
  about: string;
  /** ISO date-time, local to the city. */
  startsAt: string;
  place: string;
  neighbourhood: string;
  hostId: string;
  communityId?: string;
  spots: number;
  attendeeIds: string[];
  interests: Interest[];
}

export const city = "Lisbon";

export const members: Member[] = [
  { id: "m1", name: "Lena Hoffmann", from: "Munich, Germany", kind: "newcomer", interests: ["Coffee", "Hiking", "Photography"] },
  { id: "m2", name: "Tiago Marques", from: "Lisbon", kind: "local", interests: ["Surf", "Live music", "Language exchange"] },
  { id: "m3", name: "Aiko Tanaka", from: "Osaka, Japan", kind: "newcomer", interests: ["Cooking", "Board games", "Language exchange"] },
  { id: "m4", name: "Inês Carvalho", from: "Lisbon", kind: "local", interests: ["Volunteering", "Coffee", "Hiking"] },
  { id: "m5", name: "Mateo Ruiz", from: "Valencia, Spain", kind: "newcomer", interests: ["Football", "Live music", "Surf"] },
  { id: "m6", name: "Sofia Lindqvist", from: "Gothenburg, Sweden", kind: "newcomer", interests: ["Photography", "Coffee", "Cooking"] },
  { id: "m7", name: "Rui Almeida", from: "Porto", kind: "local", interests: ["Board games", "Football", "Coffee"] },
];

/** The person using the app in demo mode. */
export const currentMemberId = "m1";

export const communities: Community[] = [
  {
    id: "c1",
    name: "Erasmus Lisboa",
    kind: "established",
    about: "Weekly meet-ups for exchange students arriving this semester, run by returning students.",
    neighbourhood: "Saldanha",
    memberCount: 412,
    interests: ["Language exchange", "Live music", "Coffee"],
    organiserId: "m4",
  },
  {
    id: "c2",
    name: "Tandem Tuesdays",
    kind: "informal",
    about: "Swap Portuguese for your own language over a coffee. Any level, no sign-up.",
    neighbourhood: "Príncipe Real",
    memberCount: 86,
    interests: ["Language exchange", "Coffee"],
    organiserId: "m2",
  },
  {
    id: "c3",
    name: "Sintra Trail Crew",
    kind: "informal",
    about: "Easy weekend hikes by train from Rossio. We wait for everyone.",
    neighbourhood: "Rossio",
    memberCount: 53,
    interests: ["Hiking", "Photography"],
    organiserId: "m4",
  },
  {
    id: "c4",
    name: "Dice & Pastéis",
    kind: "informal",
    about: "Board games and pastries on Thursday evenings. Beginners get a teacher.",
    neighbourhood: "Graça",
    memberCount: 38,
    interests: ["Board games", "Coffee"],
    organiserId: "m7",
  },
  {
    id: "c5",
    name: "Caparica Dawn Patrol",
    kind: "established",
    about: "Shared rides to Costa da Caparica for early surf, boards to borrow.",
    neighbourhood: "Cais do Sodré",
    memberCount: 124,
    interests: ["Surf"],
    organiserId: "m2",
  },
];

/** A date-time `days` from today at the given hour, so demo plans are always upcoming. */
function inDays(days: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const plans: Plan[] = [
  {
    id: "p1",
    title: "Coffee and Portuguese basics",
    about: "An hour of everyday phrases with two locals. Bring a question you could not ask this week.",
    startsAt: inDays(1, 18, 30),
    place: "Copenhagen Coffee Lab",
    neighbourhood: "Príncipe Real",
    hostId: "m2",
    communityId: "c2",
    spots: 10,
    attendeeIds: ["m3", "m6", "m5"],
    interests: ["Language exchange", "Coffee"],
  },
  {
    id: "p2",
    title: "Sunset at Miradouro da Graça",
    about: "Meet at the kiosk, watch the light go over the castle, then dinner for whoever is hungry.",
    startsAt: inDays(2, 17, 0),
    place: "Miradouro da Graça",
    neighbourhood: "Graça",
    hostId: "m4",
    spots: 15,
    attendeeIds: ["m1", "m6"],
    interests: ["Photography"],
  },
  {
    id: "p3",
    title: "Catan night for beginners",
    about: "Three tables, one teacher each. Pastries from the bakery next door.",
    startsAt: inDays(3, 19, 30),
    place: "Café da Garagem",
    neighbourhood: "Graça",
    hostId: "m7",
    communityId: "c4",
    spots: 12,
    attendeeIds: ["m3", "m1", "m5", "m6"],
    interests: ["Board games"],
  },
  {
    id: "p4",
    title: "Sintra forest loop, 9 km",
    about: "Train from Rossio at 9:11. Easy pace, bring water and a rain jacket.",
    startsAt: inDays(5, 9, 0),
    place: "Rossio station, main hall",
    neighbourhood: "Rossio",
    hostId: "m4",
    communityId: "c3",
    spots: 14,
    attendeeIds: ["m1", "m6", "m2"],
    interests: ["Hiking", "Photography"],
  },
  {
    id: "p5",
    title: "Five-a-side at Alvalade",
    about: "Mixed teams, all levels. We split the pitch fee between whoever plays.",
    startsAt: inDays(6, 20, 0),
    place: "Estádio Universitário, pitch 3",
    neighbourhood: "Alvalade",
    hostId: "m5",
    spots: 10,
    attendeeIds: ["m7", "m2"],
    interests: ["Football"],
  },
  {
    id: "p6",
    title: "Cook a dish from home",
    about: "Everyone brings one dish and its story. Shared kitchen, shared table.",
    startsAt: inDays(8, 19, 0),
    place: "Residência Saldanha, common kitchen",
    neighbourhood: "Saldanha",
    hostId: "m3",
    communityId: "c1",
    spots: 8,
    attendeeIds: ["m1", "m6", "m5"],
    interests: ["Cooking"],
  },
];
