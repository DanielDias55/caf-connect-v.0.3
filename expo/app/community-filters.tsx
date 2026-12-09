import { useRouter } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { ChoicePill, ChoiceRow, FilterSection, Glyph, MarkRow } from "@/components/app/communities/FilterControls";
import { city, communities } from "@/data/demo";
import {
  accessibilityOptions,
  type CommunityFilters,
  defaultFilters,
  distanceOptions,
  filterCommunities,
  interestAreas,
  languageOptions,
  moreOptions,
  rhythmOptions,
  sizeOptions,
} from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { useThemeColors } from "@/lib/theme";

function resultsLabel(count: number): string {
  if (count === 0) return "No matching communities";
  return count === 1 ? "Show 1 community" : `Show ${count} communities`;
}

/** The Communities filter sheet. Choices are a draft until "Show…" is pressed; closing any other way discards them. */
export default function CommunityFiltersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const { query, filters } = useCommunitySearch();
  const [draft, setDraft] = useState<CommunityFilters>(filters);
  const count = filterCommunities(communities, query, draft).length;
  const change = (part: Partial<CommunityFilters>) => setDraft((current) => ({ ...current, ...part }));

  return (
    <View className="flex-1 bg-low-background">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* The title row is the scroll view's pinned first row: an iPhone sheet lays its scroll view out from the sheet's top edge. */}
        {/* Only Android's full-height screen reaches the status bar; the sheet elsewhere starts below it. */}
        <View className="flex-row items-center justify-between bg-low-background pb-2 pl-5 pr-2" style={{ paddingTop: (Platform.OS === "android" ? insets.top : 0) + 20 }}>
          <Text accessibilityRole="header" className="flex-1 font-jakarta-medium text-[20px] leading-[25px] text-ink">
            Filter communities
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close filters"
            onPress={() => router.back()}
            className="h-[44px] w-[44px] items-center justify-center rounded-full active:opacity-60"
          >
            <Glyph name="close" size={20} color={colors.iconTint} />
          </Pressable>
        </View>
        <View className="px-5 pt-1">
        <FilterSection title="Location" first>
          <View className="mb-1 flex-row items-center gap-2">
            <FigmaIcon name="location" width={20} height={19} />
            <Text className="font-jakarta-medium text-[14px] leading-[20px] text-ink">{city}</Text>
          </View>
          {distanceOptions.map((option) => (
            <MarkRow
              key={option.value}
              kind="radio"
              label={option.label}
              selected={draft.distance === option.value}
              onPress={() => change({ distance: option.value })}
            />
          ))}
        </FilterSection>

        <FilterSection title="Interests">
          <ChoiceRow>
            {interestAreas.map((area) => {
              const selected = draft.areas.includes(area);
              return (
                <ChoicePill
                  key={area}
                  kind="checkbox"
                  label={area}
                  selected={selected}
                  onPress={() => change({ areas: selected ? draft.areas.filter((a) => a !== area) : [...draft.areas, area] })}
                />
              );
            })}
          </ChoiceRow>
        </FilterSection>

        <FilterSection title="More options">
          {moreOptions.map((option) => (
            <MarkRow
              key={option.value}
              kind="checkbox"
              label={option.label}
              selected={draft[option.value]}
              onPress={() => change({ [option.value]: !draft[option.value] })}
            />
          ))}
        </FilterSection>

        <FilterSection title="Meets">
          <ChoiceRow>
            {rhythmOptions.map((option) => (
              <ChoicePill
                key={option.value}
                kind="radio"
                label={option.label}
                selected={draft.rhythm === option.value}
                onPress={() => change({ rhythm: option.value })}
              />
            ))}
          </ChoiceRow>
        </FilterSection>

        <FilterSection title="Group size">
          <ChoiceRow>
            {sizeOptions.map((option) => (
              <ChoicePill
                key={option.value}
                kind="radio"
                label={option.label}
                selected={draft.size === option.value}
                onPress={() => change({ size: option.value })}
              />
            ))}
          </ChoiceRow>
        </FilterSection>

        <FilterSection title="Language">
          <ChoiceRow>
            {languageOptions.map((option) => (
              <ChoicePill
                key={option.value}
                kind="radio"
                label={option.label}
                selected={draft.language === option.value}
                onPress={() => change({ language: option.value })}
              />
            ))}
          </ChoiceRow>
        </FilterSection>

        <FilterSection title="Accessibility">
          <ChoiceRow>
            {accessibilityOptions.map((option) => (
              <ChoicePill
                key={option.value}
                kind="checkbox"
                label={option.label}
                selected={draft[option.value]}
                onPress={() => change({ [option.value]: !draft[option.value] })}
              />
            ))}
          </ChoiceRow>
          <Text className="mt-3 font-jakarta text-[12px] leading-[16px]" style={{ color: colors.lowMuted }}>
            Accessibility details are provided by each community’s organiser.
          </Text>
        </FilterSection>
        </View>
      </ScrollView>

      <View
        className="flex-row items-center gap-3 border-t-[1px] bg-low-card px-5 pt-3"
        style={{ borderColor: colors.lowOutline, paddingBottom: Math.max(insets.bottom, 12) }}
      >
        <Pressable
          accessibilityRole="button"
          onPress={() => setDraft(defaultFilters)}
          className="min-h-[52px] items-center justify-center px-2 active:opacity-60"
        >
          <Text className="font-jakarta-medium text-[14px] leading-[20px] text-brand-deep underline">Reset filters</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            communitySearch.setFilters(draft);
            router.back();
          }}
          className="min-h-[52px] flex-1 items-center justify-center rounded-[14px] bg-ink px-4 active:opacity-80"
        >
          <Text className="font-jakarta-semibold text-[14px] leading-[20px] text-low-card">{resultsLabel(count)}</Text>
        </Pressable>
      </View>
    </View>
  );
}
