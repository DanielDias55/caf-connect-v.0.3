import { Text, View } from "react-native";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * Why a card is shown to the reader ("Matches your interest in Sports"). It sits on the page just under its card,
 * never inside it, so the card holds only what the community or plan says about itself.
 */
export function MatchNote({ text, testID }: { text: string; testID?: string }) {
  return <View testID={testID} className="min-h-[22px] flex-row items-center gap-2 px-2">
    <FigmaIcon name="discovery" width={18} tone="brand" />
    <Text className={cn(type.chip, "flex-1 text-brand-deep")}>{text}</Text>
  </View>;
}
