import { type ReactNode, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Svg, { Rect } from "react-native-svg";

import { useThemeColors } from "@/lib/theme";
import { notifyUnavailable } from "@/lib/unavailable";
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

/**
 * A control that is not built yet: a dashed outline and quieter content, with no "Soon" word, so it is never
 * mistaken for something that works. A tap only shows the "Action unavailable" notification.
 */
export function Unfinished({ label, children, className, testID }: { label: string; children: ReactNode; className?: string; testID?: string }) {
  const colors = useThemeColors();
  return <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={`${label}, unavailable`} onPress={notifyUnavailable}
    className={cn("min-h-[44px] flex-row items-center justify-center gap-2 px-3 active:opacity-70", className)}>
    <DashedOutline radius={12} color={colors.lowOutline} />
    {children}
  </Pressable>;
}
