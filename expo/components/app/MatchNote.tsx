import { Text, View } from "react-native";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * Why a card is shown to the reader ("Matches your interest in Sports"). It sits on the page just under its card,
 * never inside it, so the card holds only what the community or plan says about itself. It is as wide as its card and
 * drawn in the card's own neutral tones (card surface, outline, body text); only the icon carries the accent.
 */
export function MatchNote({ text, testID }: { text: string; testID?: string }) {
  return <View
    testID={testID}
    className="min-h-[36px] flex-row items-center gap-2 self-stretch rounded-[12px] border border-low-outline bg-low-card px-3 py-1.5"
  >
    <FigmaIcon name="discovery" width={18} tone="brand" />
    <Text className={cn(type.chip, "flex-1 text-low-body")}>{text}</Text>
  </View>;
}
