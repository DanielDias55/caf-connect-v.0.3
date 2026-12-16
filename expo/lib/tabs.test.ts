import { expect, test } from "bun:test";

import { tabAvailable, tabs } from "./tabs";

test("Profile is the only main page that cannot be opened yet", () => {
  expect(tabs.filter((tab) => !tabAvailable(tab.name)).map((tab) => tab.title)).toEqual(["Profile"]);
  expect(tabAvailable("index")).toBe(true);
  expect(tabAvailable("plans")).toBe(true);
  expect(tabAvailable("communities")).toBe(true);
});
