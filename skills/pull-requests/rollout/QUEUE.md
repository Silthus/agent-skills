# Queue entry

In a repo with a merge queue, enter the queue, for example with a
bare `/trunk merge` comment: `gh pr comment <number> --repo <owner/repo>
--body '/trunk merge'`, alone in its call and with nothing else in the body.
Agent settings may allow exactly that form. Stay until GitHub reports the PR as merged. Push
nothing while the queue holds the PR. Trunk reports queue state only by
editing one comment, and an edit wakes no PR watch, so never report a PR as
queued from one read of it. Right after `/trunk merge` in `PostHog/posthog`,
run `hedge pr queue-wait --repo <owner/repo> --pr <number>` (on `PATH` or at
`~/.local/share/hedge/engine/hedge`) in the background and wait on it. Exit 1 prints why the
queue dropped the PR; for a merge conflict, merge the base forward. Exit 2 is
a timeout: read the queue's comment and wait again. A failed queue run is a failed check:
triage it and queue the PR once more. Never use `--admin` or other bypasses.

## Merge a stack as one

Merge approved layers with one queue entry, not one per layer. A layer is
approved by a teammate's review or, when the bot approves the merge, a stamp. Post one bare
`/trunk merge` comment on the top approved layer. The queue collapses the
layers below it and tests and merges them as one, which is much faster than
queuing each layer in turn. Do not queue a layer while a layer below it
still waits for approval; the queue drops a PR that stays not ready.

[Deploy order](SKILL.md#deploy-order) still wins. When a layer reads what a lower layer adds, collapse
the layers up to and including the one that adds it, follow that merge to its
production deploy, then collapse the rest.

An **approved bottom** merges as soon as it is approved: the layers from the
base up that are approved, green, and safe to deploy without the layers
above. Do not wait for the layers above or for a review deadline. Under a
merge grant that covers it, queue it on its top layer. Otherwise offer it to
the user at once: in a map, through the thread that conducts it (**Merge** in
`LANES.md` of `build`); elsewhere on the daily merge decision when the user's agent
instructions have one. Merge the rest the same way once it is approved.
