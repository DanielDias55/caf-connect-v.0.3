import { Platform, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PageEnding } from "@/components/app/PageEnding";
import { Pill } from "@/components/app/communities/Pill";
import { EstablishedCard } from "@/components/app/explore/EstablishedCard";
import { PlanFeedCard } from "@/components/app/plans/PlanFeedCard";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { communities, currentMemberId, exploreInterests, exploreNew, exploreSpotlight, plans } from "@/data/demo";
import { suggestPlans } from "@/lib/explore";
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

/** Explore: a short, personal selection that helps someone new to Aarhus decide what to do and where to join. */
export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const clearance = useTabBarClearance();
  const state = usePlanParticipation();
  // iOS native tabs inset the scroll view themselves.
  const top = Platform.OS === "ios" ? 0 : insets.top;
  const spotlight = community(exploreSpotlight.communityId);
  const fresh = community(exploreNew.communityId);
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
        <View className="gap-1">
          <Text accessibilityRole="header" className={cn(type.pageTitle, "text-ink")}>Explore</Text>
          <Text className={type.supporting} style={{ color: colors.lowMuted }}>Picked for your first weeks in Aarhus, from what you told us you like.</Text>
        </View>
        <View testID="explore-interests" accessible accessibilityLabel={`Your interests: ${exploreInterests.map((i) => i.label).join(", ")}, and open to something new`} className="flex-row flex-wrap gap-2">
          {exploreInterests.map((interest) => <Pill key={interest.label} label={interest.label} />)}
          <Pill label="Open to something new" tone="outline" />
        </View>
      </View>
      {spotlight ? <Section title="A good place to start" note="Many newcomers who want to volunteer begin here.">
        <EstablishedCard community={spotlight} reason={exploreSpotlight.reason} spotlighted />
      </Section> : null}
      {suggestions.length > 0 ? <Section title="No plans? You might like these" note="Small first steps, each one close to something you like.">
        <View testID="explore-plans" className="gap-5">
          {suggestions.map(({ plan, reason }) => <PlanFeedCard key={plan.id} plan={plans.find((p) => p.id === plan.id) ?? plan} reason={reason} />)}
        </View>
      </Section> : null}
      {fresh ? <Section title="Something new to try" note="Not on your list, but an easy way to get to know the city.">
        <EstablishedCard community={fresh} reason={exploreNew.reason} />
      </Section> : null}
      <PageEnding icon="star" ending={exploreEnding} />
    </ScrollView>
  );
}
