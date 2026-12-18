# Approval by the bot

The user's agent instructions name the approval bot and the label that asks
for it, such as StampHog and the `stamphog` label. Without one, tell the
user under "stamp it", and continue with a person's approval. At the Ready
stop, a run only records the bot's verdict for the user: skip **Qualify** and
**Other teams' code**, and hand off with any verdict; the retry and fallback
below are for Merge. When the bot approves the merge, all of this section
applies. Where it says to ask the user, the
thread's mode may decide instead, as its skill says.

**Qualify.** "stamp it, ship it", or a mode that merges on the stamp, is
the user's risk call, and the bot makes its own.
Grade the PR with `merge-risk` for its description, but do not hold the stamp
for its grade, its door, its size, or its shape; the question before merging
a high or one-way PR in [Asking the user](SKILL.md#asking-the-user) does not apply. Refuse a stamp
only for a hunk in a danger area: the [danger areas of the merge-risk
rules](../pr-description/references/merge-risk-rules.md#danger-areas), with
the areas the user's agent instructions add to them or keep for teammates. A
person approves those. Check before you start, and again on the final diff.
When a hunk falls in a danger area, do not stamp: ask the user, naming the
hunk and its area, with a person's approval as the recommended option.

**Other teams' code.** A stamp can merge another team's code without that
team knowing. Find the owner of every changed path where the user's agent
instructions say ownership is recorded, else in `CODEOWNERS`. A path with no
recorded owner needs no check. When a hunk belongs to a team other than the
user's, hold the stamp and ask the user, naming each such hunk and its team.
Ask again for every PR, and again when the final diff adds a team. The
options:

- **Stamp and inform them:** stamp as below. Before you merge, draft one or
  two sentences to that team's channel on what the PR changes in their code
  and why, with the PR link.
- **Ask them to review:** do not stamp. Draft a review request to that
  team's channel with `slack-pr-update`, and wait for an approval from
  someone on that team.

Each message is an unsent Slack draft for the user to send, else text in
your report. The user's agent instructions name the user's team and each
team's channel; ask the user for one you do not know.

**Stamp.** Once the PR is ready, wait until the bot's own prerequisites are
met, such as other bot reviews finished, since it refuses a PR with an
unresolved concern or a review still running. Then add the label (remove it
and add it again when it is already on), or run the command the user's agent
instructions name, and wait for the verdict with the watcher. Ask again after
every push, because a push dismisses its approval.

- **Approved:** at Merge, clear the [Merge gate](SKILL.md#merge-gate) before step 7. The approval does not clear a
  **person's comment** the user has not answered.
- **Refused for a concrete issue:** at Merge, fix it the smallest way, prove the fix,
  push, and ask once more.
- **Refused again, or without a concrete issue:** at Merge, stop stamping,
  continue with a person's approval, and say why in the report. When the user's PR
  workflow has a rule for a PR that waits on a person, start it now.

For a stack, take the base in one pass right before you ask for the stamps,
per **Base branch** in `babysit-pr`; after that, update only for a conflict,
because each update dismisses the stamps. When the bot approves the merge,
merge the **approved bottom** as soon as it is stamped, per `rollout`: the layers from the base up that are
stamped, green, and safe to deploy without the layers above.
