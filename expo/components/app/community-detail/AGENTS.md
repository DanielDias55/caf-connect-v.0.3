# Community detail page

- Joining, saving, visible posts and the upcoming/past split are pure tested rules in `expo/lib/communityDetail.ts`; joining only ever records a request, never membership. Why: every community must accept a request before someone is a member.
- Fact boxes, status labels, photo swiper and the Join/Save/Share buttons are imported from `components/app/communities/`; only parts new to this page live here. Why: the Communities page is the visual source of truth.
- Plan cards, the "View all" labels and the post menu are plain views. Why: those pages are not designed yet.
- Back and Report are the only controls over the photo. Back is fixed at the top of the screen and gets a page-coloured surface once the photo scrolls behind it; Report is inside the scrolling photo and leaves with it. Why: the user wants Back to follow and Report to stay on the photo.
- The page sets `useStatusBarTone("onPhoto")` while the photo is under the status bar, with a fade at the photo's top edge. Why: time and battery must stay readable on a bright photo.
- The bottom Join/Save bar shows only for people who are not members, once the main buttons scroll out of view. Why: Join and Save must stay reachable while reading.
- The first-timer line and the new-plan switch are shown by `welcomesFirstTimers` and `offersNotices` in `expo/lib/communityDetail.ts`. Why: the line reflects the organiser's attribute, and notices are only for members and people who saved the community.
