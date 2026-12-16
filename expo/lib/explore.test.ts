import { expect, test } from "bun:test";

import { suggestPlans } from "./explore";

const now = Date.parse("2026-12-16T08:00:00Z");
const at = (days: number) => new Date(now + days * 86_400_000).toISOString();
const plan = (id: string, days: number, interests: string[], attendeeIds: string[] = []) => ({ id, startsAt: at(days), interests, attendeeIds });
const interests = [
  { label: "Volunteering", matches: ["Volunteering"] },
  { label: "Sports", matches: ["Football", "Hiking"] },
];
const reader = { memberId: "me", now };

test("each suggested plan says which of the reader's interests it matches", () => {
  const got = suggestPlans([plan("kick", 3, ["Football"]), plan("help", 5, ["Volunteering"])], interests, reader);
  expect(got.map((s) => [s.plan.id, s.reason])).toEqual([
    ["help", "Matches your interest in Volunteering"],
    ["kick", "Matches your interest in Sports"],
  ]);
});

test("never more than two plans, however many match", () => {
  const many = [{ label: "A", matches: ["a"] }, { label: "B", matches: ["b"] }, { label: "C", matches: ["c"] }];
  const got = suggestPlans([plan("1", 1, ["a"]), plan("2", 2, ["b"]), plan("3", 3, ["c"])], many, reader);
  expect(got.map((s) => s.plan.id)).toEqual(["1", "2"]);
});

test("the soonest matching plan is the one offered for an interest", () => {
  const got = suggestPlans([plan("later", 9, ["Volunteering"]), plan("sooner", 2, ["Volunteering"])], interests, reader);
  expect(got.map((s) => s.plan.id)).toEqual(["sooner"]);
});

test("plans that are over, or that the reader is already going to, are not suggested", () => {
  const got = suggestPlans([plan("past", -1, ["Volunteering"]), plan("mine", 2, ["Football"], ["me"]), plan("other", 4, ["Hiking"])], interests, reader);
  expect(got.map((s) => s.plan.id)).toEqual(["other"]);
});

test("a plan that matches two interests is shown once", () => {
  const got = suggestPlans([plan("both", 2, ["Volunteering", "Hiking"])], interests, reader);
  expect(got.map((s) => s.plan.id)).toEqual(["both"]);
});

test("nothing matching means nothing is suggested", () => {
  expect(suggestPlans([plan("jazz", 2, ["Live music"])], interests, reader)).toEqual([]);
});
