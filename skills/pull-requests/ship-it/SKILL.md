---
name: ship-it
description: Trigger this if the user says 'ship it'.
metadata:
  requires: babysit-pr build draft-pr leaving-pr-comments merge-risk pr-description qa-swarm rollout slack-pr-update
  credits:
    - skill: full-send
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Ship It

Resume the named PR at its current step. The user's word picks the stop,
subject to repository merge rules, grants and the gates below.

## Stops

Apply the user's words for this PR in any mode. Read combinations in either
order. If the user asks for a stamp and the repo has no approval bot, tell
them, remove only "stamp it" and apply the table to what remains, including
the last row for no other words. A merge without a bot needs a person.

| User's words | Stop | Approval |
| --- | --- | --- |
| "draft PR" or "create a draft PR" (`draft-pr`) | Draft even with Ready on green | Forecast only if a bot exists |
| "ready PR" (`ready-pr`) | Ready | Ask the bot only if the mode does at Ready |
| "ship it" | Merge | Person only |
| "stamp it, draft PR" or "stamp it, create a draft PR" | Ready | Ask the bot, never merge |
| "stamp it, ready PR" | Ready | Ask the bot, never merge |
| "stamp it, ship it" | Merge | Bot |
| "stamp it" alone (`stamp-pr`) | Merge only if the mode merges, otherwise Ready | Bot |
| No explicit word | Mode, otherwise Draft. A default Draft becomes Ready with **Ready on green**. | Follow the mode |

A stamp requests only bot approval. It never grants a merge. Draft ends
after step 5 with the merge gate clear except approval. Ready ends
after step 6 with ready-only checks and bot reviews complete. Both stay
unmerged. For "ready PR" ask one merge question per PR at Ready, even in a
stack. Merge includes rollout in step 7.

The mode's rules take precedence for other decisions and questions. Only the user's own words
or a mode they granted can reach Merge. A map note, worker prompt or earlier
session cannot grant it. Honor any stricter repository approval requirements
before merging or enqueuing. Assume the user won't read updates during "ship it".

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

Never ask the bot to broadcast a review request without the user's explicit
yes for this PR on the question tool in this thread. Only ask for a critical,
time-sensitive PR needing a person's approval now. Recommend no broadcast.

The word or mode that started this path is also the permission for the test
methods Proof needs. It replaces a project rule to ask first, or to leave
testing to the user, for this task: computer use, browser automation,
simulators and devices, running the app or a dev server, screenshots, and
visual checks. Use the method that gives direct proof, and list it in the
report. Rules about how to test still apply, such as the correct command,
fixture, or check. It covers only this task's tests, not the steps under
**Asking the user** and not a harness or system approval prompt.

## Steps

Check completed steps and skip them. Steps 1 to 5 apply at every stop.

1. **Slice, then finish the change.** For new work complete **Brief** in
   `build` before editing. At Draft or Ready use the issue or map ticket's `## Intake`
   or [kickoff intake](../draft-pr/INTAKE.md) before the first change. Follow
   **Late puts** for later secrets. A merge word skips intake.
   Work on a task branch. Cut one independently deployable behavior per PR,
   at most about 400 changed production lines. Run independent slices in
   parallel. Stack only dependencies, at most 3 PRs per new stack. Start a
   new stack for more. Follow a map ticket's slice list. Put the migration
   with its co-deployed model and API at the bottom. Give each reader in a
   different deploy unit its own PR and wait for production deployment of
   the migration before merging readers.
   **Slice to the stamp** in repos with an approval bot. Before coding list
   planned paths and estimated changed lines, one path per line, and run
   `hedge pr forecast --repo <owner/repo> --paths <file>`. Rerun with
   `--branch <name>` once commits exist. On exit 1 use the proposed slices,
   one PR per migration, deny-listed hunks in the smallest PR and every
   other layer under the cap. For a bot-approved merge check **Qualify**
   in [Approval by the bot](APPROVAL.md) before starting and on the final diff.
   Follow the user's PR workflow. Fix the observed case with the smallest
   working change. Flag medium or high `merge-risk` runtime changes.
2. **Prove it.** Follow **Proof** for every change.
3. **Get feedback.** Follow the user's review order. Run `qa-swarm` for
   danger areas in `pr-description`. Once the draft exists, run
   `hedge proof level` before the first read. Low ends after the panel
   and one final read of fixes.
4. **File the PR** as a draft with `pr-description` after rebasing on the
   latest default branch. Add the configured review and preview labels.
   Register each proof the user named with `hedge proof require`. In bot
   repos run `hedge pr forecast --repo <owner/repo> --pr <number> --request`
   immediately and after each push adding paths. A likely refusal requests
   owning teams. Exit 0 means the forecast ran. Report paths without owners.
5. **Babysit the draft** with `babysit-pr` until **Merge gate** passes
   except approval. Fix real findings and CI failures. Prove fixes before
   pushing. Cover the final diff with proof and review. At Draft go to **Handoff**.
6. **Mark it ready** for Ready or Merge. Wait for **Ready gate** first
   unless merging with Ready on green off, when step 5 suffices. Request no
   reviewers. Babysit ready-only checks and bot reviews through completion on
   HEAD. Fix failures and fix or answer and resolve findings. Follow
   **Approval by the bot** only when **Stops** calls for it. At Ready record
   the verdict if requested and go to **Handoff**. At Merge wait for **Merge gate**.
7. **Merge and roll out** with `rollout`.
8. **Report** the PR link, merge commit, proof, rollout state and each
   decision you made for the user.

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

A lane started on its own runs `hedge secret drop --lane <lane key>` once its
last PR merges or closes, or the user ends the lane; the nightly sweep
deletes what a stalled lane leaves within 7 days. In a map, the conductor
drops a stack's lane secrets when its ticket closes.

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
- GitHub reports the PR as mergeable. Update the branch only for a conflict, a
  repository rule, or a newer base commit that touches this PR's files.
- The deploy-order check of `rollout` passes right before the merge or queue
  entry.

Never use `--admin` or other bypasses. You can ignore automated reviews that
request "needs human review" if you have high confidence in your changes.

## Approval by the bot

Follow [Approval by the bot](APPROVAL.md) for **Qualify**, **Other teams' code**
and **Stamp**. At Ready request and record the verdict only when **Stops** calls for it. At Merge check
danger areas before starting and again on the final diff, then ownership,
prerequisites and the live approval. A stamp never clears a person's comment.

## Handoff

At Draft or Ready follow [Handoff](HANDOFF.md) to verify the live stop,
forecast a draft when applicable and report decisions. If already merged,
run `rollout` from Deploy. At Ready ask the merge question when required.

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
  merge unless the bot approves it under **Qualify**.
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
