import { expect, test } from "bun:test";
import { cardBadges, upcomingPlan } from "./communityCards";

test("the card shows the earliest future plan for its community, not past or unrelated plans", () => {
  const plans = [
    { communityId: "a", startsAt: "2026-12-12T10:00:00Z", id: "later" },
    { communityId: "b", startsAt: "2026-12-10T10:00:00Z", id: "other" },
    { communityId: "a", startsAt: "2026-12-08T10:00:00Z", id: "past" },
    { communityId: "a", startsAt: "2026-12-11T10:00:00Z", id: "next" },
  ];
  expect(upcomingPlan(plans, "a", Date.parse("2026-12-09T10:00:00Z"))?.id).toBe("next");
  expect(upcomingPlan(plans, "missing", Date.parse("2026-12-09T10:00:00Z"))).toBeUndefined();
});
test("membership replaces Open to join and first-timer reassurance uses organiser data", () => {
  expect(cardBadges(["Open to join", "Recurring plans"], ["First-timer friendly"], true)).toEqual(["Member", "First-timer friendly"]);
  expect(cardBadges(["New!", "Private community"], ["Beginner-friendly"], false)).toEqual(["New!", "Private community"]);
  expect(cardBadges(["Open to join", "Recurring plans", "New!"], [], false)).toHaveLength(2);
});
