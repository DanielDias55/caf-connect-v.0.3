import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { Avatar } from "@/components/app/community-detail/Avatar";
import { type Community, plans } from "@/data/demo";
import { hostStats } from "@/lib/planDetail";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

import { Unfinished } from "./Soon";

function Stat({ value, label }: { value: number; label: string }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={`${value} ${label}`} className="flex-1 items-center">
    <Text className={cn(type.cardTitle, "text-ink")}>{value.toLocaleString("en-GB")}</Text>
    <Text className={type.badge} style={{ color: colors.lowBody }}>{label}</Text>
  </View>;
}

/**
 * "Your host" on a community plan, kept compact: the community with three numbers, a few of its photos and a way to
 * its own page, which holds everything else. Follow and Message host are not built yet and are marked so.
 */
export function HostSection({ community }: { community: Community }) {
  const colors = useThemeColors();
  const router = useRouter();
  const stats = hostStats(plans, community.id);
  const photos = [community.photo, ...(community.extraPhotos ?? []), ...plans.filter((p) => p.communityId === community.id).map((p) => p.photo)]
    .filter((photo): photo is number => photo !== undefined).slice(0, 3);
  return <View testID="plan-host" className="rounded-[16px] border-[1px] bg-low-card p-4" style={{ borderColor: colors.lowOutline }}>
    <Pressable testID="plan-host-open" accessibilityRole="button" accessibilityLabel={`Open ${community.name}`} onPress={() => router.push(`/community/${community.id}`)}
      className="min-h-[56px] flex-row items-center gap-3 active:opacity-70">
      <Avatar name={community.name} photo={community.photo} size={56} />
      <View className="flex-1">
        <Text numberOfLines={2} className={cn(type.cardTitle, "text-ink")}>{community.name}</Text>
        <Text className={cn(type.chip, "text-brand-deep underline")}>View community</Text>
      </View>
      <View style={{ transform: [{ scaleX: -1 }] }}><CardIcon name="back" size={20} tone="muted" /></View>
    </Pressable>
    <View className="mt-3 flex-row border-t-[1px] pt-3" style={{ borderColor: colors.lowOutline }}>
      <Stat value={stats.plans} label="Plans" />
      <Stat value={community.memberCount} label="Members" />
      <Stat value={stats.attendees} label="Attendees" />
    </View>
    {photos.length > 0 ? <View className="mt-3 flex-row gap-2">
      {photos.map((photo, i) => <View key={i} className="flex-1 overflow-hidden rounded-[10px] bg-low-media" style={{ aspectRatio: 1 }}>
        <Image source={photo} style={{ width: "100%", height: "100%" }} contentFit="cover" accessibilityLabel={`${community.name}, photo ${i + 1}`} />
      </View>)}
    </View> : null}
    <View className="mt-3 gap-2">
      <Unfinished testID="plan-host-follow" label="Follow">
        <Text className={type.chip} style={{ color: colors.lowBody }}>Follow</Text>
      </Unfinished>
      <Unfinished testID="plan-host-message" label="Message host">
        <Text className={type.chip} style={{ color: colors.lowBody }}>Message host</Text>
      </Unfinished>
    </View>
  </View>;
}
