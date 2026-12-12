import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PageEnding } from "@/components/app/PageEnding";
import { CommunitiesHeader, COMMUNITIES_MARGIN } from "@/components/app/communities/CommunitiesHeader";
import { CommunityCard } from "@/components/app/communities/CommunityCard";
import type { CommunitiesView } from "@/components/app/communities/ViewToggle";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communityPicks, discoverCommunities, myCommunities, type Community } from "@/data/demo";
import { picksFirst } from "@/lib/communityCards";
import { countActiveFilters, filterCommunities, relaxations } from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { communitiesEnding } from "@/lib/pageEndings";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { topicUsage } from "@/lib/topicUsage";

interface Row {
  community: Community;
  reason?: string;
}

const reasonFor = (id: string) => communityPicks.find((pick) => pick.communityId === id)?.reason;

// With nothing applied the page lists every community, the member's picks first with their reason.
const everyone: Row[] = picksFirst(discoverCommunities, communityPicks.map((pick) => pick.communityId)).map((community) => ({
  community,
  reason: reasonFor(community.id),
}));

function NoResults() {
  const colors = useThemeColors();
  const { query, filters } = useCommunitySearch();
  const text = query.trim();
  // Single changes that bring communities back, with how many each one shows.
  const ways = relaxations(discoverCommunities, query, filters);
  return (
    <View className="items-center rounded-[20px] border-[1px] bg-low-card px-5 py-8" style={{ borderColor: colors.lowOutline }}>
      <Text className={cn(type.cardTitle, "text-center text-ink")}>
        {text === "" ? "No communities match" : `No communities match “${text}”`}
      </Text>
      <Text className={cn(type.supporting, "mt-1 text-center")} style={{ color: colors.lowMuted }}>
        {ways.length > 0 ? "One change would bring some back:" : "Try a different search or remove some filters."}
      </Text>
      {ways.length > 0 ? (
        <View className="mt-4 gap-2 self-stretch">
          {ways.map((way) => (
            <Pressable
              key={way.id}
              accessibilityRole="button"
              accessibilityLabel={`${way.label}, shows ${way.count}`}
              onPress={() => {
                communitySearch.setQuery(way.query);
                communitySearch.setFilters(way.filters);
              }}
              className="min-h-[44px] flex-row items-center justify-between gap-3 rounded-[14px] border-[1px] px-4 py-2 active:opacity-70"
              style={{ borderColor: colors.lowOutline }}
            >
              <Text className={cn(type.chip, "flex-1 text-ink")}>{way.label}</Text>
              <Text className={type.meta} style={{ color: colors.lowMuted }}>
                {way.count === 1 ? "shows 1" : `shows ${way.count}`}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={communitySearch.clear}
        className="mt-5 min-h-[48px] items-center justify-center rounded-[14px] bg-ink px-5 active:opacity-80"
      >
        <Text className={cn(type.action, "text-low-card")}>Clear search and filters</Text>
      </Pressable>
    </View>
  );
}

const joinedRows: Row[] = myCommunities.map((community) => ({ community }));

function NoneJoined({ onDiscover }: { onDiscover: () => void }) {
  const colors = useThemeColors();
  return (
    <View className="items-center rounded-[20px] border-[1px] bg-low-card px-5 py-8" style={{ borderColor: colors.lowOutline }}>
      <Text className={cn(type.cardTitle, "text-center text-ink")}>No communities yet</Text>
      <Text className={cn(type.supporting, "mt-1 text-center")} style={{ color: colors.lowMuted }}>
        Communities you join will be kept here.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onDiscover}
        className="mt-5 min-h-[48px] items-center justify-center rounded-[14px] bg-ink px-5 active:opacity-80"
      >
        <Text className={cn(type.action, "text-low-card")}>Discover communities</Text>
      </Pressable>
    </View>
  );
}

export default function CommunitiesScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const { query, filters } = useCommunitySearch();
  const [view, setView] = useState<CommunitiesView>("discover");
  const mine = view === "mine";
  // Each time the page comes into view the quick topics are put back in order of use; never while they are being tapped.
  useFocusEffect(useCallback(() => topicUsage.refresh(communitySearch.get().filters.areas), []));
  // Without a search or a filter the page lists every community, picks first; with one it narrows them.
  const searching = query.trim() !== "" || countActiveFilters(filters) > 0;
  // Discover never lists a community the member already belongs to; those are under My communities.
  const rows: Row[] = mine
    ? joinedRows
    : searching
    ? filterCommunities(discoverCommunities, query, filters).map((community) => ({ community, reason: reasonFor(community.id) }))
    : everyone;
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
      ListHeaderComponent={<CommunitiesHeader results={searching && !mine ? rows.length : undefined} view={view} onView={setView} joined={myCommunities.length} />}
      // The suggestions under the search box hang out of the header, over the first cards.
      ListHeaderComponentStyle={{ zIndex: 1 }}
      ListEmptyComponent={mine ? <NoneJoined onDiscover={() => setView("discover")} /> : <NoResults />}
      // The sign-off follows the last card; an empty list has its own message instead.
      ListFooterComponent={rows.length > 0 ? <PageEnding icon="discovery" ending={communitiesEnding({ mine, searching })} onAltLink={() => router.navigate("/plans")} /> : undefined}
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
