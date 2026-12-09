# Communities card implementation

- The card's photo and text block open `/community/[id]`; Join, Save and Share are the shared buttons in `CommunityActions.tsx`, reading `expo/lib/communityMembership.ts`. Why: the card and the detail page must show the same saved and requested state.
- `useMouseSwipe` returns a flag that is true after a mouse drag; a tap handler under the photos checks it. Why: in Quick view a drag release must not open the community.
- CardMedia uses native horizontal paging with measured width and visible pagination targets; a demo video thumbnail is labelled as non-playing. Why: paging must work on phones and cannot imply real video playback.
- Card badges and the earliest future activity come from pure tested rules in `expo/lib/communityCards.ts`, never inferred from text. Why: reassuring labels and activity dates must reflect structured community information.
- Member and location facts are separate icon boxes with no cost box (communities are always free; only plans may cost), and upcoming activity is one small section inside the card; the card stays a single column. Why: the card invites exploration without containing every detail.
- Discover reads `discoverCommunities` and My communities reads `myCommunities` (both split in `expo/data/demo.ts` by `splitByMembership`); the page, suggestions and both panels' counts never read the full list. Why: a joined community must not appear anywhere in Discover.
- The card's location box comes from `locationLabel` in `expo/lib/communityCards.ts`. Why: a location is shown only to members.
- Mouse dragging of card photos lives in `useMouseSwipe.web.ts`; the native file only returns a flag that is never set. Why: phones page natively, and only Quick view needs the mouse.
- Share and Save are drawn in the card footer, and nothing but status labels and pagination sits over the photo. Why: controls over the photo interfere with swiping.
- Communities secondary text and outlines also bind to `useThemeColors()` style values. Why: explicit theme bindings avoid competing colour utilities and keep both surfaces on the same palette.
- A topic's icon comes from `topicIcon` in `expo/components/app/communities/topicIcons.ts`, for the quick buttons and the topics panel alike; new icons are drawn as line art, traced and added to `icons.ts`. Why: one topic must not show two different icons.
- A chosen filter button takes its fill, outline and text from the `lowSelected*` entries in `expo/lib/theme.ts`, and the removable filters row lists `removableFilters()` with every topic left out. Why: the user rejected black selected buttons and a second button repeating a chosen topic.
- The no-results card offers `relaxations()` (single changes that return results, with counts) before the clear-everything button. Why: the user asked for a useful no-results state.
