import { Pressable, Text, View } from "react-native";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import type { CommunityIconName } from "@/components/app/communities/icons";
import { tick } from "@/lib/haptics";
import type { PageEnding as Ending } from "@/lib/pageEndings";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { notifyUnavailable } from "@/lib/unavailable";
import { cn } from "@/lib/utils";

/**
 * The small sign-off at the very bottom of a page: a mark, one line and sometimes one or two next steps.
 * Every next step is a control: one without a destination yet (the inline `link`, or a button given no handler) shows the
 * "Action unavailable" notification.
 */
export function PageEnding({ icon, ending, onButton, onSecondButton, onAltLink, testID = "page-ending" }: {
  icon: CommunityIconName;
  ending: Ending;
  /** What the button does; without it the button shows the "Action unavailable" notification. */
  onButton?: () => void;
  onSecondButton?: () => void;
  onAltLink?: () => void;
  testID?: string;
}) {
  const colors = useThemeColors();
  const run = (step?: () => void) => () => {
    if (!step) return notifyUnavailable();
    tick();
    step();
  };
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
        // The whole line is the target, 44 tall without pushing the lines apart; its destination is not built yet.
        <Pressable testID={`${testID}-link`} accessibilityRole="link"
          accessibilityLabel={`${ending.ask ? `${ending.ask} ` : ""}${ending.link}, unavailable`}
          onPress={notifyUnavailable}
          className="-my-[10px] min-h-[44px] max-w-[300px] items-center justify-center px-2 active:opacity-60">
          <Text className={cn(type.meta, "text-center")} style={{ color: colors.lowMuted }}>
            {ending.ask ? `${ending.ask} ` : ""}
            <Text className={cn(type.chip, "text-brand-deep underline")}>{ending.link}</Text>
          </Text>
        </Pressable>
      ) : null}
      {ending.button ? (
        <View className="items-center self-stretch pt-1">
          {ending.ask ? <Text className={cn(type.meta, "pb-3 text-center")} style={{ color: colors.lowMuted }}>{ending.ask}</Text> : null}
          <Pressable testID={`${testID}-button`} accessibilityRole="button" accessibilityLabel={ending.button}
            onPress={run(onButton)}
            className="min-h-[48px] w-full max-w-[300px] flex-row items-center justify-center rounded-[14px] border-[1px] border-low-outline bg-low-card px-6 active:opacity-80">
            <Text className={cn(type.supportingStrong, "text-ink")}>{ending.button}</Text>
          </Pressable>
          {ending.secondButton ? (
            <Pressable testID={`${testID}-second-button`} accessibilityRole="button" accessibilityLabel={ending.secondButton}
              onPress={run(onSecondButton)}
              className="mt-2 min-h-[48px] w-full max-w-[300px] flex-row items-center justify-center rounded-[14px] border-[1px] border-low-outline bg-low-card px-6 active:opacity-80">
              <Text className={cn(type.supportingStrong, "text-ink")}>{ending.secondButton}</Text>
            </Pressable>
          ) : null}
          {ending.altLink ? (
            // The whole row is the target, not the underlined words alone.
            <Pressable testID={`${testID}-alt-link`} accessibilityRole="link"
              accessibilityLabel={`Or ${ending.altLink}${ending.tail ? ` ${ending.tail}` : ""}`}
              onPress={run(onAltLink)}
              className="mt-2 min-h-[48px] w-full max-w-[300px] items-center justify-center px-2 active:opacity-60">
              <Text className={cn(type.supporting, "text-center")} style={{ color: colors.lowMuted }}>
                or <Text className={cn(type.supportingStrong, "text-brand-deep underline")}>{ending.altLink}</Text>
                {ending.tail ? ` ${ending.tail}` : ""}
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}
