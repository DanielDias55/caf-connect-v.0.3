import Svg, { G, Path } from "react-native-svg";

import { useThemeColors } from "@/lib/theme";

import { communityIcons, type CommunityIconName, type TracedIcon } from "./icons";

/** One of the Figma line icons at its design size, in the icon colour of the current appearance. */
export function FigmaIcon({ name, width, height = width }: { name: CommunityIconName; width: number; height?: number }) {
  const colors = useThemeColors();
  const icon: TracedIcon = communityIcons[name];
  const [w, h] = icon.size;
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${w} ${h}`} opacity={icon.opacity}>
      {/* The tracer's coordinates are tenths of a unit with the y axis pointing up. */}
      <G transform={`translate(0 ${h}) scale(0.1 -0.1)`} fill={colors.iconTint}>
        {icon.paths.map((d, i) => (
          <Path key={i} d={d} />
        ))}
      </G>
    </Svg>
  );
}
