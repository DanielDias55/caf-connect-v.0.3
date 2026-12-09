import { Text, View } from "react-native";

import { cn } from "@/lib/utils";

/**
 * The 24pt outlined label used on community cards: status badges over the photo and tags under it.
 * `onPhoto` keeps the design's black ink in dark appearance too, because the photo under it stays bright.
 */
export function Pill({ label, strong, onPhoto }: { label: string; strong?: boolean; onPhoto?: boolean }) {
  return (
    <View
      className={cn(
        "min-h-[24px] items-center justify-center rounded-[10px] border-[0.76px] px-4",
        onPhoto ? "border-black/40" : strong ? "border-ink/40" : "border-ink/20",
      )}
    >
      <Text className={cn("font-jakarta text-[11px] leading-[14px]", onPhoto ? "text-black" : "text-ink")}>{label}</Text>
    </View>
  );
}
