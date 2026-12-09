# CaféConnect

- The app is an Expo phone app under `expo/`; there is no web app or backend. Why: the product is iPhone and Android only for now.
- Main pages are defined once in `expo/lib/tabs.ts`; both tab layouts (`expo/app/(tabs)/_layout.tsx` for phones, `_layout.web.tsx` for Quick view) map over it. Why: the two bars cannot drift apart.
- Each main page is one route file in `expo/app/(tabs)/`; screens pushed from a page go in `expo/app/` outside the group. Why: pages are developed one at a time.
- App-specific components live in `expo/components/app/`; `components/ui` and `components/native` are scaffold parts. Why: keeps imported designs separate from the kit.
- All demo content lives in `expo/data/demo.ts` and pages read only from it. Why: one place to swap for real data later.
- Page design tokens are added beside the scaffold tokens (`low-*`, `ink` and `brand` colours, fixed `paper` and `charcoal`, `font-jakarta*` families) in `expo/global.css`, `expo/tailwind.config.ts` and `expo/lib/theme.ts`; scaffold tokens stay unchanged. Why: pages without an approved design must keep looking as they did.
- Figma page headings use `ink`; secondary reading text uses `low-muted`/`low-body` instead of faded ink, and surface boundaries use `low-outline`. Why: explicit roles preserve readable contrast in both appearances.
- The accent (`brand`) is for small marks only (links, category icons, the match reason); accent text uses `brand-deep`, and no text sits on the accent: emphasis labels are `paper` on `charcoal`. Why: plain accent text and any text on the accent read poorly.
- Anything drawn over a photo uses the fixed `paper` and `charcoal` colours and the `onPhoto` icon tone. Why: photos stay bright in dark appearance.
- Each Figma page's parts live in `expo/components/app/<page>/`, and its demo photos are bundled from `expo/assets/<page>/` with `require`. Why: Lovable asset URLs are relative and do not load on a phone.
- Figma icons are vector paths in the page's `icons.ts`, drawn with `react-native-svg` through its `FigmaIcon`; an icon that arrives as a picture is traced to paths first. Why: pictures blur on dense screens and cannot follow light and dark.
- Controls without an approved feature spec are drawn as plain views, not pressables. Why: the user approves functionality page by page.
- Cards, fields and the bottom bar share one surface tone (`low-card` and `tabBar`), and every text colour is checked for 4.5:1 against its surface. Why: the user asked for contrast checks, and the surface tone changes with the chosen palette.
- The bottom bar takes its colours from the `tab*` entries in `expo/lib/theme.ts`, not from `primary`. Why: the bar is branded while pages without an approved design keep the scaffold colours.

- Navigation surface, outline and shadow values come from the theme, including Quick view; fixed `paper` is a soft off-white for photo overlays. Why: reading comfort must not be lost to hardcoded white or translucent backgrounds.
- Communities secondary text and outlines also bind to `useThemeColors()` style values. Why: explicit theme bindings avoid competing colour utilities and keep both surfaces on the same palette.
- Search and filter rules for a page are pure functions in `expo/lib/` (Communities: `communityFilters.ts`, tested with `bun test`), and the applied search state is a small in-memory store beside it (`communitySearch.ts`). Why: the page and its filter sheet are separate routes and must agree, and the rules must be testable without React Native.
- A page's filter sheet is its own route in `expo/app/` presented as a `formSheet` from the root Stack (a full-height `modal` on Android, where the form sheet hides pinned buttons), with its title row as the scroll view's sticky first row, holding a draft that is written to the store only on its confirm button. Why: closing the sheet must discard unapplied choices.
- The Communities search suggestions come from `expo/lib/communitySuggestions.ts` (pure, tested) and are drawn by `SearchSuggestions` as an absolute child of the list header, which the page lifts with `ListHeaderComponentStyle` z-index. Why: the list must float over the cards without moving them, and stay tappable on Android.
- A quick category button on a page toggles one value of that page's filters through a pure function in `expo/lib/` (Communities: `toggleArea`, with the category-to-interest map in `expo/data/demo.ts`); it keeps no selection state of its own. Why: the button, the chips row and the filter sheet must always agree.
