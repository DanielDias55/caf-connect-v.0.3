import { communities, type CommunityPost, currentMemberId, members, posts } from "@/data/demo";
import type { ActivityItem } from "@/lib/communityActivity";
import { hasMemberOnlyPosts, joinStatus, type Participation, visiblePosts } from "@/lib/communityDetail";

export type ActivityEntry = ActivityItem & { post: CommunityPost };

/** The posts of a community this person may see, as the Activity page lists them, for the page and its filter panel alike. */
export function activityFor(communityId: string | undefined, participation: Participation): { entries: ActivityEntry[]; membersOnly: boolean } {
  const community = communities.find((c) => c.id === communityId);
  if (!community) return { entries: [], membersOnly: false };
  const member = joinStatus(community, currentMemberId, participation) === "member";
  return {
    entries: visiblePosts(posts, community.id, member).map((post) => ({
      id: post.id, kind: post.kind, text: post.text, tag: post.tag, pinned: post.pinned, views: post.views, postedAt: post.postedAt,
      author: members.find((m) => m.id === post.authorId)?.name ?? "",
      post,
    })),
    membersOnly: hasMemberOnlyPosts(posts, community.id, member),
  };
}
