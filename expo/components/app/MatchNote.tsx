import { Text, View } from "react-native";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * Why a card is shown to the reader ("Matches your interest in Sports"). It sits on the page just under its card,
 * never inside it, so the card holds only what the community or plan says about itself. It is a small label that hugs
 * its text: the soft accent tint with an accent hairline, so it reads as a part of the page and not as loose text.
 */
export function MatchNote({ text, testID }: { text: string; testID?: string }) {
  const colors = useThemeColors();
  return <View
    testID={testID}
    className="min-h-[32px] max-w-full flex-row items-center gap-2 self-start rounded-[10px] border border-brand/30 px-3 py-1"
    style={{ backgroundColor: colors.lowSelected }}
  >
    <FigmaIcon name="discovery" width={18} tone="brand" />
    <Text className={cn(type.chip, "shrink")} style={{ color: colors.lowSelectedText }}>{text}</Text>
  </View>;
}
