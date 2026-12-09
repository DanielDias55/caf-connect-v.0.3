import { useState } from "react";
import { Text } from "react-native";

import { ChoicePill, ChoiceRow } from "@/components/app/communities/FilterControls";
import { FilterPanel, resultsLabel } from "@/components/app/communities/FilterPanel";
import { topicIcon } from "@/components/app/communities/topicIcons";
import { discoverCommunities } from "@/data/demo";
import { clearTopics, type CommunityFilters, filterCommunities, interestAreas, toggleArea } from "@/lib/communityFilters";
import { communitySearch, useCommunitySearch } from "@/lib/communitySearch";
import { useThemeColors } from "@/lib/theme";
import { topicUsage } from "@/lib/topicUsage";

/**
 * "Explore all" on the Communities page: every topic, and nothing else. The other filters are in the panel behind
 * the filter button. Choices are a draft until the confirm button is pressed.
 */
export default function CommunityTopicsScreen() {
  const colors = useThemeColors();
  const { query, filters } = useCommunitySearch();
  const [draft, setDraft] = useState<CommunityFilters>(filters);
  const count = filterCommunities(discoverCommunities, query, draft).length;

  return (
    <FilterPanel
      title="Explore topics"
      largeTitle
      name="topics"
      fraction={0.66}
      onClear={() => setDraft(clearTopics)}
      confirmLabel={resultsLabel(count)}
      onConfirm={() => {
        topicUsage.apply(filters.areas, draft.areas);
        communitySearch.setFilters(draft);
      }}
    >
      <Text className="mb-4 font-jakarta text-[14px] leading-[20px]" style={{ color: colors.lowMuted }}>
        Choose one or more topics you are interested in.
      </Text>
      <ChoiceRow>
        {interestAreas.map((area) => (
          <ChoicePill
            key={area}
            kind="checkbox"
            label={area}
            icon={topicIcon[area]}
            selected={draft.areas.includes(area)}
            onPress={() => setDraft((current) => toggleArea(current, area))}
          />
        ))}
      </ChoiceRow>
    </FilterPanel>
  );
}
