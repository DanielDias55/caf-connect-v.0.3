import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, type TextInputInstance, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { discoverCommunities } from "@/data/demo";
import { countPreferences, interestAreas, removableFilters, toggleArea } from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { sortLabel } from "@/lib/communitySort";
import { suggestCommunities } from "@/lib/communitySuggestions";
import { useThemeColors } from "@/lib/theme";
import { withChosen } from "@/lib/topicRanking";
import { type } from "@/lib/typography";
import { topicUsage, useTopicUsage } from "@/lib/topicUsage";
import { cn } from "@/lib/utils";

import { CardIcon } from "./CardIcon";
import { FigmaIcon } from "./FigmaIcon";
import { Glyph } from "./FilterControls";
import { SearchSuggestions } from "./SearchSuggestions";
import { topicIcon } from "./topicIcons";
import { type CommunitiesView, ViewToggle } from "./ViewToggle";

// The magnifier from the design's `vector.svg`, path unchanged.
export const SEARCH_PATH =
  "M0.724383 7.8383L1.22072 7.72187L0.724383 7.8383ZM0.724383 4.12884L1.22072 4.24526V4.24526L0.724383 4.12884ZM11.2426 4.12884L11.739 4.01242V4.01242L11.2426 4.12884ZM11.2426 7.83829L11.739 7.95472L11.2426 7.83829ZM7.83823 11.2427L7.7218 10.7463L7.83823 11.2427ZM4.12878 11.2427L4.01235 11.739L4.12878 11.2427ZM4.12878 0.724444L4.01235 0.228103L4.12878 0.724444ZM7.83823 0.724444L7.95466 0.228103L7.83823 0.724444ZM12.3849 13.1059C12.5839 13.305 12.9067 13.305 13.1058 13.1059C13.3049 12.9068 13.3049 12.584 13.1058 12.3849L12.7453 12.7454L12.3849 13.1059ZM0.724383 7.8383L1.22072 7.72187C0.95253 6.57852 0.95253 5.38862 1.22072 4.24526L0.724383 4.12884L0.228043 4.01241C-0.0760772 5.30892 -0.0760772 6.65821 0.228043 7.95472L0.724383 7.8383ZM11.2426 4.12884L10.7463 4.24527C11.0145 5.38862 11.0145 6.57852 10.7463 7.72187L11.2426 7.83829L11.739 7.95472C12.0431 6.65821 12.0431 5.30892 11.739 4.01242L11.2426 4.12884ZM7.83823 11.2427L7.7218 10.7463C6.57846 11.0145 5.38856 11.0145 4.24521 10.7463L4.12878 11.2427L4.01235 11.739C5.30886 12.0431 6.65815 12.0431 7.95466 11.739L7.83823 11.2427ZM4.12878 0.724444L4.2452 1.22078C5.38855 0.952591 6.57846 0.952591 7.72181 1.22078L7.83823 0.724444L7.95466 0.228103C6.65815 -0.0760161 5.30886 -0.0760158 4.01235 0.228103L4.12878 0.724444ZM4.12878 11.2427L4.24521 10.7463C2.7445 10.3943 1.57274 9.22257 1.22072 7.72187L0.724383 7.8383L0.228043 7.95472C0.668496 9.83244 2.13464 11.2986 4.01235 11.739L4.12878 11.2427ZM7.83823 11.2427L7.95466 11.739C9.83238 11.2986 11.2985 9.83244 11.739 7.95472L11.2426 7.83829L10.7463 7.72187C10.3943 9.22257 9.22251 10.3943 7.7218 10.7463L7.83823 11.2427ZM7.83823 0.724444L7.72181 1.22078C9.22251 1.5728 10.3943 2.74456 10.7463 4.24527L11.2426 4.12884L11.739 4.01242C11.2985 2.1347 9.83238 0.668556 7.95466 0.228103L7.83823 0.724444ZM4.12878 0.724444L4.01235 0.228103C2.13463 0.668556 0.668496 2.13469 0.228043 4.01241L0.724383 4.12884L1.22072 4.24526C1.57274 2.74456 2.7445 1.5728 4.2452 1.22078L4.12878 0.724444ZM10.2541 10.2542L9.89365 10.6147L12.3849 13.1059L12.7453 12.7454L13.1058 12.3849L10.6146 9.89371L10.2541 10.2542Z";

/** Side margin of the Communities page; the chip rows scroll out to the screen edge through it. */
export const COMMUNITIES_MARGIN = 18;

/** `quiet` is a small muted label for a row of tools, so it never competes with the list heading below it. */
function SectionHeading({ title, link, onLink, quiet }: { title: string; link?: string; onLink?: () => void; quiet?: boolean }) {
  const colors = useThemeColors();
  const label = <Text className={cn(type.chip, "text-brand-deep underline")}>{link}</Text>;
  return (
    <View className="flex-row items-center justify-between gap-2">
      <Text
        testID={quiet ? "topics-label" : undefined}
        accessibilityRole="header"
        className={cn(quiet ? type.supportingStrong : type.sectionHeading, "flex-1", quiet ? undefined : "text-ink")}
        style={quiet ? { color: colors.lowMuted } : undefined}
      >
        {title}
      </Text>
      {link === undefined ? null : onLink === undefined ? (
        label
      ) : (
        // A 44px target around the small link; the negative margin keeps the heading row at its designed height.
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={link}
          onPress={onLink}
          className="-my-[9px] min-h-[44px] justify-center pl-2 active:opacity-60"
        >
          {label}
        </Pressable>
      )}
    </View>
  );
}

/** The list's current order beside its heading; a tap opens the choices. Quiet, so the heading still leads. */
function SortControl({ label, onPress }: { label: string; onPress: () => void }) {
  const colors = useThemeColors();
  return (
    <Pressable
      testID="communities-sort"
      accessibilityRole="button"
      accessibilityLabel={`Sort communities, ${label}`}
      onPress={onPress}
      className="-my-[9px] min-h-[44px] flex-row items-center gap-1 pl-2 active:opacity-60"
    >
      <Text className={cn(type.chip, "text-brand-deep")}>
        {label}
      </Text>
      <Svg width={16} height={16} viewBox="0 0 20 20" fill="none">
        <Path d="M5.5 8l4.5 4.5L14.5 8" stroke={colors.lowSelectedText} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Pressable>
  );
}

function resultsTitle(count: number): string {
  if (count === 0) return "No communities found";
  return count === 1 ? "1 community found" : `${count} communities found`;
}

/**
 * Everything above the community cards: title, search, active filters, quick filters and the list
 * heading. `results` is the number of matches while a search or filter is active, and undefined otherwise.
 * Search, topics and filters belong to Discover; My communities shows only the switch and its heading.
 */
export function CommunitiesHeader({
  results,
  view,
  onView,
  joined,
}: {
  results?: number;
  view: CommunitiesView;
  onView: (view: CommunitiesView) => void;
  joined: number;
}) {
  const colors = useThemeColors();
  const router = useRouter();
  const { query, filters, sort } = useCommunitySearch();
  // The filter button counts only its own panel; topics are chosen under "Explore all".
  const activeCount = countPreferences(filters);
  // The quick topics follow what the member chooses most, and always hold every chosen topic.
  const { row } = useTopicUsage();
  const quick = withChosen(row, filters.areas);
  // A chosen topic shows only as its quick button, never as a small button under the search box.
  const removable = removableFilters(filters, interestAreas);
  const input = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  // Where the search box ends inside the header; the suggestions hang from there.
  const [searchBottom, setSearchBottom] = useState(0);
  const mine = view === "mine";
  const suggestions = focused && !mine ? suggestCommunities(discoverCommunities, query) : [];
  const open = suggestions.length > 0;
  const bleed = { marginHorizontal: -COMMUNITIES_MARGIN };
  const bleedContent = { paddingHorizontal: COMMUNITIES_MARGIN };
  return (
    <View>
      <View className="flex-row items-center justify-between">
        <Text accessibilityRole="header" className={cn(type.pageTitle, "flex-1 text-ink")}>
          Communities
        </Text>
        <View className="flex-row items-center gap-3 pl-3">
          <View accessible accessibilityLabel="Saved communities" testID="header-saved-communities">
            <FigmaIcon name="savedCommunities" width={24} />
          </View>
          <View accessible accessibilityLabel="Create a community" testID="header-create-community">
            <CardIcon name="plus" size={24} />
          </View>
        </View>
      </View>
      {/* Under the title row, at full width, so it stays on one line beside nothing. */}
      <Text className={cn(type.supporting, "mt-1")} style={{ color: colors.lowMuted }}>{mine ? "Communities you belong to" : "Discover local communities near you"}</Text>

      <ViewToggle view={view} onChange={onView} joined={joined} />
      {mine ? (
        <View className="-mb-2 mt-6">
          <SectionHeading title={joined === 1 ? "You belong to 1 community" : `You belong to ${joined} communities`} />
        </View>
      ) : (
      <>
      <View
        onLayout={({ nativeEvent: { layout } }) => setSearchBottom(layout.y + layout.height)}
        className="mt-5 min-h-[48px] flex-row rounded-[14px] border-[1px] bg-low-field"
        style={[{ borderColor: colors.lowOutline }, open ? { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 } : undefined]}
      >
        <View className="flex-1 flex-row items-center gap-3 pl-4">
          <Svg width={16} height={16} viewBox="0 0 14 14" fill="none">
            <Path d={SEARCH_PATH} fill={colors.iconTint} />
          </Svg>
          <TextInput
            ref={input}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            accessibilityLabel="Search communities"
            value={query}
            onChangeText={communitySearch.setQuery}
            placeholder="Search communities..."
            placeholderTextColor={colors.lowMuted}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            className="min-h-[48px] flex-1 py-0 font-jakarta text-[16px] text-ink"
          />
          {query !== "" ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => communitySearch.setQuery("")}
              className="h-[44px] w-[44px] items-center justify-center active:opacity-60"
            >
              <Glyph name="close" size={18} color={colors.iconTint} />
            </Pressable>
          ) : null}
        </View>
        <View className="my-2 w-[1px]" style={{ backgroundColor: colors.lowOutline }} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={activeCount > 0 ? `Filters, ${activeCount} active` : "Filters"}
          onPress={() => router.push("/community-filters")}
          className="min-h-[48px] w-[48px] items-center justify-center active:opacity-60"
        >
          <FigmaIcon name="sort" width={20} />
          {activeCount > 0 ? (
            <View className="absolute right-[4px] top-[4px] min-h-[20px] min-w-[20px] items-center justify-center rounded-full bg-ink px-1">
              <Text className="font-jakarta-semibold text-[12px] leading-[16px] text-low-card">{activeCount}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      {removable.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="mt-3"
          style={bleed}
          contentContainerStyle={{ ...bleedContent, gap: 8 }}
        >
          {removable.map((filter) => (
            <Pressable
              key={filter.id}
              accessibilityRole="button"
              accessibilityLabel={`Remove filter: ${filter.label}`}
              onPress={() => communitySearch.setFilters(filter.without)}
              hitSlop={{ top: 4, bottom: 4 }}
              style={{ backgroundColor: colors.lowSelected, borderColor: colors.lowSelectedOutline }}
              className="min-h-[36px] flex-row items-center gap-1 rounded-full border-[1px] pl-3 pr-2 active:opacity-80"
            >
              <Text className={type.chip} style={{ color: colors.lowSelectedText }}>
                {filter.label}
              </Text>
              <Glyph name="close" size={16} color={colors.lowSelectedText} />
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      <View className="mt-6">
        <SectionHeading quiet title="What are you looking for?" link="Explore all" onLink={() => router.push("/community-topics")} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-3"
        style={bleed}
        contentContainerStyle={{ ...bleedContent, gap: 8 }}
      >
        {quick.map((area) => {
          const selected = filters.areas.includes(area);
          return (
            <Pressable
              key={area}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={selected ? `Remove ${area} filter` : `Show ${area} communities`}
              onPress={() => {
                if (!selected) topicUsage.pick(area);
                communitySearch.setFilters(toggleArea(filters, area));
              }}
              style={{
                backgroundColor: selected ? colors.lowSelected : colors.lowCard,
                borderColor: selected ? colors.lowSelectedOutline : colors.lowOutline,
              }}
              className={cn(
                "min-h-[44px] flex-row items-center gap-2 rounded-full border-[1px] pl-3 active:opacity-80",
                selected ? "pr-3" : "pr-4",
              )}
            >
              <FigmaIcon name={topicIcon[area]} width={20} tone={selected ? "selected" : "brand"} />
              <Text className={type.chip} style={{ color: selected ? colors.lowSelectedText : colors.iconTint }}>
                {area}
              </Text>
              {selected ? <Glyph name="close" size={16} color={colors.lowSelectedText} /> : null}
            </Pressable>
          );
        })}
      </ScrollView>

      <View className="mt-5 h-[1px]" style={{ backgroundColor: colors.lowOutline }} />

      {/* The list adds 20 below the header; -8 brings the first card to 12 under its heading. */}
      <View className="-mb-2 mt-6 flex-row items-center justify-between gap-2">
        <Text accessibilityRole="header" className={cn(type.sectionHeading, "flex-1 text-ink")}>
          {results === undefined ? "Communities in Aarhus" : resultsTitle(results)}
        </Text>
        {/* Nothing to put in order when a search finds no community. */}
        {results === 0 ? null : <SortControl label={sortLabel(sort)} onPress={() => router.push("/community-sort")} />}
      </View>
      </>
      )}

      {open ? (
        <SearchSuggestions
          top={searchBottom}
          suggestions={suggestions}
          onPick={(suggestion) => {
            communitySearch.setQuery(suggestion.label);
            input.current?.blur();
            setFocused(false);
          }}
        />
      ) : null}
    </View>
  );
}
