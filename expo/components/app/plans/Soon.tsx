import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** The small "Soon" mark on anything that is drawn but does not work yet. */
export function SoonTag() {
  const colors = useThemeColors();
  return <View className="min-h-[20px] items-center justify-center rounded-full border-[1px] border-dashed px-2" style={{ borderColor: colors.lowMuted }}>
    <Text className="font-jakarta-medium text-[12px] leading-[16px]" style={{ color: colors.lowMuted }}>Soon</Text>
  </View>;
}

/**
 * A control that is not built yet: a dashed outline, quieter content and the "Soon" mark, so it is never mistaken
 * for something that works. Not pressable; screen readers hear "coming soon".
 */
export function Unfinished({ label, children, className, testID }: { label: string; children: ReactNode; className?: string; testID?: string }) {
  const colors = useThemeColors();
  return <View testID={testID} accessible accessibilityLabel={`${label}, coming soon`} accessibilityState={{ disabled: true }}
    className={cn("min-h-[44px] flex-row items-center justify-center gap-2 rounded-[12px] border-[1px] border-dashed px-3", className)}
    style={{ borderColor: colors.lowOutline }}>
    {children}
    <SoonTag />
  </View>;
}
