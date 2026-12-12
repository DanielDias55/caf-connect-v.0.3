import type { Atmosphere, CommunityType } from "@/lib/communityFilters";
import type { CommunitySort } from "@/lib/communitySort";

import type { CommunityIconName } from "./icons";

/** The icon of each Community type choice in the filter panel. */
export const communityTypeIcon: Record<CommunityType, CommunityIconName> = {
  "Volunteer-led": "volunteer",
  "Hobby clubs": "hobby",
  "Student communities": "student",
  "Cultural groups": "cultural",
  "Creative collectives": "creative",
  "Language exchange": "language",
  "Sports clubs": "trophy",
  "Neighbourhood groups": "neighbourhood",
  "Support circles": "support",
};

/** The icon of each Atmosphere choice in the filter panel. */
export const atmosphereIcon: Record<Atmosphere, CommunityIconName> = {
  "Small groups": "smallGroup",
  "Relaxed & casual": "relaxed",
  "Quiet spaces": "quiet",
  "Lively & outgoing": "lively",
  "Structured activities": "structured",
  "Beginner-friendly": "beginner",
  "First-timer friendly": "firstTimer",
};

/** The icon of each order in the sort pop-up. */
export const sortIcon: Record<CommunitySort, CommunityIconName> = {
  picks: "bestMatch",
  nearest: "nearby",
  nextPlan: "soonest",
  members: "mostMembers",
};
