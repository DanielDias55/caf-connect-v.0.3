import { expect, test } from "bun:test";

import { communitiesEnding, communityEnding, plansEnding } from "./pageEndings";

test("a community page ends with the host's own words, signed, when they wrote some", () => {
  const ending = communityEnding("Hope to see you on the trails!", "Freja");
  expect(ending.note).toBe("Hope to see you on the trails!");
  expect(ending.signature).toBe("Freja");
});

test("a community page without a host note names the host instead", () => {
  for (const note of [undefined, "", "   "]) {
    const ending = communityEnding(note, "Sofia");
    expect(ending.note).toBe("Organised with care by Sofia in Aarhus.");
    expect(ending.signature).toBeUndefined();
  }
});

test("a community page always offers to send a message", () => {
  expect(communityEnding(undefined, "Sofia").link).toBe("Send a message");
  expect(communityEnding("Hi!", "Sofia").link).toBe("Send a message");
});

test("the Communities list only claims what it listed", () => {
  expect(communitiesEnding({ mine: false, searching: false }).note).toContain("your picks");
  expect(communitiesEnding({ mine: false, searching: true }).note).toContain("matches");
  expect(communitiesEnding({ mine: true, searching: false }).note).toContain("you belong to");
  expect(communitiesEnding({ mine: false, searching: false }).link).toBe("Suggest a community");
});

test("the Plans page says plan and this time", () => {
  expect(plansEnding.note).toBe("That's what's on the calendar this time.");
  expect(plansEnding.link).toBe("Host a plan");
});
