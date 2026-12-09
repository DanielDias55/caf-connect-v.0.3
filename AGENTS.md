# CaféConnect

- The app is an Expo phone app under `expo/`; there is no web app or backend. Why: the product is iPhone and Android only for now.
- Main pages are defined once in `expo/lib/tabs.ts`; both tab layouts (`expo/app/(tabs)/_layout.tsx` for phones, `_layout.web.tsx` for Quick view) map over it. Why: the two bars cannot drift apart.
- Each main page is one route file in `expo/app/(tabs)/`; screens pushed from a page go in `expo/app/` outside the group. Why: pages are developed one at a time.
- App-specific components live in `expo/components/app/`; `components/ui` and `components/native` are scaffold parts. Why: keeps imported designs separate from the kit.
- All demo content lives in `expo/data/demo.ts` and pages read only from it. Why: one place to swap for real data later.
- Theme tokens in `expo/global.css` and `expo/lib/theme.ts` stay at scaffold defaults until a Figma design defines them. Why: the user owns design decisions.
