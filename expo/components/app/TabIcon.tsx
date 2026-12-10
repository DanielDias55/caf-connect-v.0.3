import type { ColorValue } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";

export type TabIconName = "explore" | "plans" | "communities" | "profile";

/** The bottom bar's line icons on a 24-unit grid, drawn as round-capped strokes so they follow light and dark. */
export function TabIcon({ name, color, size = 24, focused = false }: { name: TabIconName; color: ColorValue; size?: number; focused?: boolean }) {
  const line = {
    stroke: color,
    strokeWidth: focused ? 1.9 : 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "explore" ? (
        <>
          <Circle cx={12} cy={12} r={9} {...line} />
          <Ellipse cx={12} cy={12} rx={3.7} ry={2.3} transform="rotate(-45 12 12)" {...line} />
        </>
      ) : null}
      {name === "plans" ? (
        <>
          <Path d="M9.5 5.5h5A5.5 5.5 0 0 1 20 11v4a5.5 5.5 0 0 1-5.5 5.5h-5A5.5 5.5 0 0 1 4 15v-4a5.5 5.5 0 0 1 5.5-5.5z" {...line} />
          <Path d="M4.4 10h15.2M8.5 3v3.5M15.5 3v3.5" {...line} />
        </>
      ) : null}
      {name === "communities" ? (
        <>
          <Circle cx={9.5} cy={7.75} r={3.25} {...line} />
          <Path d="M3.5 20v-1.25a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5V20z" {...line} />
          <Path d="M15.25 4.75a3.25 3.25 0 0 1 0 6M17.6 14.1a5 5 0 0 1 2.9 4.65V20h-2" {...line} />
        </>
      ) : null}
      {name === "profile" ? (
        <>
          <Circle cx={12} cy={7.75} r={3.5} {...line} />
          <Path d="M5 20v-1a5.25 5.25 0 0 1 5.25-5.25h3.5A5.25 5.25 0 0 1 19 19v1z" {...line} />
        </>
      ) : null}
    </Svg>
  );
}
