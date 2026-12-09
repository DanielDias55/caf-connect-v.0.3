import { Image } from "expo-image";
import { Text, View } from "react-native";

import { initials } from "@/lib/communityDetail";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";

/** A person shown by their profile picture, or by their initials on the soft chip tone when they have none. */
export function Avatar({ name, photo, size = 44 }: { name: string; photo?: number; size?: number }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={name} className="items-center justify-center overflow-hidden rounded-full border-[1px]"
    style={{ width: size, height: size, backgroundColor: colors.lowChip, borderColor: colors.lowOutline }}>
    {photo ? <Image source={photo} contentFit="cover" style={{ width: size, height: size }} /> : size >= 32 ? <Text className={type.badge} style={{ color: colors.lowBody }}>{initials(name)}</Text> : null}
  </View>;
}
