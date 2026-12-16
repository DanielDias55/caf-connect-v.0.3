import { Image } from "expo-image";
import { Text, View } from "react-native";

import { type Community, plans } from "@/data/demo";
import { upcomingPlan } from "@/lib/communityCards";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { CardIcon } from "./CardIcon";

/** The community's soonest upcoming plan as one small outlined box inside a community card; nothing when it has none. */
export function UpcomingPlanBox({ community, testID, className }: { community: Community; testID?: string; className?: string }) {
  const colors = useThemeColors();
  const next = upcomingPlan(plans, community.id, Date.now());
  if (!next) return null;
  const starts = new Date(next.startsAt);
  const date = starts.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const time = starts.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const photo = next.photo ?? community.photo;
  return <View testID={testID} className={cn("flex-row items-center gap-3 rounded-[12px] border-[1px] p-3", className)} style={{ borderColor: colors.lowOutline }}>
    <View className="h-[56px] w-[56px] overflow-hidden rounded-[10px] bg-low-media">
      {photo !== undefined ? <Image source={photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel={`Activity image for ${next.title}`} /> : <View className="flex-1 items-center justify-center"><CardIcon name="calendar" size={24} /></View>}
    </View>
    <View className="flex-1 gap-[2px]">
      <Text className={type.badge} style={{ color: colors.lowMuted }}>Upcoming Plan</Text>
      <Text numberOfLines={2} className={cn(type.supportingStrong, "text-ink")}>{next.title}</Text>
      <Text className={type.meta} style={{ color: colors.lowMuted }}>{date} · {time}</Text>
    </View>
  </View>;
}
