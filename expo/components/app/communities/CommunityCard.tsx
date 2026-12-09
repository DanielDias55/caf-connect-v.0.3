import { Image } from "expo-image";
import { Text, View } from "react-native";

import { type Community, currentMemberId, plans } from "@/data/demo";
import { cardBadges, isMember, locationLabel, upcomingPlan } from "@/lib/communityCards";
import { useThemeColors } from "@/lib/theme";
import { CardIcon } from "./CardIcon";
import { CardMedia } from "./CardMedia";
import { FigmaIcon } from "./FigmaIcon";
import { Pill } from "./Pill";

function FooterAction({ icon, size, label }: { icon: "share" | "saved"; size: number; label: string }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={`${label}, coming later`} className="min-h-[44px] flex-1 flex-row items-center justify-center gap-2 rounded-[12px]" style={{ backgroundColor: colors.lowChip }}>
    {icon === "share" ? <CardIcon name="share" size={size} /> : <FigmaIcon name={icon} width={size} />}
    <Text className="font-jakarta-medium text-[14px] leading-[20px]" style={{ color: colors.lowBody }}>{label}</Text>
  </View>;
}

function Fact({ icon, label, describe }: { icon: "members" | "location" | "cost"; label: string; describe?: string }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={describe ?? label} className="min-h-[32px] flex-row items-center gap-2 rounded-[10px] px-2 py-1" style={{ backgroundColor: colors.lowChip }}>
    {icon === "location" ? <FigmaIcon name="location" width={16} /> : <CardIcon name={icon} size={16} />}
    <Text className="font-jakarta-medium text-[14px] leading-[20px]" style={{ color: colors.lowBody }}>{label}</Text>
  </View>;
}

/** A concise invitation to explore, with separate facts and one upcoming plan; opening, saving and sharing wait. */
export function CommunityCard({ community, reason }: { community: Community; reason?: string }) {
  const colors = useThemeColors();
  const member = isMember(community, currentMemberId);
  const location = locationLabel(community.neighbourhood, member);
  const badges = cardBadges(community.badges, community.atmosphere, member);
  const next = upcomingPlan(plans, community.id, Date.now());
  const date = next ? new Date(next.startsAt).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : "";
  const time = next ? new Date(next.startsAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : "";
  return <View testID={`card-${community.id}`} className="rounded-[20px] bg-low-card" style={{ boxShadow: `0 6px 20px ${colors.cardShadow}` }}>
    <View className="overflow-hidden rounded-[20px] border-[1px]" style={{ borderColor: colors.lowOutline }}>
      <View className="bg-low-media" style={{ aspectRatio: 366 / 414 }}>
        <CardMedia community={community} />
        <View className="absolute left-3 right-3 top-3 flex-row flex-wrap gap-1" pointerEvents="none">
          {badges.map((badge) => <Pill key={badge} label={badge} tone={badge === "New!" || badge === "Member" ? "accent" : "badge"} />)}
        </View>
      </View>
      <View className="p-4">
        <View className="flex-row flex-wrap gap-2">
          {community.tags.map((tag) => <Pill key={tag} label={tag} />)}
        </View>
        <Text accessibilityRole="header" numberOfLines={2} className="mt-3 font-jakarta-semibold text-[20px] leading-[28px] text-ink">{community.name}</Text>
        <View className="mt-2 flex-row flex-wrap gap-2">
          <Fact icon="members" label={`${community.memberCount} members`} />
          <Fact icon="location" label={location} describe={member ? `Location: ${location}` : "Location hidden until accepted"} />
          <Fact icon="cost" label={community.free ? "Free" : "Paid"} />
        </View>
        {next ? <View testID={`upcoming-${community.id}`} className="mt-3 flex-row items-center gap-3 rounded-[12px] border-[1px] p-3" style={{ borderColor: colors.lowOutline }}>
          <View className="h-[48px] w-[48px] overflow-hidden rounded-[10px] bg-low-media">
            {community.photo !== undefined ? <Image source={community.extraPhotos?.[0] ?? community.photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel={`Activity image for ${next.title}`} /> : <View className="flex-1 items-center justify-center"><CardIcon name="calendar" size={24} /></View>}
          </View>
          <View className="flex-1 gap-1">
            <Text className="font-jakarta-medium text-[12px] leading-[16px]" style={{ color: colors.lowMuted }}>Upcoming Plan</Text>
            <Text numberOfLines={2} className="font-jakarta-medium text-[14px] leading-[20px] text-ink">{next.title}</Text>
            <Text className="font-jakarta text-[12px] leading-[18px]" style={{ color: colors.lowMuted }}>{date} · {time}</Text>
          </View>
        </View> : null}
        <Text numberOfLines={3} ellipsizeMode="tail" className="mt-3 font-jakarta text-[14px] leading-[22px]" style={{ color: colors.lowBody }}>{community.about}</Text>
        {reason !== undefined ? <View className="mt-3 flex-row items-center gap-2 rounded-[12px] bg-brand/10 px-3 py-2">
          <FigmaIcon name="discovery" width={20} tone="brand" />
          <Text className="flex-1 font-jakarta-medium text-[13px] leading-[18px]" style={{ color: colors.lowBody }}>{reason}</Text>
        </View> : null}
        <View testID={`actions-${community.id}`} className="mt-4 flex-row gap-2 border-t-[1px] pt-3" style={{ borderColor: colors.lowOutline }}>
          <FooterAction icon="share" size={20} label="Share" />
          <FooterAction icon="saved" size={18} label="Save" />
        </View>
      </View>
    </View>
  </View>;
}
