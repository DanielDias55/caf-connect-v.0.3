import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/lib/theme";

export type CommunitiesView = "discover" | "mine";

/** The switch under the page title: communities to join, or the ones the member belongs to (with their number). */
export function ViewToggle({ view, onChange, joined }: { view: CommunitiesView; onChange: (view: CommunitiesView) => void; joined: number }) {
  const colors = useThemeColors();
  const options: { id: CommunitiesView; label: string; count?: number }[] = [
    { id: "discover", label: "Discover" },
    { id: "mine", label: "My communities", count: joined },
  ];
  return (
    <View accessibilityRole="tablist" className="mt-4 flex-row gap-1 rounded-full p-1" style={{ backgroundColor: colors.lowChip }}>
      {options.map((option) => {
        const selected = option.id === view;
        const color = selected ? colors.lowSelectedText : colors.lowBody;
        return (
          <Pressable
            key={option.id}
            testID={`view-${option.id}`}
            aria-selected={selected}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={option.count === undefined ? option.label : `${option.label}, ${option.count}`}
            onPress={() => onChange(option.id)}
            style={{
              backgroundColor: selected ? colors.lowSelected : colors.lowChip,
              borderColor: selected ? colors.lowSelectedOutline : colors.lowChip,
            }}
            className="min-h-[44px] flex-1 flex-row items-center justify-center gap-2 rounded-full border-[1px] px-3 active:opacity-80"
          >
            <Text numberOfLines={1} className="font-jakarta-medium text-[14px] leading-[20px]" style={{ color }}>
              {option.label}
            </Text>
            {option.count === undefined ? null : (
              <View className="min-w-[22px] items-center rounded-full px-[6px] py-[1px]" style={{ backgroundColor: colors.lowCard }}>
                <Text className="font-jakarta-semibold text-[12px] leading-[16px]" style={{ color }}>
                  {option.count}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
