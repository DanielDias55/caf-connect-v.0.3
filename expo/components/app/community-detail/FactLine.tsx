import { Text, View } from "react-native";

import { CardIcon } from "@/components/app/communities/CardIcon";
import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";

export interface FactItem { icon: "members" | "location" | "person"; label: string; describe?: string }

/** A community's facts as one quiet line under its name: icon and words, no box, wrapping when the text is large. */
export function FactLine({ facts }: { facts: readonly FactItem[] }) {
  const colors = useThemeColors();
  return <View testID="detail-facts" className="flex-row flex-wrap gap-x-4 gap-y-1">
    {facts.map((fact) => <View key={fact.icon} accessible accessibilityLabel={fact.describe ?? fact.label} className="min-h-[22px] flex-row items-center gap-1">
      {fact.icon === "location" ? <FigmaIcon name="location" width={16} /> : <CardIcon name={fact.icon} size={16} />}
      <Text className={type.meta} style={{ color: colors.lowBody }}>{fact.label}</Text>
    </View>)}
  </View>;
}
