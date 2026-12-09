import { Text, View } from "react-native";

import { cn } from "@/lib/utils";

const surface = {
  // Quiet espresso tint: the tags under a card's photo.
  tag: "bg-ink/[0.06]",
  // Custard label over a photo; fixed colours, because the photo under it stays bright in dark appearance too.
  badge: "bg-custard/95",
  // What is new: the page's strongest label, custard on espresso (17.7:1).
  accent: "bg-espresso",
};

const ink = {
  tag: "font-jakarta text-ink/80",
  badge: "font-jakarta-medium text-espresso",
  accent: "font-jakarta-semibold text-custard",
};

/** The small rounded label used on community cards: status badges over the photo and tags under it. */
export function Pill({ label, tone = "tag" }: { label: string; tone?: keyof typeof surface }) {
  return (
    <View className={cn("min-h-[26px] items-center justify-center rounded-[10px] px-3", surface[tone])}>
      <Text className={cn("text-[11px] leading-[14px]", ink[tone])}>{label}</Text>
    </View>
  );
}
