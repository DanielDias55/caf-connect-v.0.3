# App components

- Every page ends with `PageEnding.tsx` as the last item of its scroll content (a list's footer, never shown beside an empty-state message); its wording comes from the pure, tested rules in `expo/lib/pageEndings.ts`, which must only claim what the page actually listed. Why: the user wants each page to close on something of its own, and the wording is theirs.
- A page ending offers an inline `link` (plain text, no approved flow yet) or a `button` on its own row with a quieter `altLink` row under it ("or …", then `tail`); the button and the row under it are pressables at least 48 high, the whole row being the target. Why: the user wants the main step as a button and the second as an underlined link below it, both easy to tap.
- Page-ending buttons use the existing card surface, neutral outline and medium-weight ink label, not a solid ink fill. Why: the sign-off must stay understated without shrinking its tap target.
