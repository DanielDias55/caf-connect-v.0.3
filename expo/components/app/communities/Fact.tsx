import { Text, View } from "react-native";

import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { CardIcon } from "./CardIcon";
import { FigmaIcon } from "./FigmaIcon";

/** One fact about a community in its own small box with a line icon: members, location or who it is for. */
export function Fact({ icon, label, describe }: { icon: "members" | "location" | "person"; label: string; describe?: string }) {
  const colors = useThemeColors();
  return <View accessible accessibilityLabel={describe ?? label} className="min-h-[36px] flex-row items-center gap-2 rounded-[10px] px-2 py-1" style={{ backgroundColor: colors.lowChip }}>
    {icon === "location" ? <FigmaIcon name="location" width={16} /> : <CardIcon name={icon} size={16} />}
    <Text className={type.chip} style={{ color: colors.lowBody }}>{label}</Text>
  </View>;
}
