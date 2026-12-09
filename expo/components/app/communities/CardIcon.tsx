import Svg, { Circle, Path } from "react-native-svg";
import { useThemeColors } from "@/lib/theme";

/** Small line icons, matching the rounded outlines of the card's topic marks. */
export function CardIcon({ name, onPhoto = false, size = 18 }: { name: "members" | "cost" | "calendar" | "play" | "lock"; onPhoto?: boolean; size?: number }) {
  const colors = useThemeColors();
  const color = onPhoto ? colors.iconOnPhoto : colors.iconTint;
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    {name === "members" ? <><Circle cx={9} cy={7} r={3} /><Path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2" /></> : null}
    {name === "cost" ? <><Circle cx={12} cy={12} r={9} /><Path d="m8 12 3 3 5-6" /></> : null}
    {name === "calendar" ? <><Path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></> : null}
    {name === "lock" ? <Path d="M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1ZM8 11V8a4 4 0 0 1 8 0v3" /> : null}
    {name === "play" ? <Path d="m9 5 10 7-10 7Z" /> : null}
  </Svg>;
}
