import { Image } from "expo-image";
import type { ReactNode } from "react";
import { FlatList, Switch, Text, View } from "react-native";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { Pill } from "@/components/app/communities/Pill";
import { type Community, type CommunityPost, type Member, members, type Plan } from "@/data/demo";
import { firstName, type JoinStatus, relativeDay } from "@/lib/communityDetail";
import { communityMembership, useCommunityMembership } from "@/lib/communityMembership";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";

const person = (id: string): Member | undefined => members.find((m) => m.id === id);

/** A section heading with its trailing "View all", which stays a plain label until that page is designed. */
export function Heading({ title, link }: { title: string; link?: string }) {
  return <View className="flex-row items-center justify-between gap-2">
    <Text accessibilityRole="header" className={cn(type.sectionHeading, "flex-1 text-ink")}>{title}</Text>
    {link === undefined ? null : <Text className={cn(type.chip, "text-brand-deep underline")}>{link}</Text>}
  </View>;
}

function Surface({ children, className, testID }: { children: ReactNode; className?: string; testID?: string }) {
  const colors = useThemeColors();
  return <View testID={testID} className={cn("rounded-[16px] border-[1px] bg-low-card", className)} style={{ borderColor: colors.lowOutline }}>{children}</View>;
}

/** A short message where a section has nothing to show yet. */
export function Quiet({ text, testID }: { text: string; testID?: string }) {
  const colors = useThemeColors();
  return <Surface testID={testID} className="px-4 py-5">
    <Text className={cn(type.supporting, "text-center")} style={{ color: colors.lowMuted }}>{text}</Text>
  </Surface>;
}

/** One plan in the sideways row: what, when, who is coming, its photo and its labels. Not tappable until plan pages exist. */
export function PlanCard({ plan, past }: { plan: Plan; past: boolean }) {
  const colors = useThemeColors();
  const start = new Date(plan.startsAt);
  const date = start.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const time = start.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const going = plan.attendeeIds.length;
  const shown = plan.attendeeIds.slice(0, 3).flatMap((id) => person(id) ?? []);
  return <Surface testID={`plan-${plan.id}`} className="w-[280px] overflow-hidden">
    <View className="flex-row gap-3 p-3">
      <View className="flex-1 gap-[2px]">
        <Text numberOfLines={2} className={cn(type.supportingStrong, "text-ink")}>{plan.title}</Text>
        <Text className={type.meta} style={{ color: colors.lowMuted }}>{date} · {time}</Text>
      </View>
      <View className="items-end gap-1">
        <Text className={type.badge} style={{ color: colors.lowMuted }}>{going} {past ? "attended" : "attending"}</Text>
        <View className="flex-row items-center">
          {shown.map((m, i) => <View key={m.id} className={i === 0 ? "" : "-ml-2"}><Avatar name={m.name} photo={m.photo} size={24} /></View>)}
          {going > shown.length ? <Text className={cn(type.badge, "ml-1")} style={{ color: colors.lowMuted }}>+{going - shown.length}</Text> : null}
        </View>
      </View>
    </View>
    <View className="bg-low-media" style={{ aspectRatio: 16 / 10 }}>
      {plan.photo === undefined
        ? <View className="flex-1 items-center justify-center"><CardIcon name="calendar" size={32} tone="muted" /></View>
        : <Image source={plan.photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel={`Photo for ${plan.title}`} />}
    </View>
    <View className="flex-row flex-wrap gap-2 p-3">
      {plan.recurring ? <View className="min-h-[28px] flex-row items-center gap-1 rounded-[10px] px-3" style={{ backgroundColor: colors.lowChip }}>
        <CardIcon name="repeat" size={14} tone="muted" />
        <Text className={type.badge} style={{ color: colors.lowBody }}>Recurring</Text>
      </View> : null}
      {plan.interests.map((interest) => <Pill key={interest} label={interest} />)}
    </View>
  </Surface>;
}

/** The switch for a notice whenever this community posts a new plan. Demo only: no notice is sent yet. */
export function LoopCard({ community }: { community: Community }) {
  const colors = useThemeColors();
  const on = useCommunityMembership().notified.includes(community.id);
  return <Surface className="flex-row items-center gap-3 p-4">
    <View className="h-[44px] w-[44px] items-center justify-center rounded-full" style={{ backgroundColor: colors.lowChip }}>
      <CardIcon name="bell" size={22} />
    </View>
    <View className="flex-1 gap-[2px]">
      <Text className={cn(type.supportingStrong, "text-ink")}>Stay in the loop</Text>
      <Text className={type.meta} style={{ color: colors.lowMuted }}>Get notified whenever a new plan is posted.</Text>
    </View>
    <Switch testID="loop-switch" accessibilityLabel="Notify me about new plans" value={on}
      onValueChange={() => communityMembership.toggleNotified(community.id)}
      trackColor={{ false: colors.lowOutline, true: colors.lowSelectedOutline }} thumbColor={colors.lowCard} />
  </Surface>;
}

/** Who is in the community: a sideways row of people, the total, and what joining unlocks. */
export function MembersCard({ community, status }: { community: Community; status: JoinStatus }) {
  const colors = useThemeColors();
  const people = (community.memberIds ?? []).flatMap((id) => person(id) ?? []);
  return <Surface testID="members-card" className="py-4">
    <FlatList horizontal data={people} keyExtractor={(m) => m.id} showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
      renderItem={({ item }) => <View className="w-[56px] items-center gap-1">
        <Avatar name={item.name} photo={item.photo} size={48} />
        <Text numberOfLines={1} className={type.badge} style={{ color: colors.lowBody }}>{firstName(item.name)}</Text>
      </View>} />
    <Text className={cn(type.supportingStrong, "mt-3 text-center text-ink")}>{community.memberCount} members</Text>
    {status === "member" ? null : <View className="mt-1 flex-row items-center justify-center gap-2 px-4">
      <CardIcon name="info" size={16} tone="muted" />
      <Text className={type.meta} style={{ color: colors.lowMuted }}>
        {status === "requested" ? "The chat unlocks once you’re accepted" : "Join the community to unlock the chat"}
      </Text>
    </View>}
  </Surface>;
}

/** The latest post: who shared it, its photo and label, the words and the day. Its menu waits for a later page. */
export function ActivityPost({ post }: { post: CommunityPost }) {
  const colors = useThemeColors();
  const author = person(post.authorId);
  return <View testID={`post-${post.id}`}>
    <View className="flex-row items-center gap-3">
      <Avatar name={author?.name ?? "Member"} photo={author?.photo} />
      <View className="flex-1">
        <Text className={cn(type.supportingStrong, "text-ink")}>{author ? firstName(author.name) : "Member"}</Text>
        <Text className={type.meta} style={{ color: colors.lowMuted }}>{post.kind === "announcement" ? "New announcement" : "Member post"}</Text>
      </View>
      <View className="h-[44px] w-[44px] items-center justify-center"><CardIcon name="more" size={22} /></View>
    </View>
    {post.photo === undefined ? null : <View className="mt-3 overflow-hidden rounded-[16px] border-[1px] bg-low-media" style={{ aspectRatio: 4 / 3, borderColor: colors.lowOutline }}>
      <Image source={post.photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel="Photo shared with the post" />
      {post.tag === undefined ? null : <View className="absolute left-3 top-3"><Pill label={post.tag} tone="badge" /></View>}
    </View>}
    <View className="mt-3 flex-row items-end gap-3">
      <Text className={cn(type.body, "flex-1 text-ink")}>{post.text}</Text>
      <Text className={type.meta} style={{ color: colors.lowMuted }}>{relativeDay(post.postedAt, new Date())}</Text>
    </View>
  </View>;
}
