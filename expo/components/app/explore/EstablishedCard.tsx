import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { HostLine } from "@/components/app/HostLine";
import { CardIcon } from "@/components/app/communities/CardIcon";
import { CardMedia } from "@/components/app/communities/CardMedia";
import { SaveButton, ShareButton } from "@/components/app/communities/CommunityActions";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { Pill } from "@/components/app/communities/Pill";
import { Avatar } from "@/components/app/community-detail/Avatar";
import type { Community } from "@/data/demo";
import { banner, profilesSoon } from "@/lib/banner";
import { firstName } from "@/lib/communityDetail";
import { tick } from "@/lib/haptics";
import { person } from "@/lib/planData";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/** A label over the photo: fixed paper, or charcoal for the strongest one, because the photo stays bright in dark appearance. */
function PhotoLabel({ label, strong = false, children }: { label: string; strong?: boolean; children: React.ReactNode }) {
  return <View className={cn("min-h-[28px] flex-row items-center gap-1 rounded-[10px] px-2", strong ? "bg-charcoal" : "bg-paper")}>
    {children}
    <Text className={cn(type.badge, strong ? "text-paper" : "text-charcoal")}>{label}</Text>
  </View>;
}

/**
 * An organisation's community on Explore. On top of what a community card says, it answers the doubts of someone new:
 * who is behind it, why it is shown to them, what taking part is actually like, and who like them is already there.
 * The photo and the text open the community's page.
 */
export function EstablishedCard({ community, reason, spotlighted = false }: { community: Community; reason?: string; spotlighted?: boolean }) {
  const colors = useThemeColors();
  const router = useRouter();
  const open = () => router.push(`/community/${community.id}`);
  const organiser = person(community.organiserId);
  const people = (community.people ?? []).flatMap((entry) => {
    const member = person(entry.memberId);
    return member ? [{ member, role: entry.role }] : [];
  });
  return <View testID={`explore-card-${community.id}`} className="rounded-[20px] bg-low-card" style={{ boxShadow: `0 6px 20px ${colors.cardShadow}` }}>
    <View className="overflow-hidden rounded-[20px] border-[1px]" style={{ borderColor: colors.lowOutline }}>
      <View className="bg-low-media" style={{ aspectRatio: 366 / 414 }}>
        <CardMedia community={community} onPress={open} />
        <View className="absolute left-3 right-3 top-3 flex-row flex-wrap gap-1" pointerEvents="none">
          {community.badges.includes("New!") ? <Pill label="New!" tone="accent" /> : null}
          <PhotoLabel label="Established community"><FigmaIcon name="trophy" width={14} tone="onPhoto" /></PhotoLabel>
          {spotlighted ? <PhotoLabel label="Spotlighted" strong><CardIcon name="star" size={14} onCharcoal /></PhotoLabel> : null}
        </View>
      </View>
      <View className="gap-3 p-4">
        <Pressable testID={`explore-open-${community.id}`} accessibilityRole="button" accessibilityLabel={`Open ${community.name}`} onPress={open} className="gap-3 active:opacity-80">
          <View className="flex-row flex-wrap gap-2">
            {community.tags.map((tag) => <Pill key={tag} label={tag} />)}
          </View>
          <View className="gap-2">
            <Text accessibilityRole="header" numberOfLines={2} className={cn(type.cardTitle, "text-ink")}>{community.name}</Text>
            {organiser ? <HostLine testID={`explore-host-${community.id}`} name={organiser.name} photo={organiser.photo} label={`Hosted by ${firstName(organiser.name)}`} /> : null}
            <View className="min-h-[22px] flex-row items-center gap-2">
              <CardIcon name="members" size={16} tone="brand" />
              <Text className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>{community.memberCount} members</Text>
            </View>
          </View>
          <Text numberOfLines={4} className={type.body} style={{ color: colors.lowBody }}>{community.about}</Text>
          {reason === undefined ? null : <View testID={`explore-reason-${community.id}`} className="flex-row items-center gap-2 rounded-[12px] bg-brand/10 px-3 py-2">
            <FigmaIcon name="discovery" width={20} tone="brand" />
            <Text className={cn(type.chip, "flex-1")} style={{ color: colors.lowBody }}>{reason}</Text>
          </View>}
          {community.highlights && community.highlights.length > 0 ? <View testID={`explore-highlights-${community.id}`} className="gap-3 rounded-[12px] border-[1px] border-brand/20 p-4" style={{ backgroundColor: colors.lowSelected }}>
            <Text className={cn(type.supportingStrong, "text-ink")}>What’s it like to be part of it</Text>
            <View className="gap-3">
              {community.highlights.map((line) => <View key={line.text} className="flex-row items-center gap-3">
                <View className="h-[32px] w-[32px] items-center justify-center rounded-full bg-low-card"><CardIcon name={line.icon} size={18} tone="brand" /></View>
                <Text className={cn(type.meta, "flex-1")} style={{ color: colors.lowBody }}>{line.text}</Text>
              </View>)}
            </View>
          </View> : null}
          {community.startNote === undefined ? null : <View testID={`explore-start-${community.id}`} className="flex-row items-center gap-3 rounded-[12px] border-[1px] border-brand/20 p-4" style={{ backgroundColor: colors.lowSelected }}>
            <View className="h-[44px] w-[44px] items-center justify-center rounded-full bg-low-card"><CardIcon name="sunrise" size={26} tone="brand" /></View>
            <View className="flex-1 gap-1">
              <Text className={cn(type.supportingStrong, "text-ink")}>Newcomer approved</Text>
              <Text className={type.meta} style={{ color: colors.lowBody }}>{community.startNote}</Text>
            </View>
          </View>}
        </Pressable>
        {people.length > 0 ? <View testID={`explore-people-${community.id}`}>
          <Text className={cn(type.supportingStrong, "text-ink")}>{community.peopleTitle ?? "People you could meet here"}</Text>
          {people.map(({ member, role }, i) => <Pressable key={member.id} testID={`explore-person-${member.id}`} accessibilityRole="button"
            accessibilityLabel={`${member.name}, ${role}`} accessibilityHint="Profiles are coming soon"
            onPress={() => { tick(); banner.show(profilesSoon); }}
            className="min-h-[64px] flex-row items-center gap-3 py-2 active:opacity-70"
            style={i === people.length - 1 ? undefined : { borderBottomWidth: 1, borderColor: colors.lowOutline }}>
            <Avatar name={member.name} photo={member.photo} size={44} />
            <View className="flex-1">
              <Text className={cn(type.supportingStrong, "text-ink")}>{member.name}</Text>
              <Text className={type.meta} style={{ color: colors.lowMuted }}>{role}</Text>
            </View>
            <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
              <Path d="M8 5l5 5-5 5" stroke={colors.lowMuted} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>)}
        </View> : null}
        <View className="flex-row gap-2 border-t-[1px] pt-3" style={{ borderColor: colors.lowOutline }}>
          <ShareButton community={community} />
          <SaveButton community={community} />
        </View>
      </View>
    </View>
  </View>;
}
