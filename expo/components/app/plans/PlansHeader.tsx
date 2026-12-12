import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { SEARCH_PATH } from "@/components/app/communities/CommunitiesHeader";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { Glyph } from "@/components/app/communities/FilterControls";
import { SegmentToggle } from "@/components/app/communities/ViewToggle";
import { city } from "@/data/demo";
import { countPlanFilters, quickActive, quickFilters, quickLabel, toggleQuick } from "@/lib/planFilters";
import { planSearch, usePlanSearch } from "@/lib/planSearch";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

import { SoonTag } from "./Soon";

/** Side margin of the Plans page; the quick filter row scrolls out to the screen edge through it. */
export const PLANS_MARGIN = 18;
export type PlansView = "upcoming" | "mine";

export function plansFound(count: number): string {
  if (count === 0) return "No plans found";
  return count === 1 ? "1 plan found" : `${count} plans found`;
}

/**
 * Everything above the plan cards: the city, the switch between upcoming plans and the member's own, the search box
 * with the filter button, and the quick filters. Search and filters belong to Upcoming.
 */
export function PlansHeader({ view, onView, mine, results }: {
  view: PlansView;
  onView: (view: PlansView) => void;
  /** How many plans are under "My plans". */
  mine: number;
  /** The number of matches while a search or filter is active, and undefined otherwise. */
  results?: number;
}) {
  const colors = useThemeColors();
  const router = useRouter();
  const { query, filters } = usePlanSearch();
  const activeCount = countPlanFilters(filters);
  const own = view === "mine";
  return (
    <View>
      <View className="flex-row items-center justify-between">
        <Text accessibilityRole="header" className={cn(type.pageTitle, "flex-1 text-ink")}>{city}</Text>
        {/* Saved plans and Host a plan are not built yet: quieter icons inside a dashed outline, marked "Soon". */}
        <View testID="plans-header-soon" accessible accessibilityLabel="Saved plans and Host a plan, coming soon" accessibilityState={{ disabled: true }}
          className="min-h-[40px] flex-row items-center gap-3 rounded-full border-[1px] border-dashed pl-3 pr-2" style={{ borderColor: colors.lowOutline }}>
          <View testID="header-saved-plans" className="opacity-60"><FigmaIcon name="savedCommunities" width={22} /></View>
          <View testID="header-host-plan" className="opacity-60"><CardIcon name="plus" size={22} /></View>
          <SoonTag />
        </View>
      </View>
      <Text className={cn(type.supporting, "mt-1")} style={{ color: colors.lowMuted }}>{own ? "Plans you’re part of" : "Upcoming plans"}</Text>

      <SegmentToggle view={view} onChange={onView} options={[{ id: "upcoming", label: "Upcoming" }, { id: "mine", label: "My plans", count: mine }]} />

      {own ? null : (
        <>
          <View className="mt-5 min-h-[48px] flex-row rounded-[14px] border-[1px] bg-low-field" style={{ borderColor: colors.lowOutline }}>
            <View className="flex-1 flex-row items-center gap-3 pl-4">
              <Svg width={16} height={16} viewBox="0 0 14 14" fill="none">
                <Path d={SEARCH_PATH} fill={colors.iconTint} />
              </Svg>
              <TextInput
                testID="plans-search"
                accessibilityLabel="Search plans"
                value={query}
                onChangeText={planSearch.setQuery}
                placeholder="Search plans, places, activities, friends going, etc…"
                placeholderTextColor={colors.lowMuted}
                returnKeyType="search"
                autoCorrect={false}
                autoCapitalize="none"
                className="min-h-[48px] flex-1 py-0 font-jakarta text-[16px] text-ink"
              />
              {query !== "" ? (
                <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => planSearch.setQuery("")}
                  className="h-[44px] w-[44px] items-center justify-center active:opacity-60">
                  <Glyph name="close" size={18} color={colors.iconTint} />
                </Pressable>
              ) : null}
            </View>
            <View className="my-2 w-[1px]" style={{ backgroundColor: colors.lowOutline }} />
            <Pressable testID="plans-filter-button" accessibilityRole="button" accessibilityLabel={activeCount > 0 ? `Filters, ${activeCount} active` : "Filters"}
              onPress={() => router.push("/plan-filters")} className="min-h-[48px] w-[48px] items-center justify-center active:opacity-60">
              <FigmaIcon name="sort" width={20} />
              {activeCount > 0 ? (
                <View className="absolute right-[4px] top-[4px] min-h-[20px] min-w-[20px] items-center justify-center rounded-full bg-ink px-1">
                  <Text testID="plans-filter-count" className="font-jakarta-semibold text-[12px] leading-[16px] text-low-card">{activeCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" className="mt-3"
            style={{ marginHorizontal: -PLANS_MARGIN }} contentContainerStyle={{ paddingHorizontal: PLANS_MARGIN, gap: 8 }}>
            {quickFilters.map((quick) => {
              const selected = quickActive(quick, filters);
              const label = quickLabel(quick, filters);
              return (
                <Pressable key={quick} testID={`quick-${quick}`} accessibilityRole="button" accessibilityState={{ selected }} aria-selected={selected}
                  accessibilityLabel={selected ? `Remove ${label} filter` : `Show ${label} plans`}
                  onPress={() => planSearch.setFilters(toggleQuick(filters, quick))}
                  style={{ backgroundColor: selected ? colors.lowSelected : colors.lowCard, borderColor: selected ? colors.lowSelectedOutline : colors.lowOutline }}
                  className={cn("min-h-[44px] flex-row items-center gap-2 rounded-full border-[1px] pl-4 active:opacity-80", selected ? "pr-3" : "pr-4")}>
                  <Text className={type.chip} style={{ color: selected ? colors.lowSelectedText : colors.iconTint }}>{label}</Text>
                  {selected ? <Glyph name="close" size={16} color={colors.lowSelectedText} /> : null}
                </Pressable>
              );
            })}
          </ScrollView>

          {results === undefined ? null : <Text testID="plans-found" className={cn(type.meta, "mt-4")} style={{ color: colors.lowMuted }}>{plansFound(results)}</Text>}
        </>
      )}
    </View>
  );
}
