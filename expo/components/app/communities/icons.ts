/** The line icons exported with the Communities Figma design, bundled so they also load offline on a phone. */
export const communityIcons = {
  location: require("@/assets/communities/location.png"),
  savedCommunities: require("@/assets/communities/saved-communities.png"),
  settings: require("@/assets/communities/settings.png"),
  sort: require("@/assets/communities/sort.png"),
  cup: require("@/assets/communities/cup.png"),
  headphone: require("@/assets/communities/headphone.png"),
  star: require("@/assets/communities/star.png"),
  edit: require("@/assets/communities/edit.png"),
  saved: require("@/assets/communities/saved.png"),
  send: require("@/assets/communities/send.png"),
  discovery: require("@/assets/communities/discovery.png"),
} as const;

export type CommunityIconName = keyof typeof communityIcons;
