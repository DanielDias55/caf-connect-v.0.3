import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { Pill } from "@/components/app/communities/Pill";
import { Avatar } from "@/components/app/community-detail/Avatar";
import { currentMemberId, friendIds, type Plan } from "@/data/demo";
import { attendeeStack, firstName } from "@/lib/communityDetail";
import { costLabel, dateParts, friendsLabel, spotsLabel, timeOfDay } from "@/lib/planCards";
import { communityOf, person } from "@/lib/planData";
import { attendees, planStatus } from "@/lib/planDetail";
import { friendsGoingCount } from "@/lib/planFilters";
import { usePlanParticipation } from "@/lib/planParticipation";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/** The day as a block: the left edge of a card that has no picture, so the date leads instead of an empty picture area. */
export function DateBlock({ iso }: { iso: string }) {
  const colors = useThemeColors();
  const { weekday, day, month } = dateParts(iso);
  return <View testID="date-block" accessible accessibilityLabel={`${weekday} ${day} ${month}`} className="min-h-[84px] w-[64px] items-center justify-center self-start rounded-[14px] py-2"
    style={{ backgroundColor: colors.lowChip }}>
    <Text className={type.badge} style={{ color: colors.lowBody }}>{weekday}</Text>
    <Text className="font-jakarta-semibold text-[26px] leading-[32px] text-ink">{day}</Text>
    <Text className={type.badge} style={{ color: colors.lowBody }}>{month}</Text>
  </View>;
}

/** Up to four people who are going, overlapping, with a plus when more are coming. */
export function AttendeeStack({ ids }: { ids: readonly string[] }) {
  const colors = useThemeColors();
  const stack = attendeeStack(ids);
  const shown = stack.shown.flatMap((id) => person(id) ?? []);
  if (shown.length === 0) return null;
  return <View className="flex-row items-center" accessible accessibilityLabel={`${ids.length} going`}>
    {shown.map((m, i) => <View key={m.id} style={{ marginLeft: i === 0 ? 0 : -8 }}><Avatar name={m.name} photo={m.photo} size={28} /></View>)}
    {stack.more ? <View className="h-[28px] w-[28px] items-center justify-center rounded-full border-[1px]" style={{ marginLeft: -8, backgroundColor: colors.lowChip, borderColor: colors.lowOutline }}>
      <CardIcon name="plus" size={14} tone="muted" />
    </View> : null}
  </View>;
}

const statusWord = { going: "You’re going", requested: "Requested" } as const;

/**
 * A plan in the Plans list. With a picture, the picture leads and carries the day; without one, a date block takes
 * the left edge. Either way the card says who organises, when, where, who is coming, how much room is left and the cost.
 * The whole card opens the plan.
 */
export function PlanFeedCard({ plan }: { plan: Plan }) {
  const colors = useThemeColors();
  const router = useRouter();
  const state = usePlanParticipation();
  const going = attendees(plan, currentMemberId, state);
  const status = planStatus(plan, currentMemberId, state, Date.now());
  const host = person(plan.hostId);
  const community = communityOf(plan);
  const friends = friendsLabel(friendsGoingCount(going, friendIds));
  const start = new Date(plan.startsAt);
  const weekday = start.toLocaleDateString("en-GB", { weekday: "long" });
  const { day, month } = dateParts(plan.startsAt);
  const mark = status === "going" || status === "requested" ? statusWord[status] : state.interested.includes(plan.id) ? "Interested" : undefined;
  const organiser = community ? community.name : host ? `Hosted by ${firstName(host.name)}` : undefined;

  return <Pressable testID={`plan-card-${plan.id}`} accessibilityRole="button" accessibilityLabel={`Open ${plan.title}`}
    onPress={() => router.push(`/plan/${plan.id}`)} className="rounded-[20px] bg-low-card active:opacity-90" style={{ boxShadow: `0 6px 20px ${colors.cardShadow}` }}>
    <View className="overflow-hidden rounded-[20px] border-[1px]" style={{ borderColor: colors.lowOutline }}>
      {plan.photo === undefined ? null : <View testID={`plan-photo-${plan.id}`} className="bg-low-media" style={{ aspectRatio: 16 / 9 }}>
        <Image source={plan.photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel={`Photo for ${plan.title}`} />
        {/* Fixed paper and charcoal: the photo under the date stays bright in dark appearance too. */}
        <View accessible accessibilityLabel={`${weekday} ${day} ${month}`} className="absolute bottom-3 right-3 min-w-[52px] items-center rounded-[14px] bg-paper px-3 py-1">
          <Text className={cn(type.cardTitle, "text-charcoal")}>{day}</Text>
          <Text className={cn(type.badge, "text-charcoal")}>{month}</Text>
        </View>
      </View>}
      <View className="flex-row gap-3 p-4">
        {plan.photo === undefined ? <DateBlock iso={plan.startsAt} /> : null}
        <View className="flex-1 gap-2">
          <View className="flex-row items-center gap-2">
            {community ? <Avatar name={community.name} photo={community.photo} size={28} /> : host ? <Avatar name={host.name} photo={host.photo} size={28} /> : null}
            <Text numberOfLines={1} className={cn(type.meta, "flex-1")} style={{ color: colors.lowMuted }}>{organiser}</Text>
          </View>
          <Text accessibilityRole="header" numberOfLines={2} className={cn(type.cardTitle, "text-ink")}>{plan.title}</Text>
          <View className="gap-1">
            <View className="flex-row items-center gap-2">
              <CardIcon name="calendar" size={16} />
              <Text className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>{weekday} · {timeOfDay(plan.startsAt)}</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <FigmaIcon name="location" width={16} />
              <Text numberOfLines={1} className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>{plan.place} · {plan.neighbourhood}</Text>
            </View>
          </View>
          <Text numberOfLines={2} className={type.supporting} style={{ color: colors.lowBody }}>{plan.about}</Text>
          <View className="flex-row flex-wrap gap-2">
            {/* The reader's own state leads the labels, so it never squeezes the organiser's name. */}
            {mark ? <Pill label={mark} tone={status === "going" ? "accent" : "tag"} /> : null}
            {plan.joinMode === "approval" ? <Pill label="Host approves" /> : null}
            {plan.interests.map((interest) => <Pill key={interest} label={interest} />)}
          </View>
          {friends ? <View className="flex-row items-center gap-2">
            <CardIcon name="members" size={16} tone="brand" />
            <Text className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>{friends}</Text>
          </View> : null}
          <View className="mt-1 flex-row items-center gap-2 border-t-[1px] pt-3" style={{ borderColor: colors.lowOutline }}>
            <AttendeeStack ids={going} />
            <Text className={cn(type.meta, "flex-1")} style={{ color: colors.lowMuted }}>{spotsLabel(plan.spots, going.length)}</Text>
            <Text testID={`plan-cost-${plan.id}`} className={cn(type.chip, "text-ink")}>{costLabel(plan.price)}</Text>
          </View>
        </View>
      </View>
    </View>
  </Pressable>;
}
