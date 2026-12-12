import { Pressable, Text, View } from "react-native";

import { Glyph } from "@/components/app/communities/FilterControls";
import { PopUp } from "@/components/app/plans/PopUp";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { communitySorts } from "@/lib/communitySort";
import { tick } from "@/lib/haptics";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * The order of the Communities list, opened from beside the list heading. One choice at a time: a tap applies it
 * at once and closes the pop-up; a tap outside leaves the order as it was.
 */
export default function CommunitySortScreen() {
  const colors = useThemeColors();
  const { sort } = useCommunitySearch();
  return (
    <PopUp testID="sort" fallback="/communities">
      {(close) => (
        <View className="self-stretch pb-2" accessibilityRole="radiogroup">
          <Text testID="sort-title" accessibilityRole="header" className={cn(type.sectionHeading, "mb-4 text-ink")}>
            Sort communities
          </Text>
          <View className="gap-2">
            {communitySorts.map((choice) => {
              const chosen = choice.value === sort;
              return (
                <Pressable
                  key={choice.value}
                  testID={`sort-${choice.value}`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: chosen }}
                  aria-checked={chosen}
                  accessibilityLabel={`${choice.label}. ${choice.hint}`}
                  onPress={() => {
                    if (!chosen) tick();
                    communitySearch.setSort(choice.value);
                    close();
                  }}
                  className="min-h-[60px] flex-row items-center gap-3 rounded-[16px] border-[1px] px-4 py-2 active:opacity-80"
                  style={{
                    backgroundColor: chosen ? colors.lowSelected : colors.lowCard,
                    borderColor: chosen ? colors.lowSelectedOutline : colors.lowOutline,
                  }}
                >
                  <View className="flex-1">
                    <Text className={cn(type.supportingStrong, chosen ? undefined : "text-ink")} style={chosen ? { color: colors.lowSelectedText } : undefined}>
                      {choice.label}
                    </Text>
                    <Text className={type.meta} style={{ color: chosen ? colors.lowSelectedText : colors.lowMuted }}>
                      {choice.hint}
                    </Text>
                  </View>
                  {chosen ? <Glyph name="check" size={20} color={colors.lowSelectedText} /> : null}
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
    </PopUp>
  );
}
