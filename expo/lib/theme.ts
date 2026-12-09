import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f2f2f7",
    foreground: "#000000",
    card: "#ffffff",
    cardForeground: "#000000",
    primary: "#0040dd",
    primaryForeground: "#ffffff",
    secondary: "#e5e5ea",
    secondaryForeground: "#000000",
    muted: "#e5e5ea",
    mutedForeground: "#5c5c61",
    destructive: "#d70015",
    destructiveForeground: "#ffffff",
    border: "#e7e7e8",
    input: "#e5e5ea",
    // Line icons: charcoal ink, the terracotta accent (3.2:1 on white), and the fixed ink for icons on a paper
    // button over a photo.
    iconTint: "#1c1c1e",
    iconBrand: "#e26d28",
    iconOnPhoto: "#1c1c1e",
    // Faint lift under the white cards.
    cardShadow: "rgba(0, 0, 0, 0.05)",
    // Bottom bar: white surface, charcoal for the selected page, grey (5.3:1) for the rest.
    tabBar: "#ffffff",
    tabActive: "#1c1c1e",
    tabInactive: "#6b6b70",
    tabIndicator: "#efeeeb",
  },
  dark: {
    background: "#000000",
    foreground: "#ffffff",
    card: "#1c1c1e",
    cardForeground: "#ffffff",
    primary: "#409cff",
    primaryForeground: "#000000",
    secondary: "#2c2c2e",
    secondaryForeground: "#ffffff",
    muted: "#2c2c2e",
    mutedForeground: "#98989d",
    destructive: "#ff453a",
    destructiveForeground: "#000000",
    border: "#38383a",
    input: "#2c2c2e",
    iconTint: "#f5f5f2",
    iconBrand: "#f0935a",
    iconOnPhoto: "#1c1c1e",
    cardShadow: "rgba(0, 0, 0, 0.5)",
    tabBar: "#1c1c1e",
    tabActive: "#f5f5f2",
    tabInactive: "#a1a1a6",
    tabIndicator: "#2c2c2e",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
