import { useEffect, useSyncExternalStore } from "react";
import { AccessibilityInfo, Pressable, Text, View } from "react-native";
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { banner, BANNER_MS, type ShownBanner } from "@/lib/banner";
import { useReduceMotion } from "@/lib/motion";
import { useThemeColors } from "@/lib/theme";
import { type } from "@/lib/typography";
import { cn } from "@/lib/utils";

import { AppLogo, LOGO_RATIO } from "./AppLogo";

const LEAVE_MS = 200;
// The title's line height (`type.action`), which the logo mark matches.
const TITLE_LINE = 22;
// Far enough to carry the banner and the status bar's height off the top edge.
const TRAVEL = 220;

/** Mounted once in the root layout: shows the current banner under the status bar, on every screen. */
export function TopBannerHost() {
  const item = useSyncExternalStore(banner.subscribe, banner.get, banner.get);
  return item ? <BannerView key={item.id} item={item} /> : null;
}

function BannerView({ item }: { item: ShownBanner }) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();
  const shown = useSharedValue(0);

  const leave = () => {
    shown.value = withTiming(0, { duration: LEAVE_MS, easing: Easing.in(Easing.cubic), reduceMotion: ReduceMotion.Never });
    setTimeout(() => banner.dismiss(item.id), LEAVE_MS);
  };

  useEffect(() => {
    shown.value = withTiming(1, { duration: 320, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.Never });
    AccessibilityInfo.announceForAccessibility(`${item.title}. ${item.body}`);
    const timer = setTimeout(leave, BANNER_MS);
    return () => clearTimeout(timer);
    // Runs once per banner: each banner is its own keyed view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const motion = useAnimatedStyle(() => ({
    opacity: shown.value,
    transform: [{ translateY: reduceMotion ? 0 : (shown.value - 1) * TRAVEL }],
  }));

  // Inline position: an animated view drops an absolute className.
  return <Animated.View pointerEvents="box-none"
    style={[{ position: "absolute", left: 12, right: 12, top: insets.top + 8, zIndex: 900, alignItems: "center" }, motion]}>
    <Pressable testID="top-banner" accessibilityRole="alert" accessibilityLiveRegion="polite"
      accessibilityLabel={`${item.title}. ${item.body}`} accessibilityHint="Tap to dismiss" onPress={leave}
      className="w-full max-w-[480px] flex-row items-start gap-3 rounded-[18px] border-[1px] p-3 active:opacity-90"
      style={{ backgroundColor: colors.lowCard, borderColor: colors.lowOutline, boxShadow: colors.tabShadow }}>
      {/* The mark sits in the top left corner, exactly as tall as the title's line so the two are level. */}
      <AppLogo size={TITLE_LINE * LOGO_RATIO} />
      <View className="flex-1">
        <Text testID="top-banner-title" className={cn(type.action, "text-ink")}>{item.title}</Text>
        <Text testID="top-banner-body" className={cn(type.meta, "text-low-muted")}>{item.body}</Text>
      </View>
    </Pressable>
  </Animated.View>;
}
