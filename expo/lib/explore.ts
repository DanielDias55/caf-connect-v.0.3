/**
 * Rules for the Explore page. Pure logic: no React or React Native imports, so it can be tested with `bun test`.
 */

/** Something the reader said they like, with the plan interests that count as a match for it. */
export interface ReaderInterest<I> {
  label: string;
  matches: readonly I[];
}

export interface SuggestablePlan<I> {
  id: string;
  startsAt: string;
  attendeeIds: readonly string[];
  interests: readonly I[];
}

export interface PlanSuggestion<P> {
  plan: P;
  /** Which of the reader's interests the plan matches, in words for the card. */
  reason: string;
}

export const matchReason = (label: string): string => `Matches your interest in ${label}`;

/** At most this many plans under "No plans? You might like these", so the reader is not overwhelmed. */
export const MAX_SUGGESTED_PLANS = 2;

/**
 * Plans for someone with nothing planned: upcoming ones they are not already going to, the soonest match for each of
 * their interests in the order given, never the same plan twice and never more than `max`.
 */
export function suggestPlans<I, P extends SuggestablePlan<I>>(
  plans: readonly P[],
  interests: readonly ReaderInterest<I>[],
  reader: { memberId: string; now: number; max?: number },
): PlanSuggestion<P>[] {
  const max = reader.max ?? MAX_SUGGESTED_PLANS;
  const open = plans
    .filter((plan) => Date.parse(plan.startsAt) > reader.now && !plan.attendeeIds.includes(reader.memberId))
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const picked: PlanSuggestion<P>[] = [];
  for (const interest of interests) {
    if (picked.length >= max) break;
    const plan = open.find((p) => !picked.some((s) => s.plan.id === p.id) && p.interests.some((i) => interest.matches.includes(i)));
    if (plan) picked.push({ plan, reason: matchReason(interest.label) });
  }
  return picked;
}
