import { FlatList, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CommunitiesHeader, COMMUNITIES_MARGIN } from "@/components/app/communities/CommunitiesHeader";
import { CommunityCard } from "@/components/app/communities/CommunityCard";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communities, communityPicks, type Community } from "@/data/demo";
import { countActiveFilters, filterCommunities } from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";

interface Row {
  community: Community;
  reason?: string;
}

const reasonFor = (id: string) => communityPicks.find((pick) => pick.communityId === id)?.reason;

const picks: Row[] = communityPicks.flatMap((pick) => {
  const community = communities.find((c) => c.id === pick.communityId);
  return community ? [{ community, reason: pick.reason }] : [];
});

function NoResults() {
  const colors = useThemeColors();
  return (
    <View className="items-center rounded-[20px] border-[1px] bg-low-card px-5 py-8" style={{ borderColor: colors.lowOutline }}>
      <Text className="text-center font-jakarta-semibold text-[16px] leading-[22px] text-ink">No communities match</Text>
      <Text className="mt-1 text-center font-jakarta text-[14px] leading-[20px]" style={{ color: colors.lowMuted }}>
        Try a different search or remove some filters.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={communitySearch.clear}
        className="mt-5 min-h-[44px] items-center justify-center rounded-[14px] bg-ink px-5 active:opacity-80"
      >
        <Text className="font-jakarta-semibold text-[14px] leading-[20px] text-low-card">Clear search and filters</Text>
      </Pressable>
    </View>
  );
}

export default function CommunitiesScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const { query, filters } = useCommunitySearch();
  // Without a search or a filter the page shows the member's picks; with one it searches every community.
  const searching = query.trim() !== "" || countActiveFilters(filters) > 0;
  const rows: Row[] = searching
    ? filterCommunities(communities, query, filters).map((community) => ({ community, reason: reasonFor(community.id) }))
    : picks;
  // iOS native tabs inset the scroll view themselves.
  const top = Platform.OS === "ios" ? 0 : insets.top;
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
    <FlatList
      className="flex-1 bg-low-background"
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      data={rows}
      keyExtractor={(item) => item.community.id}
      ListHeaderComponent={<CommunitiesHeader results={searching ? rows.length : undefined} />}
      // The suggestions under the search box hang out of the header, over the first cards.
      ListHeaderComponentStyle={{ zIndex: 1 }}
      ListEmptyComponent={<NoResults />}
      renderItem={({ item }) => <CommunityCard community={item.community} reason={item.reason} />}
      contentContainerStyle={{
        ...readable,
        paddingTop: top + 13,
        paddingBottom: clearance + 20,
        paddingHorizontal: COMMUNITIES_MARGIN,
        gap: 20,
      }}
    />
    </KeyboardAvoidingView>
  );
}
