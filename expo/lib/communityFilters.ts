/**
 * Search and filter rules for the Communities page. Pure logic: no React or React Native imports, so it can be tested
 * with `bun test`.
 */

export const interestAreas = [
  "Social",
  "Outdoors",
  "Arts & culture",
  "Volunteering",
  "Music",
  "Games",
  "Sports",
  "Food & drink",
  "Learning",
  "Wellness",
] as const;
export type InterestArea = (typeof interestAreas)[number];

export type MeetingRhythm = "weekly" | "biweekly" | "monthly" | "flexible";
export type CommunityLanguage = "English" | "Danish";

/** What a community must state about itself to be searched and filtered. */
export interface FilterableCommunity {
  name: string;
  about: string;
  neighbourhood: string;
  tags: string[];
  memberCount: number;
  areas: InterestArea[];
  /** Distance from the current member, in kilometres. */
  distanceKm: number;
  free: boolean;
  beginnerFriendly: boolean;
  openToJoin: boolean;
  exchangeFriendly: boolean;
  rhythm: MeetingRhythm;
  languages: CommunityLanguage[];
  stepFree: boolean;
  lowSensory: boolean;
}

export type DistanceChoice = "anywhere" | "within5" | "walking";
export type SizeChoice = "any" | "small" | "medium" | "large";

export interface CommunityFilters {
  distance: DistanceChoice;
  areas: InterestArea[];
  free: boolean;
  beginnerFriendly: boolean;
  openToJoin: boolean;
  exchangeFriendly: boolean;
  rhythm: MeetingRhythm | "any";
  size: SizeChoice;
  language: CommunityLanguage | "any";
  stepFree: boolean;
  lowSensory: boolean;
}

export const defaultFilters: CommunityFilters = {
  distance: "anywhere",
  areas: [],
  free: false,
  beginnerFriendly: false,
  openToJoin: false,
  exchangeFriendly: false,
  rhythm: "any",
  size: "any",
  language: "any",
  stepFree: false,
  lowSensory: false,
};

/** The furthest a community can be and still count as "Walking distance". */
export const WALKING_KM = 1.5;
const NEARBY_KM = 5;

interface Option<T> {
  value: T;
  label: string;
}

export const distanceOptions: Option<DistanceChoice>[] = [
  { value: "anywhere", label: "Anywhere in the city" },
  { value: "within5", label: "Within 5 km" },
  { value: "walking", label: "Walking distance" },
];

export const rhythmOptions: Option<MeetingRhythm | "any">[] = [
  { value: "any", label: "Any rhythm" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Every two weeks" },
  { value: "monthly", label: "Monthly" },
  { value: "flexible", label: "Flexible" },
];

export const sizeOptions: Option<SizeChoice>[] = [
  { value: "any", label: "Any size" },
  { value: "small", label: "2–5 people" },
  { value: "medium", label: "6–15 people" },
  { value: "large", label: "16+ people" },
];

export const languageOptions: Option<CommunityLanguage | "any">[] = [
  { value: "any", label: "Any language" },
  { value: "English", label: "English" },
  { value: "Danish", label: "Danish" },
];

export type ToggleKey = "free" | "beginnerFriendly" | "openToJoin" | "exchangeFriendly" | "stepFree" | "lowSensory";

export const moreOptions: Option<ToggleKey>[] = [
  { value: "free", label: "Free" },
  { value: "beginnerFriendly", label: "Beginner-friendly" },
  { value: "openToJoin", label: "Open to join" },
  { value: "exchangeFriendly", label: "Exchange-friendly" },
];

export const accessibilityOptions: Option<ToggleKey>[] = [
  { value: "stepFree", label: "Step-free access" },
  { value: "lowSensory", label: "Low sensory" },
];

function matchesSize(members: number, size: SizeChoice): boolean {
  if (size === "small") return members >= 2 && members <= 5;
  if (size === "medium") return members >= 6 && members <= 15;
  if (size === "large") return members >= 16;
  return true;
}

function matchesQuery(community: FilterableCommunity, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = [community.name, community.about, community.neighbourhood, ...community.tags, ...community.areas]
    .join(" ")
    .toLowerCase();
  return words.every((word) => text.includes(word));
}

/** True when the community fits the search text and every chosen filter. Chosen interests match when any one fits. */
export function matchesCommunity(community: FilterableCommunity, query: string, filters: CommunityFilters): boolean {
  if (!matchesQuery(community, query)) return false;
  if (filters.distance === "within5" && community.distanceKm > NEARBY_KM) return false;
  if (filters.distance === "walking" && community.distanceKm > WALKING_KM) return false;
  if (filters.areas.length > 0 && !filters.areas.some((area) => community.areas.includes(area))) return false;
  if (filters.free && !community.free) return false;
  if (filters.beginnerFriendly && !community.beginnerFriendly) return false;
  if (filters.openToJoin && !community.openToJoin) return false;
  if (filters.exchangeFriendly && !community.exchangeFriendly) return false;
  if (filters.rhythm !== "any" && community.rhythm !== filters.rhythm) return false;
  if (!matchesSize(community.memberCount, filters.size)) return false;
  if (filters.language !== "any" && !community.languages.includes(filters.language)) return false;
  if (filters.stepFree && !community.stepFree) return false;
  if (filters.lowSensory && !community.lowSensory) return false;
  return true;
}

export function filterCommunities<T extends FilterableCommunity>(all: readonly T[], query: string, filters: CommunityFilters): T[] {
  return all.filter((community) => matchesCommunity(community, query, filters));
}

/** The filters with one interest switched: added when it was not chosen, removed when it was. Nothing else changes. */
export function toggleArea(filters: CommunityFilters, area: InterestArea): CommunityFilters {
  const areas = filters.areas.includes(area) ? filters.areas.filter((a) => a !== area) : [...filters.areas, area];
  return { ...filters, areas };
}

export interface ActiveFilter {
  id: string;
  label: string;
  /** The filters as they are once this one is removed. */
  without: CommunityFilters;
}

function labelOf<T>(options: Option<T>[], value: T): string {
  return options.find((option) => option.value === value)?.label ?? "";
}

/** Every choice that narrows the list, in the order the sheet shows them. */
export function activeFilters(filters: CommunityFilters): ActiveFilter[] {
  const active: ActiveFilter[] = [];
  if (filters.distance !== "anywhere") {
    active.push({ id: "distance", label: labelOf(distanceOptions, filters.distance), without: { ...filters, distance: "anywhere" } });
  }
  for (const area of filters.areas) {
    active.push({ id: `area:${area}`, label: area, without: { ...filters, areas: filters.areas.filter((a) => a !== area) } });
  }
  for (const { value, label } of moreOptions) {
    if (filters[value]) active.push({ id: value, label, without: { ...filters, [value]: false } });
  }
  if (filters.rhythm !== "any") {
    active.push({ id: "rhythm", label: labelOf(rhythmOptions, filters.rhythm), without: { ...filters, rhythm: "any" } });
  }
  if (filters.size !== "any") {
    active.push({ id: "size", label: labelOf(sizeOptions, filters.size), without: { ...filters, size: "any" } });
  }
  if (filters.language !== "any") {
    active.push({ id: "language", label: filters.language, without: { ...filters, language: "any" } });
  }
  for (const { value, label } of accessibilityOptions) {
    if (filters[value]) active.push({ id: value, label, without: { ...filters, [value]: false } });
  }
  return active;
}

/**
 * The active choices to list as small removable buttons: every one except the interests that already have a
 * quick category button on the page, which shows its own selected state and its own remove cross.
 */
export function removableFilters(filters: CommunityFilters, quickAreas: readonly InterestArea[]): ActiveFilter[] {
  const hidden = new Set(quickAreas.map((area) => `area:${area}`));
  return activeFilters(filters).filter((filter) => !hidden.has(filter.id));
}

export function countActiveFilters(filters: CommunityFilters): number {
  return activeFilters(filters).length;
}
