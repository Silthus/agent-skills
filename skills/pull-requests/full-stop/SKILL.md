---
name: full-stop
description: >-
  Trigger this if the user says 'full stop', 'create a draft PR', or
  'draft PR', or when the user's agent instructions make full stop the
  default for work that ends in a PR.
metadata:
  credits:
    - skill: full-stop
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Full Stop

Do the same work as `full-send`, but stop with a PR ready for the user's
review. Keep it a draft, unless the user's agent instructions turn on
**Ready on green** below. Never merge it.

Read [full-send](../full-send/SKILL.md) and follow its workflow, proof rules,
review, and babysitting steps 1 to 5. An explicit "full stop" request, or the
same request worded as "create a draft PR" or "draft PR", or the
user's agent instructions making full stop the default, authorizes that work
without a separate "full send" request. That includes full-send's testing
permission. That request, or that default, is the permission for the test
methods Proof needs, even when a project file says to ask first, for example
before computer use. Use those methods directly. Its permissions to mark the
PR ready, merge, and roll out do not apply. The overrides below take precedence.

## Kickoff intake

A lane that a map started reads its stack ticket's `## Intake` section when
it has one: its intake was written with the ticket, and its lane key is that
ticket. Any other lane runs the kickoff intake in
[INTAKE.md](INTAKE.md) before its first change. After intake, a lane puts a
secret only per **Late puts** there. Once each PR exists, run
`hedge proof require` with each proof the user named in the proof plan. When
one cannot be produced, ask about that gap in a question that names the PR,
and record the answer with `--keep-owed`, per `PROOF.md` of `qa-swarm`.

## Review level

Review the PR at its review level, from `hedge proof level` before the first
read, as the user's PR workflow and the **Rounds** of `qa-swarm` say. At
level low, the review ends after the panel and one final read of its fixes.

## No merging

You may commit, push, rebase, fix conflicts, and use `--force-with-lease` on
this task's branch. Never mark the PR ready for review, request reviewers,
merge, enable auto-merge, enter a merge queue, push to the default branch,
bypass branch protection, ask the approval bot for a run or add its label, or
delegate those actions. Two exceptions: the code-owner request in "Ask code
owners at draft time", and the steps of "Ready on green", both below.

Disable existing auto-merge and remove the PR from any merge queue before
work begins; check again before each push. Report these changes. If you
cannot prevent automatic merging, report the blocker before proceeding.

## Ask code owners at draft time

When the user's agent instructions name an approval bot for this repo, as
`stamp-pr` uses, run this right after the draft PR opens:

`hedge pr forecast --repo <owner/repo> --pr <number> --request`

It matches the changed paths and size against the bot's own policy files. On
a likely refusal it requests the owning teams from CODEOWNERS and owners.yaml,
so their review overlaps CI and the proof gate instead of starting after
them. The slices were already cut to the bot's rules before code, per
**Slice to the stamp** in full-send step 1. Exit 0 means the forecast ran,
whatever it predicts. Run it again after
a push that adds paths. Report any path it prints as having no owning team.
It never posts to Slack and never asks the bot for a run.

## Stop at the gate

Use full-send's merge gate as the readiness check, without its approval
condition. Replace its steps 6 to 8 with a handoff. Proof and review must cover
the final diff; recheck behavior changes and meaningful conflict fixes before
handoff.

Fetch the target branch and check the live PR's head, base, checks, reviews,
and mergeability. Confirm it is open, still a draft, and not set to merge
without the user. If someone else merged it, report that instead.

- **Ready for your review:** the gate passes. Leave the PR open as a draft,
  or follow "Ready on green" when it is on.
- **Blocked:** explain what prevents readiness, what you tried, and what is
  needed. Follow full-send's rules for asking the user.

## Ready on green

Turn this on only when the user's agent instructions say that a PR passing
their ready gate is marked ready by the agent. A draft then means agents are
still working on it, and ready means ready for a person. The instructions
name the gate; it adds to the merge gate above and never replaces it.

Ready is a check, not a claim. When the `hedge` CLI is available, the gate
passes only when `hedge proof gate` exits 0 on the final head. That needs a
finished panel round of the PR's review level (`hedge proof review` without
`--single`, as `qa-swarm` runs it), with the head covered by that panel or by
a final read after it. A `--single` round does not count. After each
`hedge proof gate` on a new head, run `hedge proof receipt` as
`pr-description` says under Proof. Ready also needs a receipt run on the
final head that exits 0 and prints `receipt current` or `receipt written`,
with no warning for a missing line, caption or screenshot URL. Never mark,
report, or hand back a PR as ready before both.

When the gate passes on the final head:

1. Mark the PR ready for review. Request no reviewers; the repo assigns them.
2. Babysit it per `babysit-pr` until every check and bot review that runs
   only on ready PRs has finished on the head, each failure is fixed, and
   each new finding is fixed or answered and resolved.
3. When the user's agent instructions name an approval bot for this repo,
   wait until its own prerequisites are met, such as other bot reviews
   finished, then ask it for one run on the head, as `stamp-pr` does. Do not
   merge on its approval. Record its verdict and reasons, and run it again
   after every push.

Every push after the flip goes back through the gate and then the receipt,
as above. Keep the PR ready while you fix a check failure or bot finding that
lands after the flip: batch the fixes locally, push them once, and run the
gate and the receipt on the new head. Each flip from draft to ready starts
every ready-only check and bot review again, so a draft round trip costs a
full CI run. Convert the PR back to a draft only when you abandon it or start
rework that takes several pushes. Report the bot's verdict in place of the
forecast below.

## Forecast the stamp

When the PR is ready for your review, "Ready on green" is off, and the
user's agent instructions name an approval bot for this repo, as `stamp-pr`
uses, forecast its verdict on the final head. The bot refuses drafts, and a passing run posts a real approval,
so never run it here. Predict the verdict instead:

- Run `hedge pr forecast --repo <owner/repo> --pr <number>` on the final
  head, and check `stamp-pr`'s Qualify rules against the final diff.
- Name every team other than the user's that owns a changed path, per
  `stamp-pr`'s "Other teams' code". A stamp will ask the user about them.
- Check that every bot review on the head is finished, and each finding is
  fixed or answered and its thread resolved.
- Check the refusal patterns that the user's agent instructions record for
  the bot.

The verdict is **likely approve**, or **likely refuse** with the rule or
pattern that fails. The forecast is not a requirement for the handoff.

In T3 Code, keep the watch through the handoff, per `babysit-pr`. Unwatch
only right before a question, and watch again once the user answers.
Report the PR link, final head, verdict, proof, reviewer outcome, merge risk,
stamp forecast, and remaining risks. Label the forecast as a prediction, not
the bot's verdict. State whether the PR is still a draft or marked ready, and
that it is unmerged.

With the `hedge` CLI, the handoff carries the end-of-run report: run
`hedge decision report --pr <owner/repo#n>... --lane <lane key>` with every
PR of the lane, put its output after the lines above, and post it once as a
comment on the bottom PR. `--lane` adds the revoke link of each lane secret
and the lane's late puts. In a public repo, check it against the public-repo
rule of the user's agent instructions first. In a Wayfinder lane, the lane
rules post it on the ticket instead. After the user reverses a decision, run
the report again and edit that comment. End the handoff with the merge-word
line below.

A lane started on its own runs `hedge secret drop --lane <lane key>` once
its last PR merges or closes, or the user ends the lane; the nightly sweep
deletes what a stalled lane leaves within 7 days. In a map, the conductor
drops a stack's lane secrets when its ticket closes.

The user can continue from here with "full send" or "stamp it". That skill
starts from this PR as it stands.
