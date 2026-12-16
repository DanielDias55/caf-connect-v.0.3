import { Pressable, Text, View } from "react-native";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { Avatar } from "@/components/app/community-detail/Avatar";
import type { ExploreExchange, Member } from "@/data/demo";
import { actionUnavailable, banner } from "@/lib/banner";
import { tick } from "@/lib/haptics";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

const FACE = 30;
/** How far each picture slides under the one before it. */
const OVERLAP = 12;

/**
 * Tells a newcomer they are not alone: how many other exchange students are around, a few of their faces,
 * and two ways to go and see them. Neither destination is built yet, so both only say so.
 */
export function ExchangeStudentsCard({ exchange, faces }: { exchange: ExploreExchange; faces: Member[] }) {
  const colors = useThemeColors();
  const unavailable = () => { tick(); banner.show(actionUnavailable); };
  return <View testID="explore-exchange" className="rounded-[20px] bg-low-card" style={{ boxShadow: `0 6px 20px ${colors.cardShadow}` }}>
    <View className="gap-3 rounded-[20px] border-[1px] p-4" style={{ borderColor: colors.lowOutline }}>
      <View className="flex-row items-center justify-between gap-2">
        <View className="min-h-[28px] shrink flex-row items-center gap-2 rounded-[10px] px-3" style={{ backgroundColor: colors.lowChip }}>
          <CardIcon name="members" size={16} tone="brand" />
          <Text numberOfLines={1} className={cn(type.badge, "shrink")} style={{ color: colors.lowBody }}>{exchange.label}</Text>
        </View>
        <View accessible accessibilityLabel={faces.map((m) => m.name).join(", ")} className="flex-row">
          {faces.map((member, i) => (
            // A ring in the card's own tone keeps the overlapping pictures apart.
            <View key={member.id} className="rounded-full border-[2px]" style={{ borderColor: colors.lowCard, marginLeft: i === 0 ? 0 : -OVERLAP }}>
              <Avatar name={member.name} photo={member.photo} size={FACE} />
            </View>
          ))}
        </View>
      </View>
      <View className="gap-1">
        <Text accessibilityRole="header" className={cn(type.cardTitle, "text-ink")}>{exchange.title}</Text>
        <Text className={type.supporting} style={{ color: colors.lowMuted }}>{exchange.note}</Text>
      </View>
      {/* Side by side where they fit; the link drops under the button on a narrow screen or with large text. */}
      <View className="flex-row flex-wrap items-center gap-x-2 gap-y-1 pt-1">
        <Pressable testID="explore-exchange-people" accessibilityRole="button" accessibilityLabel={exchange.button} accessibilityHint="Not available yet"
          onPress={unavailable}
          className="min-h-[48px] flex-row items-center justify-center rounded-[14px] border-[1px] border-brand bg-brand px-[12px] active:opacity-80">
          <Text className={cn(type.action, "text-white")}>{exchange.button}</Text>
        </Pressable>
        <Pressable testID="explore-exchange-doing" accessibilityRole="button" accessibilityLabel={exchange.link} accessibilityHint="Not available yet"
          onPress={unavailable}
          className="min-h-[48px] flex-row items-center gap-1 active:opacity-60">
          <Text className={cn(type.chip, "text-brand-deep")}>{exchange.link}</Text>
          <CardIcon name="arrow" size={16} tone="selected" />
        </Pressable>
      </View>
    </View>
  </View>;
}
