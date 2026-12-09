import { FlatList, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CommunitiesHeader, COMMUNITIES_MARGIN } from "@/components/app/communities/CommunitiesHeader";
import { CommunityCard } from "@/components/app/communities/CommunityCard";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communities, communityPicks } from "@/data/demo";
import { readable } from "@/lib/layout";

const picks = communityPicks.flatMap((pick) => {
  const community = communities.find((c) => c.id === pick.communityId);
  return community ? [{ community, reason: pick.reason }] : [];
});

export default function CommunitiesScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  // iOS native tabs inset the scroll view themselves.
  const top = Platform.OS === "ios" ? 0 : insets.top;
  return (
    <FlatList
      className="flex-1 bg-low-background"
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      data={picks}
      keyExtractor={(item) => item.community.id}
      ListHeaderComponent={<CommunitiesHeader />}
      renderItem={({ item }) => <CommunityCard community={item.community} reason={item.reason} />}
      contentContainerStyle={{
        ...readable,
        paddingTop: top + 13,
        paddingBottom: clearance + 20,
        paddingHorizontal: COMMUNITIES_MARGIN,
        gap: 20,
      }}
    />
  );
}
