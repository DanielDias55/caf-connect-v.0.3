import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardIcon, type CardIconName } from "@/components/app/communities/CardIcon";
import { CardMedia } from "@/components/app/communities/CardMedia";
import { JoinButton, SaveButton, ShareButton } from "@/components/app/communities/CommunityActions";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { Fact } from "@/components/app/communities/Fact";
import { Pill } from "@/components/app/communities/Pill";
import { Avatar } from "@/components/app/community-detail/Avatar";
import { PlanCard } from "@/components/app/community-detail/PlanCard";
import { ActivityPost, Heading, LoopCard, MembersCard, Quiet } from "@/components/app/community-detail/Sections";
import { useToast } from "@/components/ui/Toast";
import { usePostView } from "@/lib/activityViews";
import { communities, currentMemberId, members, plans, posts } from "@/data/demo";
import { cardBadges, locationLabel } from "@/lib/communityCards";
import { firstName, hasMemberOnlyPosts, joinStatus, latestPost, offersNotices, planCardWidth, planPreview, splitPlans, welcomesFirstTimers } from "@/lib/communityDetail";
import { useCommunityMembership } from "@/lib/communityMembership";
import { readable } from "@/lib/layout";
import { useStatusBarTone } from "@/lib/statusBarTone";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

const MARGIN = 18;
// Height of the row that holds Back, below the status bar.
const BAR = 60;
// Height of the Join and Save bar at the bottom, above the bottom inset.
const JOIN_BAR = 76;

/** A round control over the photo; fixed paper and charcoal, because the photo stays bright in dark appearance. */
function RoundButton({ icon, label, onPress, testID }: { icon: CardIconName; label: string; onPress: () => void; testID: string }) {
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    className="h-[44px] w-[44px] items-center justify-center rounded-full border-[1px] border-charcoal/10 bg-paper active:opacity-70">
    <CardIcon name={icon} size={22} onPhoto />
  </Pressable>;
}

export default function CommunityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const toast = useToast();
  const participation = useCommunityMembership();
  const [period, setPeriod] = useState<"upcoming" | "past">("upcoming");
  // Where the Join, Save and Share buttons end, and whether they have scrolled out of view.
  const [introEnd, setIntroEnd] = useState(Number.POSITIVE_INFINITY);
  const [passed, setPassed] = useState(false);
  // Whether the photo has scrolled up behind Back, so Back needs a surface of its own.
  const [photoEnd, setPhotoEnd] = useState(Number.POSITIVE_INFINITY);
  const [pastPhoto, setPastPhoto] = useState(false);
  const [plansWidth, setPlansWidth] = useState(0);
  const community = communities.find((c) => c.id === id);
  const status = community ? joinStatus(community, currentMemberId, participation) : "none";
  const member = status === "member";
  const post = community ? latestPost(posts, community.id, member) : undefined;
  // Members have nothing left to request, so the bar is for people who can still join.
  const bar = !member && passed;
  // A post is viewed once all of it has stayed between the bar holding Back and the Join bar (or the screen's end).
  const { height: screenHeight } = useWindowDimensions();
  const postView = usePostView(post?.id, { top: insets.top + BAR, bottom: screenHeight - (bar ? JOIN_BAR + insets.bottom : 0) });
  const back = () => (router.canGoBack() ? router.back() : router.replace("/communities"));

  // Light status text while the photo is under it; the usual tone once the page surface takes over.
  useStatusBarTone(community && !pastPhoto ? "onPhoto" : "auto");

  // Back follows the reader down the page; Report stays on the photo and scrolls away with it.
  const topBar = <View pointerEvents="box-none" className="absolute left-0 right-0 top-0">
    {pastPhoto ? <Animated.View testID="detail-bar" entering={FadeIn.duration(150)} exiting={FadeOut.duration(150)} pointerEvents="none"
      style={{ position: "absolute", left: 0, right: 0, top: 0, borderBottomWidth: 1, height: insets.top + BAR, backgroundColor: colors.lowBackground, borderColor: colors.lowOutline }} /> : null}
    <View pointerEvents="box-none" className="flex-row" style={{ paddingTop: insets.top + 8, paddingHorizontal: MARGIN }}>
      <RoundButton testID="detail-back" icon="back" label="Back to communities" onPress={back} />
    </View>
  </View>;

  if (!community) {
    return <View className="flex-1 items-center justify-center bg-low-background px-6">
      <Text className={cn(type.cardTitle, "text-center text-ink")}>This community isn’t available</Text>
      <Pressable accessibilityRole="button" onPress={back} className="mt-5 min-h-[48px] items-center justify-center rounded-[14px] bg-ink px-5 active:opacity-80">
        <Text className={cn(type.action, "text-low-card")}>Back to communities</Text>
      </Pressable>
    </View>;
  }

  const location = locationLabel(community.neighbourhood, member);
  const badges = cardBadges(community.badges, community.atmosphere, member);
  const organiser = members.find((m) => m.id === community.organiserId);
  const { upcoming, past } = splitPlans(plans, community.id, Date.now());
  const { shown: shownPlans, more: morePlans } = planPreview(period === "upcoming" ? upcoming : past);
  const planWidth = planCardWidth(shownPlans.length, plansWidth - MARGIN * 2);

  return <View className="flex-1 bg-low-background">
    <ScrollView contentInsetAdjustmentBehavior="never" showsVerticalScrollIndicator={false} scrollEventThrottle={16}
      onScroll={({ nativeEvent }) => {
        setPassed(nativeEvent.contentOffset.y > introEnd - insets.top - BAR);
        setPastPhoto(nativeEvent.contentOffset.y > photoEnd - insets.top - BAR);
        postView.check();
      }}
      contentContainerStyle={{ ...readable, paddingBottom: insets.bottom + 24 + (member ? 0 : JOIN_BAR) }}>
      <View className="bg-low-media" style={{ aspectRatio: 1 }} onLayout={({ nativeEvent }) => setPhotoEnd(nativeEvent.layout.height)}>
        <CardMedia community={community} />
        {/* A fade so the status bar and the two round buttons stay clear on a bright photo. */}
        <LinearGradient pointerEvents="none" colors={[colors.photoScrim, colors.photoScrimClear]} style={{ position: "absolute", left: 0, right: 0, top: 0, height: insets.top + BAR }} />
        <View className="absolute" style={{ top: insets.top + 8, right: MARGIN }}>
          <RoundButton testID="detail-report" icon="flag" label={`Report ${community.name}`}
            onPress={() => toast.show({ message: "Report sent. Thank you for telling us.", action: { label: "Undo", onPress: () => {} } })} />
        </View>
      </View>

      <View onLayout={({ nativeEvent }) => setIntroEnd(nativeEvent.layout.y + nativeEvent.layout.height)} style={{ paddingHorizontal: MARGIN }} className="pt-4">
        {/* The organiser sits beside the labels and the name together, centred on the pair. */}
        <View className="flex-row items-center gap-3">
          <View className="flex-1 gap-3">
            <View className="flex-row flex-wrap gap-2">
              {badges.map((badge) => <Pill key={badge} label={badge} tone={badge === "New!" || badge === "Member" ? "accent" : "tag"} />)}
              {status === "requested" ? <Pill label="Request pending" tone="accent" /> : null}
            </View>
            <Text accessibilityRole="header" className={cn(type.pageTitle, "text-ink")}>{community.name}</Text>
          </View>
          {organiser ? <View accessible accessibilityLabel={`Organised by ${firstName(organiser.name)}`} className="items-center gap-1">
            <Avatar name={organiser.name} photo={organiser.photo} />
            <Text className={type.badge} style={{ color: colors.lowBody }}>{firstName(organiser.name)}</Text>
          </View> : null}
        </View>
        <View className="mt-3 flex-row flex-wrap gap-2">
          <Fact icon="members" label={`${community.memberCount} members`} />
          <Fact icon="location" label={location} describe={member ? `Location: ${location}` : "Location hidden until accepted"} />
          {community.audience ? <Fact icon="person" label={community.audience} /> : null}
        </View>
        <Text className={cn(type.body, "mt-4")} style={{ color: colors.lowBody }}>{community.about}</Text>
        {welcomesFirstTimers(community.atmosphere) ? <View testID="first-timer" className="mt-3 flex-row items-center gap-2 rounded-[12px] bg-brand/10 px-3 py-2">
          <FigmaIcon name="discovery" width={20} tone="brand" />
          <Text className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>First time? Coming on your own is welcome here.</Text>
        </View> : null}
        <View className="mt-3 flex-row flex-wrap gap-2">
          {community.tags.map((tag) => <Pill key={tag} label={tag} />)}
        </View>
        <View className="mt-5 flex-row"><JoinButton testID="join-main" community={community} /></View>
        <View className="mt-2 flex-row gap-2">
          <SaveButton testID="save-main" community={community} />
          <ShareButton testID="share-main" community={community} />
        </View>
      </View>

      <View style={{ paddingHorizontal: MARGIN }} className="mt-8">
        <Heading title="Plans" link={morePlans > 0 ? `View all (${shownPlans.length + morePlans})` : undefined} />
        <View accessibilityRole="tablist" className="mt-2 flex-row gap-2">
          {(["upcoming", "past"] as const).map((option) => {
            const selected = option === period;
            return <Pressable key={option} testID={`plans-${option}`} accessibilityRole="tab" aria-selected={selected} accessibilityState={{ selected }}
              onPress={() => setPeriod(option)} className="min-h-[44px] items-center justify-center rounded-full border-[1px] px-4 active:opacity-80"
              style={{ backgroundColor: selected ? colors.lowSelected : colors.lowChip, borderColor: selected ? colors.lowSelectedOutline : colors.lowChip }}>
              <Text className={type.chip} style={{ color: selected ? colors.lowSelectedText : colors.lowBody }}>{option === "upcoming" ? "Upcoming" : "Past"}</Text>
            </Pressable>;
          })}
        </View>
      </View>
      {shownPlans.length === 0
        ? <View style={{ paddingHorizontal: MARGIN }} className="mt-3"><Quiet testID="plans-empty" text={period === "upcoming" ? "No upcoming plans yet. New ones will appear here." : "No past plans yet."} /></View>
        : <View className="mt-3" onLayout={({ nativeEvent }) => setPlansWidth(nativeEvent.layout.width)}>
          {/* Cards wait for the measured width; side by side they stretch to the tallest. */}
          {plansWidth === 0 ? null : <ScrollView horizontal testID="plans-row" showsHorizontalScrollIndicator={false} scrollEnabled={shownPlans.length > 1}
            snapToInterval={planWidth + 12} decelerationRate="fast" contentContainerStyle={{ paddingHorizontal: MARGIN, gap: 12 }}>
            {shownPlans.map((plan) => <PlanCard key={plan.id} plan={plan} past={period === "past"} width={planWidth} />)}
          </ScrollView>}
        </View>}

      <View style={{ paddingHorizontal: MARGIN }}>
        {offersNotices(status, participation.saved.includes(community.id)) ? <View className="mt-4"><LoopCard community={community} /></View> : null}

        <View className="mt-8"><Heading title="Members" link="View all" /></View>
        <View className="mt-3"><MembersCard community={community} status={status} /></View>

        <View className="mt-8"><Heading title="Activity" link="View all" /></View>
        <View className="mt-3">
          {post ? <View ref={postView.ref} collapsable={false} onLayout={postView.check}><ActivityPost post={post} /></View> : <Quiet testID="activity-empty"
            text={hasMemberOnlyPosts(posts, community.id, member) ? "Posts here are shared with members only." : "No activity yet. Announcements will appear here."} />}
        </View>
      </View>
    </ScrollView>

    {topBar}

    {bar ? <Animated.View testID="join-bar" entering={SlideInDown} exiting={SlideOutDown} className="absolute bottom-0 left-0 right-0 border-t-[1px]"
      style={{ backgroundColor: colors.tabBar, borderColor: colors.lowOutline, paddingTop: 12, paddingBottom: insets.bottom + 12, paddingHorizontal: MARGIN }}>
      <View className="flex-row gap-2" style={readable}>
        <JoinButton testID="join-bar-button" community={community} />
        <SaveButton testID="save-bar-button" community={community} compact />
      </View>
    </Animated.View> : null}
  </View>;
}
