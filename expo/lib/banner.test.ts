import { expect, test } from "bun:test";

import { banner, requestSent } from "./banner";

test("a request to join is confirmed with a title and a line about the host's approval", () => {
  expect(requestSent.title).toBe("Request sent");
  expect(requestSent.body).toContain("pending approval from the host");
});

test("one banner shows at a time, and an old banner's timer cannot remove a newer one", () => {
  const first = banner.show(requestSent);
  const second = banner.show({ title: "Other", body: "Later" });
  expect(banner.get()?.title).toBe("Other");
  banner.dismiss(first);
  expect(banner.get()?.id).toBe(second);
  banner.dismiss();
  expect(banner.get()).toBeNull();
});
