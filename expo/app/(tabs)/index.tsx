import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PageEnding } from "@/components/app/PageEnding";
import { CardIcon } from "@/components/app/communities/CardIcon";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { Pill } from "@/components/app/communities/Pill";
import { EstablishedCard } from "@/components/app/explore/EstablishedCard";
import { PlanFeedCard } from "@/components/app/plans/PlanFeedCard";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communities, currentMemberId, exploreInterests, exploreSpotlight, exploreStartIds, plans } from "@/data/demo";
import { suggestPlans } from "@/lib/explore";
import { type Banner, banner, interestsSoon, mapSoon, savedSoon } from "@/lib/banner";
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
function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  const colors = useThemeColors();
  return <View className="gap-3">
    <View className="gap-1">
      <Text accessibilityRole="header" className={cn(type.sectionHeading, "text-ink")}>{title}</Text>
      <Text className={type.supporting} style={{ color: colors.lowMuted }}>{note}</Text>
    </View>
    {children}
  </View>;
}

/** A quiet round button at the top of the page. What it opens is not built yet, so it only says so. */
function TopButton({ label, soon, testID, children }: { label: string; soon: Banner; testID: string; children: React.ReactNode }) {
  const colors = useThemeColors();
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={`${label}, coming soon`}
    onPress={() => { tick(); banner.show(soon); }}
    className="h-[44px] w-[44px] items-center justify-center rounded-full border-[1px] bg-low-card active:opacity-70" style={{ borderColor: colors.lowOutline }}>
    {children}
  </Pressable>;
}

/** Explore: a short, personal selection that helps someone new to Aarhus decide what to do and where to join. */
export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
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
      contentContainerStyle={{ ...readable, paddingTop: top + 13, paddingBottom: clearance + 20, paddingHorizontal: 20, gap: 32 }}
    >
      <View className="gap-3">
        <View className="flex-row items-start gap-3">
          <View className="flex-1 gap-1">
            <Text accessibilityRole="header" className={cn(type.pageTitle, "text-ink")}>Explore Aarhus</Text>
            <Text className={type.supporting} style={{ color: colors.lowMuted }}>Picked for your first weeks in the city, from what you told us you like.</Text>
          </View>
          <View className="flex-row gap-2">
            <TopButton testID="explore-saved" label="Saved" soon={savedSoon}><FigmaIcon name="saved" width={20} /></TopButton>
            <TopButton testID="explore-map" label="Map of Aarhus" soon={mapSoon}><CardIcon name="map" size={20} /></TopButton>
          </View>
        </View>
        <View testID="explore-interests" className="flex-row flex-wrap items-center gap-2">
          {exploreInterests.map((interest) => <Pill key={interest.label} label={interest.label} />)}
          <Pill label="Open to something new" tone="outline" />
          <Pressable testID="explore-edit-interests" accessibilityRole="button" accessibilityLabel="Edit your interests, coming soon"
            onPress={() => { tick(); banner.show(interestsSoon); }} className="min-h-[44px] min-w-[44px] flex-row items-center gap-1 px-1 active:opacity-70">
            <FigmaIcon name="edit" width={16} tone="selected" />
            <Text className={type.badge} style={{ color: colors.lowSelectedText }}>Edit</Text>
          </Pressable>
        </View>
      </View>
      {starts.length > 0 ? <Section title="A good place to start" note="Communities many newcomers begin with, each run by someone you can ask.">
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
      <PageEnding icon="star" ending={exploreEnding} />
    </ScrollView>
  );
}
