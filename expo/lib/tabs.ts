import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export interface AppTab {
  /** Route file name under `app/(tabs)/`. */
  name: string;
  title: string;
  /** One line on what the page is for, shown until its design is imported. */
  purpose: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
}

/** The app's four main pages, in bar order. Both tab layouts map over this list. */
export const tabs: AppTab[] = [
  {
    name: "index",
    title: "Explore",
    purpose: "Discover relevant communities, plans and local opportunities.",
    sf: { default: "safari", selected: "safari.fill" },
    md: "explore",
    web: "explore",
  },
  {
    name: "plans",
    title: "Plans",
    purpose: "Browse, create and join activities.",
    sf: { default: "calendar", selected: "calendar" },
    md: "calendar_today",
    web: "calendar_today",
  },
  {
    name: "communities",
    title: "Communities",
    purpose: "Discover, create and join established or informal communities.",
    sf: { default: "person.3", selected: "person.3.fill" },
    md: "groups",
    web: "groups",
  },
  {
    name: "profile",
    title: "Profile",
    purpose: "Manage personal identity, interests, participation and settings.",
    sf: { default: "person.crop.circle", selected: "person.crop.circle.fill" },
    md: "account_circle",
    web: "account_circle",
  },
];

export function tabByName(name: string): AppTab {
  const tab = tabs.find((t) => t.name === name);
  if (!tab) throw new Error(`Unknown tab: ${name}`);
  return tab;
}
