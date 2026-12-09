import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import type { Community } from "@/data/demo";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { FigmaIcon } from "./FigmaIcon";
import { Pill } from "./Pill";

// The design shows four photo positions on every card; each demo community has one photo so far.
const PHOTO_SLOTS = 4;
// The status label that gets the dark, high-contrast treatment.
const NEW_BADGE = "New!";

function RoundAction({ icon, size, label }: { icon: "send" | "saved"; size: number; label: string }) {
  return (
    <View
      accessibilityLabel={label}
      className="h-[40px] w-[40px] items-center justify-center rounded-full bg-paper"
    >
      <FigmaIcon name={icon} width={size} tone="onPhoto" />
    </View>
  );
}

/** A community as shown under "Communities for you": photo area, labels, name, size, description and match reason. */
export function CommunityCard({ community, reason }: { community: Community; reason?: string }) {
  const colors = useThemeColors();
  return (
    <View className="rounded-[20px] bg-low-card" style={{ boxShadow: `0 6px 20px ${colors.cardShadow}` }}>
      <View className="overflow-hidden rounded-[20px] border-[1px]" style={{ borderColor: colors.lowOutline }}>
        {/* Photo area: 366 x 414 in the design, kept at that shape on every screen width. */}
        <View className="bg-low-media" style={{ aspectRatio: 366 / 414 }}>
          {community.photo !== undefined ? (
            <Image
              source={community.photo}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              accessibilityLabel={`Photo of ${community.name}`}
            />
          ) : null}
          <View className="absolute left-3 top-3 min-h-[40px] flex-row items-center gap-1">
            {community.badges.map((badge) => (
              <Pill key={badge} label={badge} tone={badge === NEW_BADGE ? "accent" : "badge"} />
            ))}
          </View>
          <View className="absolute right-3 top-3 flex-row gap-2">
            <RoundAction icon="send" size={22} label="Share" />
            <RoundAction icon="saved" size={20} label="Save" />
          </View>
          <View className="absolute bottom-3 left-0 right-0 items-center">
            <View className="flex-row items-center gap-[6px] rounded-full bg-charcoal/40 px-2 py-[6px]">
              {Array.from({ length: PHOTO_SLOTS }, (_, i) => (
                <View
                  key={i}
                  className={cn("h-[6px] rounded-full", i === 0 ? "w-4 bg-paper" : "w-[6px] bg-paper/55")}
                />
              ))}
            </View>
          </View>
        </View>

        <View className="p-4">
          <View className="flex-row flex-wrap gap-2">
            {community.tags.map((tag) => (
              <Pill key={tag} label={tag} />
            ))}
          </View>
          <Text accessibilityRole="header" className="mt-3 font-jakarta-semibold text-[20px] leading-[28px] text-ink">
            {community.name}
          </Text>
          <Text className="mt-1 font-jakarta text-[14px] leading-[20px]" style={{ color: colors.lowMuted }}>
            <Text className="font-jakarta-semibold text-ink">{community.memberCount}</Text> members
          </Text>
          <Text className="mt-3 font-jakarta text-[14px] leading-[22px]" style={{ color: colors.lowBody }}>{community.about}</Text>
          {reason !== undefined ? (
            <View className="mt-3 flex-row items-center gap-2 rounded-[12px] bg-brand/10 px-3 py-2">
              <FigmaIcon name="discovery" width={20} tone="brand" />
              <Text className="flex-1 font-jakarta-medium text-[13px] leading-[18px]" style={{ color: colors.lowBody }}>{reason}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
