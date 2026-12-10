import { Text, View } from "react-native";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import type { CommunityIconName } from "@/components/app/communities/icons";
import type { PageEnding as Ending } from "@/lib/pageEndings";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * The small sign-off at the very bottom of a page: a mark, one line and sometimes one or two next steps.
 * A next step is drawn as a link but is plain text until its flow is approved.
 */
export function PageEnding({ icon, ending, testID = "page-ending" }: { icon: CommunityIconName; ending: Ending; testID?: string }) {
  const colors = useThemeColors();
  return (
    <View testID={testID} className="items-center gap-2 px-6 pb-2 pt-6">
      <View className="flex-row items-center gap-3 self-stretch">
        <View className="h-[1px] flex-1" style={{ backgroundColor: colors.lowOutline }} />
        <FigmaIcon name={icon} width={22} tone="brand" />
        <View className="h-[1px] flex-1" style={{ backgroundColor: colors.lowOutline }} />
      </View>
      <Text className={cn(type.meta, "max-w-[300px] text-center")} style={{ color: colors.lowMuted }}>
        {ending.signature ? `“${ending.note}”` : ending.note}
      </Text>
      {ending.signature ? (
        <Text className={cn(type.badge, "text-center")} style={{ color: colors.lowMuted }}>— {ending.signature}</Text>
      ) : null}
      {ending.link ? (
        <Text className={cn(type.meta, "max-w-[300px] text-center")} style={{ color: colors.lowMuted }}>
          {ending.ask ? `${ending.ask} ` : ""}
          <Text testID={`${testID}-link`} className={cn(type.chip, "text-brand-deep underline")}>{ending.link}</Text>
          {ending.altLink ? " or " : ""}
          {ending.altLink ? <Text testID={`${testID}-alt-link`} className={cn(type.chip, "text-brand-deep underline")}>{ending.altLink}</Text> : null}
          {ending.tail ? ` ${ending.tail}` : ""}
        </Text>
      ) : null}
    </View>
  );
}
