import { NativeTabs } from "expo-router/native-tabs";
import { Platform } from "react-native";

import { usePlatformTabsOptions } from "@/components/native";
import { tabs } from "@/lib/tabs";
import { notifyUnavailable } from "@/lib/unavailable";
import { useThemeColors } from "@/lib/theme";
import { tabLabel } from "@/lib/typography";

export default function TabsLayout() {
  const platform = usePlatformTabsOptions();
  const colors = useThemeColors();
  // Line height is left to each platform's bar.
  const label = { fontFamily: tabLabel.fontFamily, fontSize: tabLabel.fontSize };
  // Android's bar is an opaque surface, so it takes the brand colours; iOS keeps its glass and only takes the tint.
  const android =
    Platform.OS === "android"
      ? {
          backgroundColor: colors.tabBar,
          rippleColor: colors.tabIndicator,
          iconColor: { default: colors.tabInactive, selected: colors.tabActive },
          labelStyle: { default: { ...label, color: colors.tabInactive }, selected: { ...label, color: colors.tabActive } },
        }
      : null;
  return (
    <NativeTabs
      {...platform}
      {...android}
      tintColor={colors.tabActive}
      indicatorColor={colors.tabIndicator}
      labelStyle={label}
      labelVisibilityMode="labeled"
    >
      {tabs.map((tab) => (
        // A page that is not built yet stays visible but cannot be selected; the bar dims it and a tap only shows the notification.
        <NativeTabs.Trigger key={tab.name} name={tab.name} disabled={tab.unavailable === true}
          listeners={tab.unavailable ? { tabPress: () => notifyUnavailable() } : undefined}>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
          <NativeTabs.Trigger.Label>{tab.title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
