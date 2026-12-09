import { describe, expect, test } from "bun:test";

import {
  activeFilters,
  countActiveFilters,
  defaultFilters,
  filterCommunities,
  removableFilters,
  type FilterableCommunity,
  toggleArea,
} from "./communityFilters";

const base: FilterableCommunity = {
  name: "Base",
  about: "",
  neighbourhood: "Midtbyen",
  tags: [],
  memberCount: 20,
  areas: ["Social"],
  distanceKm: 1,
  free: true,
  beginnerFriendly: true,
  openToJoin: true,
  exchangeFriendly: true,
  rhythm: "weekly",
  languages: ["English"],
  stepFree: true,
  lowSensory: true,
};

const hiking: FilterableCommunity = {
  ...base,
  name: "Student Hiking club",
  about: "Weekend hikes",
  tags: ["Outdoor", "#introverts"],
  memberCount: 12,
  areas: ["Outdoors", "Sports"],
  distanceKm: 4.6,
  rhythm: "biweekly",
  stepFree: false,
};
const movies: FilterableCommunity = {
  ...base,
  name: "Indie Movie Club",
  about: "Indie scene downtown",
  memberCount: 4,
  areas: ["Arts & culture"],
  distanceKm: 0.7,
  openToJoin: false,
  exchangeFriendly: false,
  rhythm: "monthly",
};
const dip: FilterableCommunity = {
  ...base,
  name: "Risskov Morning Dip",
  neighbourhood: "Risskov",
  memberCount: 124,
  areas: ["Outdoors", "Wellness"],
  distanceKm: 5.8,
  free: false,
  languages: ["Danish", "English"],
};
const all = [hiking, movies, dip];
const names = (query: string, filters = defaultFilters) => filterCommunities(all, query, filters).map((c) => c.name);

describe("community search and filters", () => {
  test("no search and no filters keeps every community", () => {
    expect(names("")).toEqual(["Student Hiking club", "Indie Movie Club", "Risskov Morning Dip"]);
  });

  test("search looks in names, descriptions, tags and places, ignoring case", () => {
    expect(names("HIKING")).toEqual(["Student Hiking club"]);
    expect(names("downtown")).toEqual(["Indie Movie Club"]);
    expect(names("#introverts")).toEqual(["Student Hiking club"]);
    expect(names("risskov")).toEqual(["Risskov Morning Dip"]);
    expect(names("chess")).toEqual([]);
  });

  test("distance: within 5 km and walking distance (1.5 km)", () => {
    expect(names("", { ...defaultFilters, distance: "within5" })).toEqual(["Student Hiking club", "Indie Movie Club"]);
    expect(names("", { ...defaultFilters, distance: "walking" })).toEqual(["Indie Movie Club"]);
  });

  test("several interests match a community that has any one of them", () => {
    expect(names("", { ...defaultFilters, areas: ["Arts & culture", "Wellness"] })).toEqual(["Indie Movie Club", "Risskov Morning Dip"]);
  });

  test("different sections must all match", () => {
    expect(names("", { ...defaultFilters, areas: ["Outdoors"], free: true })).toEqual(["Student Hiking club"]);
    expect(names("morning", { ...defaultFilters, free: true })).toEqual([]);
  });

  test("more options, meeting rhythm, language and accessibility", () => {
    expect(names("", { ...defaultFilters, openToJoin: true })).toEqual(["Student Hiking club", "Risskov Morning Dip"]);
    expect(names("", { ...defaultFilters, exchangeFriendly: true })).toEqual(["Student Hiking club", "Risskov Morning Dip"]);
    expect(names("", { ...defaultFilters, rhythm: "monthly" })).toEqual(["Indie Movie Club"]);
    expect(names("", { ...defaultFilters, language: "Danish" })).toEqual(["Risskov Morning Dip"]);
    expect(names("", { ...defaultFilters, stepFree: true })).toEqual(["Indie Movie Club", "Risskov Morning Dip"]);
  });

  test("group size: 2–5, 6–15 and 16+ people", () => {
    expect(names("", { ...defaultFilters, size: "small" })).toEqual(["Indie Movie Club"]);
    expect(names("", { ...defaultFilters, size: "medium" })).toEqual(["Student Hiking club"]);
    expect(names("", { ...defaultFilters, size: "large" })).toEqual(["Risskov Morning Dip"]);
  });

  test("each active choice is counted once and can be removed on its own", () => {
    const filters = { ...defaultFilters, areas: ["Outdoors", "Music"] as const, language: "English" as const, free: true };
    const chosen = { ...filters, areas: [...filters.areas] };
    expect(countActiveFilters(defaultFilters)).toBe(0);
    expect(activeFilters(chosen).map((f) => f.label)).toEqual(["Outdoors", "Music", "Free", "English"]);
    expect(activeFilters(chosen)[0].without.areas).toEqual(["Music"]);
    expect(activeFilters(chosen)[3].without.language).toBe("any");
  });
});

describe("quick category filters", () => {
  test("tapping a category switches its interest on, tapping it again switches it off", () => {
    const on = toggleArea(defaultFilters, "Music");
    expect(on.areas).toEqual(["Music"]);
    expect(toggleArea(on, "Music")).toEqual(defaultFilters);
  });

  test("switching a category leaves the other filters and interests as they were", () => {
    const chosen = { ...defaultFilters, free: true, areas: ["Social" as const] };
    expect(toggleArea(chosen, "Arts & culture")).toEqual({ ...chosen, areas: ["Social", "Arts & culture"] });
    expect(toggleArea(toggleArea(chosen, "Arts & culture"), "Social")).toEqual({ ...chosen, areas: ["Arts & culture"] });
  });

  test("an interest with its own category button is not repeated as a small removable button, but still counts", () => {
    const chosen = { ...defaultFilters, free: true, areas: ["Social" as const, "Outdoors" as const] };
    expect(removableFilters(chosen, ["Social", "Music"]).map((f) => f.label)).toEqual(["Outdoors", "Free"]);
    expect(removableFilters({ ...defaultFilters, areas: ["Social" as const] }, ["Social", "Music"])).toEqual([]);
    expect(countActiveFilters(chosen)).toBe(3);
  });
});
