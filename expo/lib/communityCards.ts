/** Pure card rules: meaningful organiser attributes and the earliest future activity only. */
export interface CardPlan { communityId?: string; startsAt: string }
export function upcomingPlan<T extends CardPlan>(plans: readonly T[], communityId: string, now: number): T | undefined {
  return plans.filter((plan) => plan.communityId === communityId && Date.parse(plan.startsAt) > now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0];
}
export function cardBadges(badges: readonly string[], atmosphere: readonly string[], member: boolean): string[] {
  const status = member ? ["Member", ...badges.filter((badge) => badge !== "Open to join" && badge !== "Member")] : [...badges];
  if (atmosphere.includes("First-timer friendly")) return [status[0] ?? "First-timer friendly", "First-timer friendly"].filter((v, i, a) => a.indexOf(v) === i);
  return status.slice(0, 2);
}
/** Membership decides where a community is listed: Discover holds only communities the member can still join. */
export interface Joinable { memberIds?: readonly string[] }
export const isMember = (community: Joinable, memberId: string): boolean => community.memberIds?.includes(memberId) ?? false;
export function splitByMembership<T extends Joinable>(list: readonly T[], memberId: string): { joined: T[]; discover: T[] } {
  return { joined: list.filter((c) => isMember(c, memberId)), discover: list.filter((c) => !isMember(c, memberId)) };
}
/** A community's location is shown only to its members. */
export const HIDDEN_LOCATION = "Hidden until accepted";
export const locationLabel = (neighbourhood: string, member: boolean): string => (member ? neighbourhood : HIDDEN_LOCATION);
