import { useState } from "react";
import { View } from "react-native";
import Animated, { type SharedValue, useAnimatedReaction, useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { PLANS_MARGIN, PlanSearchControls } from "@/components/app/plans/PlansHeader";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";

/**
 * The search box and quick filters again, in a bar that slides down from under the status bar when the person
 * scrolls back up the feed and slides away on the way down. `shown` is how many points of it are out
 * (`revealed` in `lib/planReveal.ts`); this reports its own height into `height`.
 */
export function RevealBar({ shown, height }: { shown: SharedValue<number>; height: SharedValue<number> }) {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  // Only reachable by touch and screen readers while some of it is out.
  const [out, setOut] = useState(false);
  useAnimatedReaction(() => shown.value > 0, (now, before) => {
    if (now !== before) scheduleOnRN(setOut, now);
  });
  // Every property the animation moves lives here; nothing static sets transform or opacity.
  const slide = useAnimatedStyle(() => ({ transform: [{ translateY: shown.value - height.value }] }));
  const cover = useAnimatedStyle(() => ({ opacity: height.value > 0 ? Math.min(1, shown.value / height.value) : 0 }));
  return (
    <>
      {/* The feed scrolls under the status bar; this keeps cards from showing above the bar while it is out. */}
      <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, right: 0, top: 0, height: insets.top, backgroundColor: colors.lowBackground }, cover]} />
      {/* Clipped at the status bar, so the bar comes out from under it instead of over the clock. */}
      <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, top: insets.top, overflow: "hidden" }}>
        <Animated.View testID="plans-reveal-bar" pointerEvents={out ? "auto" : "none"}
          accessibilityElementsHidden={!out} importantForAccessibility={out ? "auto" : "no-hide-descendants"} aria-hidden={!out}
          onLayout={(event) => { height.value = event.nativeEvent.layout.height; }}
          style={[{ borderBottomWidth: 1, backgroundColor: colors.lowBackground, borderColor: colors.lowOutline }, slide]}>
          <View style={{ ...readable, paddingHorizontal: PLANS_MARGIN, paddingTop: 8, paddingBottom: 10 }}>
            <PlanSearchControls prefix="pinned-" />
          </View>
        </Animated.View>
      </View>
    </>
  );
}
