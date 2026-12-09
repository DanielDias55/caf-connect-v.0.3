import { Image } from "expo-image";

import { useThemeColors } from "@/lib/theme";

import { communityIcons, type CommunityIconName } from "./icons";

/** One of the Figma line icons at its design size, tinted so it stays visible in dark appearance. */
export function FigmaIcon({ name, width, height = width }: { name: CommunityIconName; width: number; height?: number }) {
  const colors = useThemeColors();
  return (
    <Image
      source={communityIcons[name]}
      style={{ width, height }}
      contentFit="contain"
      tintColor={colors.iconTint}
      accessible={false}
    />
  );
}
