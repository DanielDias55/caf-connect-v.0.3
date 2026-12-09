# Communities card implementation

- Keep the card body non-pressable, and Save/Share as plain views, until those actions are approved. Why: the owner deferred all three.
- CardMedia uses native horizontal paging with measured width and visible pagination targets; a demo video thumbnail is labelled as non-playing. Why: paging must work on phones and cannot imply real video playback.
- Card badges and the earliest future activity come from pure tested rules in `expo/lib/communityCards.ts`, never inferred from text. Why: reassuring labels and activity dates must reflect structured community information.
- Member, distance and cost facts are separate icon boxes, and upcoming activity is one small section inside the card; the card stays a single column. Why: the card invites exploration without containing every detail.
