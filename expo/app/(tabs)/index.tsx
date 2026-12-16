import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PageEnding } from "@/components/app/PageEnding";
import { CardIcon } from "@/components/app/communities/CardIcon";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { ExchangeStudentsCard } from "@/components/app/explore/ExchangeStudentsCard";
import { EstablishedCard } from "@/components/app/explore/EstablishedCard";
import { PathwayTiles } from "@/components/app/explore/PathwayTiles";
import { PlanFeedCard } from "@/components/app/plans/PlanFeedCard";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communities, currentMemberId, exploreExchange, exploreInterests, explorePathways, members, exploreSpotlight, exploreStartIds, plans } from "@/data/demo";
import { suggestPlans } from "@/lib/explore";
import { type Banner, banner, mapSoon, savedSoon } from "@/lib/banner";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { exploreEnding } from "@/lib/pageEndings";
import { usePlanParticipation } from "@/lib/planParticipation";
import { attendees } from "@/lib/planDetail";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

const community = (id: string) => communities.find((c) => c.id === id);

/** A group of cards with its heading and the one line that says why it is here. */
function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  const colors = useThemeColors();
  return <View className="gap-3">
    <View className="gap-1">
      <Text accessibilityRole="header" className={cn(type.sectionHeading, "text-ink")}>{title}</Text>
      {note === undefined ? null : <Text className={type.supporting} style={{ color: colors.lowMuted }}>{note}</Text>}
    </View>
    {children}
  </View>;
}

/** A quiet round button at the top of the page. What it opens is not built yet, so it only says so. */
function TopButton({ label, soon, testID, children }: { label: string; soon: Banner; testID: string; children: React.ReactNode }) {
  // A bare 24pt icon like the other page headers; the touch area reaches 44pt through hitSlop.
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={`${label}, coming soon`} hitSlop={10}
    onPress={() => { tick(); banner.show(soon); }} className="active:opacity-60">
    {children}
  </Pressable>;
}

/** Explore: a short, personal selection that helps someone new to Aarhus decide what to do and where to join. */
export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colors = useThemeColors();
  const clearance = useTabBarClearance();
  const state = usePlanParticipation();
  // iOS native tabs inset the scroll view themselves.
  const top = Platform.OS === "ios" ? 0 : insets.top;
  const starts = exploreStartIds.flatMap((id) => community(id) ?? []);
  // A plan the reader joins here or elsewhere stops being a suggestion.
  const open = plans.map((plan) => ({ ...plan, attendeeIds: attendees(plan, currentMemberId, state) }));
  const suggestions = suggestPlans(open, exploreInterests, { memberId: currentMemberId, now: Date.now() });
  return (
    <ScrollView
      testID="explore-page"
      style={{ flex: 1, backgroundColor: colors.lowBackground }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ ...readable, paddingTop: top + 13, paddingBottom: clearance + 20, paddingHorizontal: 18, gap: 32 }}
    >
      {/* 24pt to the first section, as under the Communities header; the sections keep 32pt between them. */}
      <View className="-mb-2">
        <View className="flex-row items-center justify-between">
          <Text accessibilityRole="header" className={cn(type.pageTitle, "flex-1 text-ink")}>Explore Aarhus</Text>
          {/* The same plain icons, size and spacing as the Communities and Plans headers. */}
          <View className="flex-row items-center gap-3 pl-3">
            <TopButton testID="explore-saved" label="Saved" soon={savedSoon}><FigmaIcon name="savedCommunities" width={24} /></TopButton>
            <TopButton testID="explore-map" label="Map of Aarhus" soon={mapSoon}><CardIcon name="map" size={24} /></TopButton>
          </View>
        </View>
        {/* More air under the title, and kept clear of the icons so the line never runs under them. */}
        <Text className={cn(type.supporting, "mt-[10px] pr-[72px]")} style={{ color: colors.lowMuted }}>Discover people, plans, and communities that make this city feel like yours.</Text>
      </View>
      <Section title="What would you like to explore?"><PathwayTiles pathways={explorePathways} /></Section>
      <ExchangeStudentsCard exchange={exploreExchange} faces={exploreExchange.memberIds.flatMap((id) => members.find((m) => m.id === id) ?? [])} />
      {starts.length > 0 ? <Section title="A good place to start" note="Welcoming communities for people new to Aarhus.">
        <View testID="explore-communities" className="gap-5">
          {starts.map((item) => item.id === exploreSpotlight.communityId
            ? <EstablishedCard key={item.id} community={item} reason={exploreSpotlight.reason} spotlighted />
            : <EstablishedCard key={item.id} community={item} />)}
        </View>
      </Section> : null}
      {suggestions.length > 0 ? <Section title="No plans? You might like these" note="Small first steps, each one close to something you like.">
        <View testID="explore-plans" className="gap-5">
          {suggestions.map(({ plan, reason }) => <PlanFeedCard key={plan.id} plan={plans.find((p) => p.id === plan.id) ?? plan} reason={reason} />)}
        </View>
      </Section> : null}
      <PageEnding icon="star" ending={exploreEnding} onButton={() => router.navigate("/plans")} onSecondButton={() => router.navigate("/communities")} />
    </ScrollView>
  );
}
