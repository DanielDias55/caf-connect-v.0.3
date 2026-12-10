# Components

- Quick view's bottom bar draws its icons with `expo/components/app/TabIcon.tsx` (stroke paths, keyed by `icon` in `expo/lib/tabs.ts`); the phones' native bars use the closest `sf`/`md` symbols from the same list. The capsule's offset and the masked blur zone under it are constants in `expo/components/floating-tab-bar.web.tsx`, which `useTabBarClearance` must keep matching. Why: the user wants line icons and a low capsule over a blur that fades out gradually, and native bars cannot take vector paths or be repositioned.
