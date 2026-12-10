# App components

- Every page ends with `PageEnding.tsx` as the last item of its scroll content (a list's footer, never shown beside an empty-state message); its wording comes from the pure, tested rules in `expo/lib/pageEndings.ts`, which must only claim what the page actually listed. Why: the user wants each page to close on something of its own, and the wording is theirs.
- A page ending offers one next step (`link`) or two joined with "or" (`altLink`, then `tail` to finish the sentence); each is drawn as a link but is plain text. Why: those flows have no approved spec yet.
