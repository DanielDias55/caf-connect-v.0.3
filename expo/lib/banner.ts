/** A notification shown at the top of the screen: a small title with one or two lines under it. */
export interface Banner {
  title: string;
  body: string;
}

export interface ShownBanner extends Banner {
  id: number;
}

/** How long a banner stays before it leaves by itself. */
export const BANNER_MS = 5000;

/** Shown after someone asks to join a community (the user's wording). */
export const requestSent: Banner = {
  title: "Request sent",
  body: "Your request to join the community has been sent and is now pending host approval.",
};

/** Shown after a sent request to join is taken back. */
export const requestWithdrawn: Banner = {
  title: "Request withdrawn",
  body: "Your request to join the community has been withdrawn. You can ask again any time.",
};
/** Shown after a community is saved: straight away, or once the notices pop-up has left. */
export const communitySaved: Banner = {
  title: "Community saved",
  body: "The community has been added to your saved list. You can unsave it any time.",
};
/** Shown after a save is removed. */
export const communityUnsaved: Banner = {
  title: "Community unsaved",
  body: "The community has been removed from your saved list. You can save it again any time.",
};
/** Shown after a community is reported. */
export const reportSent: Banner = {
  title: "Report sent",
  body: "Thank you for telling us. We will take a look at this community.",
};
/** Shown where the phone's share sheet cannot open. */
export const sharingUnavailable: Banner = {
  title: "Sharing unavailable",
  body: "Sharing isn’t available here. Try again on your phone.",
};

let current: ShownBanner | null = null;
let nextId = 1;
const listeners = new Set<() => void>();

function publish(next: ShownBanner | null) {
  current = next;
  for (const notify of listeners) notify();
}

/** One banner at a time: a new one replaces the one on screen. */
export const banner = {
  show(content: Banner): number {
    const id = nextId++;
    publish({ ...content, id });
    return id;
  },
  /** Removes the banner on screen, or only the one with `id` if it is still the one showing. */
  dismiss(id?: number) {
    if (current && (id === undefined || current.id === id)) publish(null);
  },
  get: () => current,
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  },
};
