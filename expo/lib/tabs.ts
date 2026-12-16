import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export interface AppTab {
  /** Route file name under `app/(tabs)/`. */
  name: string;
  title: string;
  /** One line on what the page is for, shown until its design is imported. */
  purpose: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  /** Line icon drawn by `TabIcon` in Quick view's bar; `sf` and `md` are the closest system symbols for the phones' own bars. */
  icon: "explore" | "plans" | "communities" | "profile";
  /** The page is not built yet: its bar button is dimmed, stays put and shows the "Action unavailable" notification. */
  unavailable?: boolean;
}

/** The app's four main pages, in bar order. Both tab layouts map over this list. */
export const tabs: AppTab[] = [
  {
    name: "index",
    title: "Explore",
    purpose: "Discover relevant communities, plans and local opportunities.",
    sf: { default: "safari", selected: "safari.fill" },
    md: "explore",
    icon: "explore",
  },
  {
    name: "plans",
    title: "Plans",
    purpose: "Browse, create and join activities.",
    sf: { default: "calendar", selected: "calendar" },
    md: "calendar_today",
    icon: "plans",
  },
  {
    name: "communities",
    title: "Communities",
    purpose: "Discover, create and join established or informal communities.",
    sf: { default: "person.2", selected: "person.2.fill" },
    md: "group",
    icon: "communities",
  },
  {
    name: "profile",
    title: "Profile",
    purpose: "Manage personal identity, interests, participation and settings.",
    sf: { default: "person", selected: "person.fill" },
    md: "person",
    icon: "profile",
    unavailable: true,
  },
];

/** Whether a bar button opens its page. Unknown names (extra routes) count as available. */
export function tabAvailable(name: string): boolean {
  return !tabs.find((t) => t.name === name)?.unavailable;
}

export function tabByName(name: string): AppTab {
  const tab = tabs.find((t) => t.name === name);
  if (!tab) throw new Error(`Unknown tab: ${name}`);
  return tab;
}
