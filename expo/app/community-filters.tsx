import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { FigmaIcon } from "@/components/app/communities/FigmaIcon";
import { ChoicePill, ChoiceRow, FilterSection, Glyph, MarkRow, SubLabel } from "@/components/app/communities/FilterControls";
import { city, communities } from "@/data/demo";
import {
  accessibilityOptions,
  atmospheres,
  commitmentOptions,
  type CommunityFilters,
  communityTypes,
  defaultFilters,
  distanceOptions,
  filterCommunities,
  interestAreas,
  joiningOptions,
  languageOptions,
  rhythmOptions,
  toggleChoice,
} from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { project, tempo } from "@/lib/motion";
import { useAppColorScheme, useThemeColors } from "@/lib/theme";

/** How much of the screen the panel covers. */
const PANEL_FRACTION = 0.85;
const PANEL_RADIUS = 24;
const settle = { duration: tempo.card, dampingRatio: 1 } as const;

function resultsLabel(count: number): string {
  if (count === 0) return "No matching communities";
  return count === 1 ? "Show 1 community" : `Show ${count} communities`;
}

/**
 * The Communities filter panel: slides up over the blurred page. Choices are a draft until "Show…" is pressed;
 * closing any other way (the cross, the blurred area, a drag down) discards them.
 */
export default function CommunityFiltersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const scheme = useAppColorScheme();
  const { height: screen } = useWindowDimensions();
  const height = Math.round(screen * PANEL_FRACTION);
  const { query, filters } = useCommunitySearch();
  const [draft, setDraft] = useState<CommunityFilters>(filters);
  const count = filterCommunities(communities, query, draft).length;

  // 0 while the panel is below the screen, 1 once it is up; `drag` is how far the finger has pulled it down.
  const open = useSharedValue(0);
  const drag = useSharedValue(0);
  const left = useRef(false);

  useEffect(() => {
    open.value = withSpring(1, settle);
  }, [open]);

  const leave = useCallback(() => {
    if (left.current) return;
    left.current = true;
    router.back();
  }, [router]);

  const close = useCallback(() => {
    open.value = withSpring(0, settle, () => {
      scheduleOnRN(leave);
    });
  }, [open, leave]);

  const pan = usePanGesture({
    activeOffsetY: [-8, 8],
    onUpdate: (e) => {
      "worklet";
      drag.value = Math.max(0, e.translationY);
    },
    onDeactivate: (e) => {
      "worklet";
      if (drag.value + project(e.velocityY) > height * 0.4) {
        open.value = withSpring(0, settle, () => {
          scheduleOnRN(leave);
        });
      } else {
        drag.value = withSpring(0, settle);
      }
    },
  });

  const panelStyle = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - open.value) * height + drag.value }] }));
  const backdropStyle = useAnimatedStyle(() => ({ opacity: open.value * (1 - Math.min(1, drag.value / height)) }));

  return (
    <View className="flex-1 justify-end">
      <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
        {/* Android has no reliable live blur, so the page behind is only dimmed there. */}
        {Platform.OS === "android" ? null : <BlurView intensity={45} tint={scheme} style={StyleSheet.absoluteFill} />}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.scrim }]} />
        <Pressable accessibilityRole="button" accessibilityLabel="Dismiss filters" onPress={close} style={StyleSheet.absoluteFill} />
      </Animated.View>

      <Animated.View
        accessibilityViewIsModal
        style={[
          {
            height,
            overflow: "hidden",
            borderTopLeftRadius: PANEL_RADIUS,
            borderTopRightRadius: PANEL_RADIUS,
            backgroundColor: colors.lowBackground,
          },
          panelStyle,
        ]}
      >
        {/* The handle and title row are what the finger drags; the choices below scroll on their own. */}
        <GestureDetector gesture={pan}>
          <View>
            <View className="items-center pt-2">
              <View className="h-[5px] w-[36px] rounded-full" style={{ backgroundColor: colors.lowOutline }} />
            </View>
            <View className="flex-row items-center justify-between pb-1 pl-5 pr-2 pt-2">
              <Text accessibilityRole="header" className="flex-1 font-jakarta-medium text-[20px] leading-[25px] text-ink">
                Filter communities
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close filters"
                onPress={close}
                className="h-[44px] w-[44px] items-center justify-center rounded-full active:opacity-60"
              >
                <Glyph name="close" size={20} color={colors.iconTint} />
              </Pressable>
            </View>
          </View>
        </GestureDetector>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }}>
          <FilterSection title="Interests" first>
            <ChoiceRow>
              {interestAreas.map((area) => (
                <ChoicePill
                  key={area}
                  kind="checkbox"
                  label={area}
                  selected={draft.areas.includes(area)}
                  onPress={() => setDraft((current) => toggleChoice(current, "areas", area))}
                />
              ))}
            </ChoiceRow>
          </FilterSection>

          <FilterSection title="Community type">
            <ChoiceRow>
              {communityTypes.map((type) => (
                <ChoicePill
                  key={type}
                  kind="checkbox"
                  label={type}
                  selected={draft.types.includes(type)}
                  onPress={() => setDraft((current) => toggleChoice(current, "types", type))}
                />
              ))}
            </ChoiceRow>
          </FilterSection>

          <FilterSection title="Atmosphere">
            <ChoiceRow>
              {atmospheres.map((mood) => (
                <ChoicePill
                  key={mood}
                  kind="checkbox"
                  label={mood}
                  selected={draft.atmosphere.includes(mood)}
                  onPress={() => setDraft((current) => toggleChoice(current, "atmosphere", mood))}
                />
              ))}
            </ChoiceRow>
          </FilterSection>

          <FilterSection title="Practical preferences">
            <SubLabel title="Location" first />
            <View className="mb-1 flex-row items-center gap-2">
              <FigmaIcon name="location" width={20} height={19} />
              <Text className="font-jakarta-medium text-[14px] leading-[20px] text-ink">{city}</Text>
            </View>
            {distanceOptions.map((option) => (
              <MarkRow
                key={option.value}
                kind="radio"
                label={option.label}
                selected={draft.distance === option.value}
                onPress={() => setDraft((current) => ({ ...current, distance: option.value }))}
              />
            ))}

            <SubLabel title="Language" />
            <ChoiceRow>
              {languageOptions.map((option) => (
                <ChoicePill
                  key={option.value}
                  kind="checkbox"
                  label={option.label}
                  selected={draft.languages.includes(option.value)}
                  onPress={() => setDraft((current) => toggleChoice(current, "languages", option.value))}
                />
              ))}
            </ChoiceRow>

            <SubLabel title="Joining" />
            {joiningOptions.map((option) => (
              <MarkRow
                key={option.value}
                kind="checkbox"
                label={option.label}
                selected={draft[option.value]}
                onPress={() => setDraft((current) => ({ ...current, [option.value]: !current[option.value] }))}
              />
            ))}

            <SubLabel title="Commitment level" />
            <ChoiceRow>
              {commitmentOptions.map((option) => (
                <ChoicePill
                  key={option.value}
                  kind="checkbox"
                  label={option.label}
                  selected={draft.commitment.includes(option.value)}
                  onPress={() => setDraft((current) => toggleChoice(current, "commitment", option.value))}
                />
              ))}
            </ChoiceRow>

            <SubLabel title="Meeting frequency" />
            <ChoiceRow>
              {rhythmOptions.map((option) => (
                <ChoicePill
                  key={option.value}
                  kind="checkbox"
                  label={option.label}
                  selected={draft.rhythm.includes(option.value)}
                  onPress={() => setDraft((current) => toggleChoice(current, "rhythm", option.value))}
                />
              ))}
            </ChoiceRow>

            <SubLabel title="Accessibility" />
            <ChoiceRow>
              {accessibilityOptions.map((option) => (
                <ChoicePill
                  key={option.value}
                  kind="checkbox"
                  label={option.label}
                  selected={draft[option.value]}
                  onPress={() => setDraft((current) => ({ ...current, [option.value]: !current[option.value] }))}
                />
              ))}
            </ChoiceRow>
            <Text className="mt-3 font-jakarta text-[12px] leading-[16px]" style={{ color: colors.lowMuted }}>
              Accessibility details are provided by each community’s organiser.
            </Text>
          </FilterSection>
        </ScrollView>

        <View
          className="flex-row items-center gap-3 border-t-[1px] bg-low-card px-5 pt-3"
          style={{ borderColor: colors.lowOutline, paddingBottom: Math.max(insets.bottom, 12) }}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => setDraft(defaultFilters)}
            className="min-h-[52px] items-center justify-center px-2 active:opacity-60"
          >
            <Text className="font-jakarta-medium text-[14px] leading-[20px] text-brand-deep underline">Clear all</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              communitySearch.setFilters(draft);
              close();
            }}
            className="min-h-[52px] flex-1 items-center justify-center rounded-[14px] bg-ink px-4 active:opacity-80"
          >
            <Text className="font-jakarta-semibold text-[14px] leading-[20px] text-low-card">{resultsLabel(count)}</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}
