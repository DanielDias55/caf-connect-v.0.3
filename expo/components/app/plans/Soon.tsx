import { type ReactNode, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Rect } from "react-native-svg";

import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * The dashed outline of something unfinished, drawn as a vector behind its content: a dashed border with rounded
 * corners turns solid (or disappears) on iOS and Android, so the outline cannot be a border style.
 */
export function DashedOutline({ radius, color }: { radius: number; color: string }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  return <View style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]}
    onLayout={(event) => setSize({ width: event.nativeEvent.layout.width, height: event.nativeEvent.layout.height })}>
    {size.width > 1 && size.height > 1 ? (
      <Svg width={size.width} height={size.height}>
        <Rect x={0.5} y={0.5} width={size.width - 1} height={size.height - 1} rx={Math.min(radius, (size.height - 1) / 2)}
          stroke={color} strokeWidth={1} strokeDasharray="4 3" fill="none" />
      </Svg>
    ) : null}
  </View>;
}

/** The small "Soon" mark on anything that is drawn but does not work yet. */
export function SoonTag() {
  const colors = useThemeColors();
  return <View className="min-h-[20px] items-center justify-center px-2">
    <DashedOutline radius={999} color={colors.lowMuted} />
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
    className={cn("min-h-[44px] flex-row items-center justify-center gap-2 px-3", className)}>
    <DashedOutline radius={12} color={colors.lowOutline} />
    {children}
    <SoonTag />
  </View>;
}
