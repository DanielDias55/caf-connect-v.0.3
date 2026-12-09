import { Text, View } from "react-native";

import { initials } from "@/lib/communityDetail";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";

/** A person shown by their initials on the soft chip tone, until members have photos. */
export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={name} className="items-center justify-center rounded-full border-[1px]"
    style={{ width: size, height: size, backgroundColor: colors.lowChip, borderColor: colors.lowOutline }}>
    {size >= 32 ? <Text className={type.badge} style={{ color: colors.lowBody }}>{initials(name)}</Text> : null}
  </View>;
}
