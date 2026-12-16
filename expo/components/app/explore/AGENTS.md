# Explore page

- Explore is a short personal selection, not a searchable list: a spotlighted community, at most two suggested plans, one "something new" community, then the page ending. Why: the user wants every card to reduce doubt about what to do and where to join, without overwhelming.
- What the reader likes (`exploreInterests`) and the two picked communities (`exploreSpotlight`, `exploreNew`) live in `expo/data/demo.ts`; which plans are suggested comes from `suggestPlans` in `expo/lib/explore.ts` (pure, tested). Why: the selection must follow the reader's interests, and each suggested plan must say which interest it matches.
- An organisation's community is drawn by `EstablishedCard.tsx`, built from the shared card parts (`CardMedia`, `Pill`, `HostLine`, Share and Save); its extra content (`organisation`, `highlights`, `peopleTitle`, `people`) is optional data on `Community`. Why: the Figma mock-up adds "Established community", "Spotlighted", "What's it like to be part of it" and named volunteers to the community card.
- Labels over the photo are fixed `paper`, and `charcoal` for "Spotlighted"; a named person opens the "Profiles coming soon" notification, as in a members list. Why: photo overlays stay fixed in dark appearance, and profiles are not built.
- Suggested plans reuse `PlanFeedCard` with its `reason` prop. Why: one plan card everywhere.
