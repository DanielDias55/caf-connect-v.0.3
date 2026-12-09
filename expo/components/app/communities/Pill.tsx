import { Text, View } from "react-native";

import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const surface = {
  // Solid quiet grey from the theme: the tags under a card's photo.
  tag: "",
  // Paper label over a photo; fixed colours, because the photo under it stays bright in dark appearance too.
  badge: "bg-paper",
  // What is new: the page's strongest label, paper on charcoal (17:1).
  accent: "bg-charcoal",
};

const ink = {
  tag: "font-jakarta",
  badge: "font-jakarta-medium text-charcoal",
  accent: "font-jakarta-semibold text-paper",
};

/** The small rounded label used on community cards: status badges over the photo and tags under it. */
export function Pill({ label, tone = "tag" }: { label: string; tone?: keyof typeof surface }) {
  const colors = useThemeColors();
  return (
    <View
      className={cn("min-h-[26px] items-center justify-center rounded-[10px] px-3", surface[tone])}
      style={tone === "tag" ? { backgroundColor: colors.lowChip } : undefined}
    >
      <Text className={cn("text-[12px] leading-[16px]", ink[tone])} style={tone === "tag" ? { color: colors.lowBody } : undefined}>{label}</Text>
    </View>
  );
}
