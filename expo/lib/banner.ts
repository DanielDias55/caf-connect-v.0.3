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
  body: "Your request to join the community has been sent and is now pending approval from the host.",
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
