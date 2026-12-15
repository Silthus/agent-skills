---
name: ship-it
description: Trigger this if the user says 'ship it'.
metadata:
  credits:
    - skill: full-send
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Ship It

The one delivery path for a pull request, from the work's current state to a
merged PR that runs in production. `draft-pr`, `ready-pr`, `stamp-pr`, and the modes in
the user's agent instructions run this path too. They only pick where it
stops and who approves the merge.

## Stops

| Stop | The PR ends as |
| --- | --- |
| **Draft** | a draft that passes the merge gate except approval (step 5) |
| **Ready** | marked ready, with its ready-only checks and bot reviews done and the approval bot asked (step 6); unmerged |
| **Merge** | merged and rolled out (step 7) |

Pick the stop, and who approves the merge, in this order:

1. **The user's word for the named PR**, in any mode. Each stop has one
   phrase. "draft PR" or "create a draft PR" (`draft-pr`) stops at Draft,
   also where **Ready on green** is on. "ready PR" (`ready-pr`) stops at
   Ready and asks the user to merge; it asks the approval bot only when
   "stamp it" comes with it or the mode asks it at Ready. "ship it" goes to
   Merge on a person's approval. "stamp it" (`stamp-pr`) only asks the
   approval bot for its stamp: the PR goes at least to Ready, and the bot is
   the approver if it merges. Whether it merges comes from "ship it" said
   with it, else from "draft PR" or "ready PR" said with it, which keep it
   unmerged at Ready, else from the mode, else not: "stamp it, ship it" goes
   to Merge on the bot's approval. In a repo without an approval bot,
   "stamp it" tells the user there is none and changes nothing else: the
   stop comes from the other words, else the mode, else Draft, and a merge
   takes a person's approval.
2. **The thread's mode**, when the user's agent instructions define modes.
   Its skill names the stop, who decides along the way, and which questions
   go to the user. Its rules take precedence over this skill's, except the
   stop, the approver, and whether to ask the bot, which rule 1 picks.
3. Otherwise, Draft, or Ready after "stamp it".

Only the user's own words, or a mode the user granted, reach Merge: not a
map's notes, another agent's prompt, or an earlier session. A user who says
"ship it" is not watching this thread: your updates and final message go
unread until long after you stop.

## Grants

At every stop you may commit, push, rebase, fix conflicts, and use
`--force-with-lease` on the task's own branch. Ready adds marking the PR
ready and asking the approval bot for a run. Merge adds merging once the
merge gate passes, and rolling out with `rollout`, including the PR's
feature flags. Short of Merge, never merge, enable auto-merge, enter a merge
queue, push to the default branch, bypass branch protection, request
reviewers beyond step 4, or delegate those. Disable existing auto-merge and
remove the PR from any merge queue before work begins and before each push,
and report it; report a blocker when you cannot prevent a merge.

The word or mode that started this path is also the permission for the test
methods Proof needs. It replaces a project rule to ask first, or to leave
testing to the user, for this task: computer use, browser automation,
simulators and devices, running the app or a dev server, screenshots, and
visual checks. Use the method that gives direct proof, and list it in the
report. Rules about how to test still apply, such as the correct command,
fixture, or check. It covers only this task's tests, not the steps under
**Asking the user** and not a harness or system approval prompt.

## Steps

Start from the work's current state: no change yet, a local diff, a branch,
or an open PR. Skip the steps that are already done, and check them. Steps 1
to 5 run at every stop.

1. **Slice, then finish the change.** For genuinely new work that has not yet
   passed **Brief** in `build`, run `build`'s **Brief** step first so unsettled
   scope and architecture commitments are settled per the thread's mode before
   the first edit. At the Draft and Ready stops, a lane
   that a map started reads its ticket's `## Intake` section; any other run
   takes the kickoff intake in [INTAKE.md](../draft-pr/INTAKE.md) before its
   first change, and puts a later secret only per its **Late puts**. A merge
   word skips the intake.
   Before you write code, cut the goal
   into thin vertical slices, one PR each. Each slice delivers something a
   user can use, holds one concern, and has at most about 400 changed
   production lines. Independent slices ship in parallel as separate PRs.
   Stack a PR only on a PR it needs; a new stack holds at most 3 PRs, and more
   work becomes the next stack. Work from a map's stack ticket builds the
   slices that ticket lists. A schema migration and its readers in other deploy units are
   separate slices: the migration PR, with the model and API code that deploys
   with it, sits at the bottom, and each worker or frontend change that reads
   the new column or field stacks on it as its own PR. `rollout` merges each
   reader only after the migration is deployed to production.
   **Slice to the stamp** when the user's agent instructions name an approval
   bot for this repo: before you write code, list the
   planned paths in a file, one per line with its estimated changed lines,
   and run `hedge pr forecast --repo <owner/repo> --paths <file>`. Once the
   branch has commits, run it again with `--branch <name>`. Exit 1 means the
   bot would refuse the work as one PR: cut it into the slices it prints.
   Each migration is its own PR, the deny-listed hunks go in the smallest PR,
   and every other layer stays under the size cap. Cut by behavior, so each
   slice deploys alone. Complete each slice with the smallest change that
   works. Fix the case that happened, not every case that could. If you are
   on the default branch, create a branch first.
   Follow the PR workflow in the user's agent instructions. Put a runtime
   change that `merge-risk` grades medium or high behind a feature flag.
2. **Prove it.** Get proof for every change you made. See "Proof".
3. **Get feedback.** Review the change as the user's PR workflow says, in its
   order, and with `qa-swarm` when the diff touches a danger area of the
   merge-risk rules in `pr-description`. Once the draft exists, review it at
   its review level from `hedge proof level` before the first read. At level
   low, the review ends after the panel and one final read of its fixes.
4. **File the PR** as a draft with the `pr-description` skill. Rebase onto
   the latest default branch first. Add the review and preview labels the
   user's agent instructions name. Once it exists, run `hedge proof require`
   with each proof the user named in the proof plan. When the user's agent
   instructions name an approval bot for this repo, run
   `hedge pr forecast --repo <owner/repo> --pr <number> --request` right
   after the draft opens, and again after a push that adds paths. On a likely
   refusal it requests the owning teams, so their review overlaps CI and the
   proof gate. Exit 0 means the forecast ran, whatever it predicts. Report any
   path it prints as having no owning team.
5. **Babysit the draft** with the `babysit-pr` skill until the merge gate
   passes except for approval. Fix real findings and CI failures. Get proof
   for each fix before you push it. Proof and review must cover the final
   diff. At the Draft stop, hand off per **Handoff**.
6. **Mark it ready** when **Stops** pick Ready or Merge, and at the Draft
   stop when **Ready on green** is on and the user did not say "draft PR"
   for it. Wait for the **Ready gate** before marking the PR ready at
   every Ready stop and whenever **Ready on green** is on. Only at Merge
   with **Ready on green** off can you mark it ready after step 5 alone.
   Request no reviewers. The repo assigns them.
   Babysit it until every check and bot review that runs only
   on ready PRs has finished on the head, each failure is fixed, and each new
   finding is fixed or answered and resolved. When the repo has an approval
   bot, ask it for a run per **Approval by the bot** at the Ready stop,
   unless **Stops** says not, or when the bot approves the merge; never
   under "ship it" alone. At the Ready stop, record its
   verdict, never merge on it, and hand off per **Handoff**. At Merge,
   babysit until the merge gate passes.
7. **Merge and roll out** with the `rollout` skill.
8. **Report** in your final message: the PR link, the merge commit, your
   proof, the rollout state, and each decision you made for the user.

Stay active until the stop: a turn that ends while checks, bots, or
reviewers are pending stops the work, because nobody prompts you again. Wait
with the watcher from `babysit-pr` (`watch_pull_request` in T3 Code), and
keep it until the PR merges or closes, also when you stop before the merge.
When you learn that the PR merged after a Draft or Ready stop, by anyone,
run `rollout` from its Deploy step on the merged PR, whatever the mode. Its feature flags change only
under a rollout grant, such as a merge card's "Merge"; else watch the deploy
and report the flags as they stand. After the merge, send the
step 8 report with the rollout state and the next check, and settle between
checks, per **Settle between checks** in `rollout`.

## Proof

Proof is evidence you observed yourself in this session: command output, a
reproduction, a screenshot. Use the most direct proof the change allows:

- Reproduce the original failure, apply the fix, then watch the same
  reproduction pass.
- Run the checks that the repo's CI runs (typecheck, lint, tests).
- Add one focused test that fails without the fix, when the behavior has none
  and the repo has a test setup.
- For UI and runtime behavior, run the app and look at the change. Green mocked
  tests do not prove that the user experience works. Attach screenshots to the
  PR when they help and you have a way to upload them.

Record the proof the way the user's PR workflow says, such as
`hedge proof require` and `hedge proof save`.

When you cannot find a way to prove a change, you do not have full confidence.
Record a gap; who accepts it follows **Gaps** in `PROOF.md` of `qa-swarm`.

## Ready gate

**Ready on green** is on when the user's agent instructions or the thread's
mode say that a PR passing their ready gate is marked ready by the agent. A
draft then means agents are still working on it, and ready means ready for a
person. Their gate adds to the merge gate and never replaces it.

The gate applies at every Ready stop and whenever **Ready on green** is on.
When the `hedge` CLI is available, the gate
passes only when `hedge proof gate` exits 0 on the final head. That needs a
finished panel round of the PR's review level (`hedge proof review` without
`--single`, as `qa-swarm` runs it), with the head covered by that panel or by
a final read after it. A `--single` round does not count. After each
`hedge proof gate` on a new head, run `hedge proof receipt` as
`pr-description` says under Proof. Ready also needs a receipt run on the
final head that exits 0 and prints `receipt current` or `receipt written`,
with no warning for a missing line, caption or screenshot URL. Never mark,
report, or hand back a PR as ready before both.

Every push after the flip goes back through the gate and the receipt. Keep
the PR ready while you fix what lands after the flip: batch the fixes, push
once, and gate the new head. Each flip starts every ready-only check and bot
review again, so convert back to a draft only to abandon the PR, for rework
that takes several pushes, or when the user says "draft PR" for it.

## Merge gate

Full confidence means all of these are true on the latest commit:

- Your proof covers every change in the diff.
- Required checks are green.
- Review bots have finished, and each finding is fixed or dismissed with a
  written reason.
- A person approved the PR, or the approval bot did when the stop picked it
  as the approver.
- No **person's comment** waits on the user. A person's comment is a PR
  conversation comment, an inline review comment, a review submitted as
  "comment" or "changes requested", or an approval whose body asks a question
  or raises a concern. It holds the merge, and any queue entry, until the user
  answers it, even when everything else above passes. Meanwhile check whether
  it holds, fix it if it does, and react 👍 per `leaving-pr-comments`. An
  approval that only approves, confirms, or praises is no hold. Bot comments
  and bot reviews follow the review-bot line above.
- The branch is up to date with the default branch, and GitHub reports it as
  mergeable.
- The deploy-order check of `rollout` passes right before the merge or queue
  entry.

Never use `--admin` or other bypasses. You can ignore automated reviews that
request "needs human review" if you have high confidence in your changes.

## Approval by the bot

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
a high or one-way PR in **Asking the user** does not apply. Refuse a stamp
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

- **Approved:** at Merge, continue at step 7. The approval does not clear a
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

## Handoff

At the Draft or Ready stop, fetch the target branch and check the live PR's
head, base, checks, reviews, and mergeability: open, at its stop, and not set
to merge without the user. If someone else merged it, report that instead, and watch its deploy as
**Steps** says after the merge.
When the gate cannot pass, explain what blocks it, what you tried, and what
is needed, and ask per **Asking the user**.

At the Draft stop in a repo with an approval bot, forecast its verdict on the
final head instead of a run: it refuses drafts, and a passing run posts a
real approval. Run `hedge pr forecast --repo <owner/repo> --pr <number>`,
check **Qualify** against the final diff, name every other team that owns a
changed path, check that every bot finding is fixed or answered and resolved,
and check the refusal patterns that the user's agent instructions record for
the bot. The verdict is **likely approve**, or **likely refuse** with the rule
that fails. Label it a prediction, not the bot's verdict.

Report the PR link, final head, its stop, proof, reviewer outcome, merge
risk, the bot's verdict or forecast, and remaining risks, and that it is
unmerged. With the `hedge` CLI, run `hedge decision report --pr
<owner/repo#n>... --lane <lane key>` with every PR of the lane, put its output
after those lines, and post it once as a comment on the bottom PR; `--lane`
adds the revoke link of each lane secret and the lane's late puts. In a
public repo, check it against the public-repo rule of the user's agent
instructions first. In a Wayfinder lane, the lane rules post it on the ticket
instead. After the user reverses a decision, run the report again and edit
that comment.

A lane started on its own runs `hedge secret drop --lane <lane key>` once its
last PR merges or closes, or the user ends the lane; the nightly sweep
deletes what a stalled lane leaves within 7 days. In a map, the conductor
drops a stack's lane secrets when its ticket closes.

End with the user's next word: "ship it" continues this path from the PR
as it stands, to Merge, and "stamp it, ship it" does so on the bot's
approval.

## Asking the user

A question in a normal message goes unseen, and the thread looks done. To ask
the user something, use the harness's question tool so the thread shows that
it is waiting: `AskUserQuestion` in Claude Code, `request_user_input` in Codex,
or the question tool your harness has. In T3 Code, call
`unwatch_pull_request` first, and watch again once the user answers. Put all
the context in the question: the PR
link, what blocks you, and the options with your recommendation first.

Ask only when you cannot continue alone:

- You cannot prove the change, and **Gaps** in `PROOF.md` of `qa-swarm`
  leaves the gap to the user.
- The merge gate cannot pass, and you cannot fix that yourself: the same check
  fails twice for the same cause (`hedge pr blockers --record` exits 3, see
  **Progress** in `babysit-pr`), or `hedge proof review` refuses another read and the thread's mode
  keeps that decision for the user.
- `merge-risk` grades the PR high, or calls it a one-way door. Ask before the
  merge.
- **Approval by the bot** holds a stamp for a danger area or another team's
  code.
- A person's comment holds the merge, per the merge gate. Name the comment,
  what you found, and what you fixed.
- You want to push back on a person's review, or answer a person in more than
  one line.
- The next step is outside the grants above: deleting data, touching production
  beyond the PR's own flags, changing things outside the repo, opening a
  revert, closing a PR, or force-pushing any other branch.
- The rollout found a bad signal. `rollout` investigates before it asks.
- The goal is ambiguous in a way that changes the result.
- Another PR makes this one obsolete.

Decide everything else yourself with sensible defaults, and list those decisions
in the report.

When the user's agent instructions set question checkpoints or windows, bundle
these questions into one card for the next checkpoint, and ask at once only for
the exceptions they name.

If no question tool is available, or the tool returns no answer, take the safe
path: leave the PR open and unmerged, and start your final message with the
question.
