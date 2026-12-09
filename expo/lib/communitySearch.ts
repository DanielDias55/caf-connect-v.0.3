import { useSyncExternalStore } from "react";

import { type CommunityFilters, defaultFilters } from "./communityFilters";

/** The Communities page's search text and applied filters, shared by the page and its filter sheet. Kept in memory only. */
interface CommunitySearch {
  query: string;
  filters: CommunityFilters;
}

let state: CommunitySearch = { query: "", filters: defaultFilters };
const listeners = new Set<() => void>();

function set(next: CommunitySearch) {
  state = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const get = () => state;

export const communitySearch = {
  get,
  setQuery: (query: string) => set({ ...state, query }),
  setFilters: (filters: CommunityFilters) => set({ ...state, filters }),
  clear: () => set({ query: "", filters: defaultFilters }),
};

export function useCommunitySearch(): CommunitySearch {
  return useSyncExternalStore(subscribe, get, get);
}
