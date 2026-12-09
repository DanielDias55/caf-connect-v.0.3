import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import type { Community } from "@/data/demo";
import { cn } from "@/lib/utils";

import { FigmaIcon } from "./FigmaIcon";
import { Pill } from "./Pill";

// The design shows four photo positions on every card; each demo community has one photo so far.
const PHOTO_SLOTS = 4;

function RoundAction({ icon, size, label }: { icon: "send" | "saved"; size: number; label: string }) {
  return (
    <View
      accessibilityLabel={label}
      className="h-[35px] w-[35px] items-center justify-center rounded-full border border-ink/20 bg-low-background"
    >
      <FigmaIcon name={icon} width={size} />
    </View>
  );
}

/** A community as shown under "Communities for you": photo area, labels, name, size, description and match reason. */
export function CommunityCard({ community, reason }: { community: Community; reason: string }) {
  const onPhoto = community.photo !== undefined;
  return (
    <View className="overflow-hidden rounded-[20px] border border-low-media bg-low-background">
      {/* Photo area: 366 x 414 in the design, kept at that shape on every screen width. */}
      <View className="bg-low-media" style={{ aspectRatio: 366 / 414 }}>
        {onPhoto ? (
          <Image
            source={community.photo}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessibilityLabel={`Photo of ${community.name}`}
          />
        ) : null}
        <View className="absolute left-[13px] top-[15px] flex-row gap-1">
          {community.badges.map((badge) => (
            <Pill key={badge} label={badge} strong onPhoto={onPhoto} />
          ))}
        </View>
        <View className="absolute right-[11px] top-[9px] flex-row gap-1">
          <RoundAction icon="send" size={22} label="Share" />
          <RoundAction icon="saved" size={20} label="Save" />
        </View>
        <View className="absolute bottom-[6px] left-0 right-0 flex-row justify-center gap-2">
          {Array.from({ length: PHOTO_SLOTS }, (_, i) => (
            <View
              key={i}
              className={cn(
                "h-2 w-2 rounded-full border-[0.88px]",
                // On a photo the design's faint grey dots disappear, so they turn white there.
                onPhoto ? "border-white/80" : "border-ink/20",
                i === 0 && (onPhoto ? "bg-white/80" : "bg-ink/10"),
              )}
            />
          ))}
        </View>
      </View>

      <View className="px-[11px] pb-[11px] pt-[22px]">
        <View className="flex-row flex-wrap gap-2">
          {community.tags.map((tag) => (
            <Pill key={tag} label={tag} />
          ))}
        </View>
        <Text accessibilityRole="header" className="mt-[6px] font-jakarta-semibold text-[20px] leading-[28px] text-ink">
          {community.name}
        </Text>
        <Text className="mt-[9px] font-jakarta text-[12px] leading-[15px] text-ink/90">
          <Text className="font-jakarta-semibold">{community.memberCount}</Text> members
        </Text>
        <Text className="mt-[10px] font-jakarta text-[12px] leading-[15px] text-ink/90">{community.about}</Text>
        <View className="mt-[9px] flex-row items-center gap-1">
          <FigmaIcon name="discovery" width={20} />
          <Text className="flex-1 font-jakarta text-[11px] leading-[14px] text-ink/80">{reason}</Text>
        </View>
      </View>
    </View>
  );
}
