import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { ExplorePathway } from "@/data/demo";
import { actionUnavailable, banner } from "@/lib/banner";
import { tick } from "@/lib/haptics";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/** One photo tile: the words sit on a dark fade in fixed paper, because the photo stays bright in dark appearance. */
function Tile({ pathway }: { pathway: ExplorePathway }) {
  const colors = useThemeColors();
  return <Pressable testID={`explore-path-${pathway.id}`} accessibilityRole="button"
    accessibilityLabel={`${pathway.title}, ${pathway.note}`} accessibilityHint="Not available yet"
    onPress={() => { tick(); banner.show(actionUnavailable); }}
    className="flex-1 overflow-hidden rounded-[20px] border-[1px] bg-low-media active:opacity-80"
    style={{ aspectRatio: 1, borderColor: colors.lowOutline }}>
    <Image source={pathway.photo} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <LinearGradient pointerEvents="none" colors={[colors.photoScrimClear, colors.photoScrimDeep]} locations={[0.2, 0.65]} style={StyleSheet.absoluteFill} />
    <View className="flex-1 justify-end p-3">
      <Text className={cn(type.cardTitle, "text-paper")}>{pathway.title}</Text>
      <Text className={cn(type.meta, "text-paper")}>{pathway.note}</Text>
    </View>
  </Pressable>;
}

/** The quick ways in at the top of Explore: photo tiles in rows of two. */
export function PathwayTiles({ pathways }: { pathways: ExplorePathway[] }) {
  const rows = pathways.reduce<ExplorePathway[][]>((all, item, i) => (i % 2 === 0 ? [...all, [item]] : [...all.slice(0, -1), [...all[all.length - 1], item]]), []);
  return <View testID="explore-pathways" className="gap-3">
    {rows.map((row) => <View key={row[0].id} className="flex-row gap-3">
      {row.map((pathway) => <Tile key={pathway.id} pathway={pathway} />)}
      {row.length === 1 ? <View className="flex-1" /> : null}
    </View>)}
  </View>;
}
