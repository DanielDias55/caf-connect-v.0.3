/**
 * What each page says at its very bottom: one short line, and sometimes a next step.
 * Pure rules, so the wording can be tested without React Native.
 */
export interface PageEnding {
  /** The line itself. */
  note: string;
  /** Who signed it, when the line is a host's own. */
  signature?: string;
  /** A short question leading into the next step. */
  ask?: string;
  /** The next step, drawn as a link. */
  link?: string;
}

const SUGGEST = { ask: "Don't see your crowd?", link: "Suggest a community" } as const;

/** The Communities list: the line names what was actually listed, so it never claims more than the page showed. */
export function communitiesEnding(view: { mine: boolean; searching: boolean }): PageEnding {
  if (view.mine) return { note: "Those are all the communities you belong to.", ask: "Room for one more?", link: "Suggest a community" };
  if (view.searching) return { note: "You've seen every community in Aarhus that matches.", ...SUGGEST };
  return { note: "You've seen all your picks in Aarhus.", ...SUGGEST };
}

/** A community page: the host's own words when they wrote some, otherwise a line naming the host. */
export function communityEnding(hostNote: string | undefined, hostFirstName: string | undefined): PageEnding {
  const contact = { ask: "Got questions?", link: "Send a message" };
  const own = hostNote?.trim();
  if (own) return { note: own, signature: hostFirstName, ...contact };
  return { note: hostFirstName ? `Organised with care by ${hostFirstName} in Aarhus.` : "Organised with care in Aarhus.", ...contact };
}

export const plansEnding: PageEnding = { note: "That's what's on the calendar this time.", ask: "Got an idea of your own?", link: "Host a plan" };

export const exploreEnding: PageEnding = { note: "Coming on your own is welcome everywhere on CaféConnect." };
