---
name: qa-swarm
description: >-
  Take a PR to review-ready with a cross-model reviewer panel, and review
  draft specs for overengineering. Use when a PR gets its review, when the
  user asks for a QA swarm, or before a spec is published.
metadata:
  requires: code-review tdd
  credits:
    - skill: qa-swarm and review-triage
      author: Paul D'Ambra
      url: "https://github.com/pauldambra/dotfiles/tree/main/ai/skills"
    - skill: verify by observation, small stacked PRs
      author: Daniel Visca
      url: "https://posthog.com/newsletter/code-review-tips"
    - skill: thermo-nuclear-code-quality-review, the code judo rubric of the Design lens
      author: Cursor (MIT)
      url: "https://github.com/cursor/plugins/tree/main/thermos"
    - skill: ponytail and ponytail-review, the ladder and the keep list of the Anti-Overengineering lens
      author: Dietrich Gebert (MIT)
      url: "https://github.com/DietrichGebert/ponytail"
    - skill: overengineering-review, the payoff ranking
      author: markoblogo
      url: "https://github.com/markoblogo/abvx-agent-skills"
    - skill: spec-kit constitution gates, the gates of the spec pass
      author: GitHub (MIT)
      url: "https://github.com/github/spec-kit"
---

# QA swarm

The swarm takes a branch to a draft PR that the user can merge after one read.
The bar: the user finds nothing that a reviewer, a review bot, or CI would have
found. Fresh reviewers review the change, you fix what holds, and a narrow
read reviews your fixes. The PR's **review level** sizes the review: it sets
the lenses, how many reads run, and when the loop ends, because a review loop
past its budget mostly finds bugs in its own fixes. Only blockers and majors
move the loop.

For a draft spec, run the [spec pass](SPEC.md) instead of the steps below.

## Rules

- **Fresh eyes.** Every reviewer is a new agent that did not see the build.
  You frame, triage, and fix. A fix you push is new code, and the next round
  reviews it cold.
- **Two model families.** Every panel runs the review lane on the other family
  and the fresh-eyes lane on the author's family, because they miss different
  things. A finding from both carries more weight.
- **Claims are hypotheses.** Check every finding against the code at HEAD
  before you act on it, whoever raised it.
- **Observe.** A green test suite is test evidence. A proof is something you
  ran and watched in the running system, per [`PROOF.md`](PROOF.md).
- **Scope.** The PR's goal is the scope. A real problem outside it is a
  Follow-up or a Park, by its **Worth** verdict in the `impact` skill.
- **Draft.** The PR stays a draft. The user reads the code and marks it ready
  for review.
- **Comments.** Panel findings stay in the ledger. Every GitHub comment goes
  through the `leaving-pr-comments` skill.
- **Hedge.** The `hedge` CLI is on `PATH` or at `~/.local/share/hedge/engine/hedge`. When it is
  available, it holds the proof, prints the review level, and counts the
  reads. Otherwise, the ledger holds them.

## 1. Frame

Fetch the base branch, then write down:

- **Goal**: the outcome a user gets, in one or two sentences, and the issue it
  closes. Say what a user can do after the change that they cannot do on the
  base, and leave the design out. The goal is the oracle: behavior it does not
  ask for gets extra scrutiny, and so does behavior that no user can observe
  once the PR and the PRs below it merge, such as a parameter for a reader
  that no PR in the stack adds.
- **Approach**: the design the author chose, in a few bullets: the contracts
  it adds or changes and where the logic lives. It is a claim for the panel to
  judge, never a part of the goal.
- **Base** and the diff, `git diff origin/<base>...HEAD`.
- **Danger areas**: the hunks in the danger areas of the merge-risk rules in
  `pr-description`.
- **Split**: the PR is one slice, cut before the build by step 1 of
  `ship-it` or by the map's stack ticket. A PR with mixed concerns or more
  than about 400 changed production lines, or a migration together with a
  reader in another deploy unit, goes to the user with a proposed
  split before the first round; do not restack it yourself. In a stack, run
  the swarm on each PR, bottom up.
- **Proofs**: the proofs the PR owes per [`PROOF.md`](PROOF.md), with the
  persisted inputs and boundary formats the changed path touches.

Done when all six are written down.

## 2. Open the draft

1. Run the [design pass](PANEL.md#design-pass) when no PR exists yet, and fix
   what holds before anything else.
2. Run the **lane gate** that the user's agent instructions or the repo's
   agent docs name. When they name none, the repo's full local gate is the
   lane gate: the formatter, lint, typecheck, and tests that its agent docs,
   scripts, and CI configuration name. A step that times out fails. Rerun a
   per-file step, such as a linter, a formatter, or `semgrep`, on the changed
   files only:
   `git diff --name-only --diff-filter=d origin/<base>...HEAD`. Every other
   step that times out, and a per-file step that times out again, records a
   gap. Every later run of the lane gate follows the same rule. Done when
   every step is green or recorded as a gap.
3. Run every owed proof before review, the live run first, and save its
   evidence. For UI changes, the [UI walk](PROOF.md#ui-walk) captures the
   changed journey, and its screenshots are the PR's
   [UI evidence](../pr-description/references/ui-evidence.md). Record a gap for each owed proof you
   cannot run.
4. Push. When no PR exists, open a draft with `gh pr create --draft` and write
   the description with the `pr-description` skill. Once the PR number exists,
   register the owed proofs with `hedge proof require`, or `--none` with the
   reason when the PR owes none, then save the evidence
   and gaps from step 3 under it, as [Record](PROOF.md#record) describes.
5. Keep the proof and the ledger in storage that outlives the worktree and
   stays out of source history. The **ledger** holds every finding, thread,
   and check failure with its source, location, bucket, and evidence. With the
   `hedge` CLI, get the commit proof directory with
   `hedge proof path --repo <owner/repo> --pr <number> --commit <full SHA>`
   and save the verification output and captures there with `hedge proof save`.
   Keep the canonical ledger in its parent PR directory as `ledger.md`. Copy an
   existing Git-metadata ledger there once and keep its findings. Without the
   CLI, keep an existing durable ledger location, or create one directory per
   PR outside the repository.

Done when the PR exists, its head is your HEAD, and the description carries
the observed behavior and any verification gaps.

## 3. Rounds

A round works on one HEAD. Run its steps in order.

1. **Review.** With the `hedge` CLI, run `hedge proof level` before round
   one, and set another level now when the user's PR workflow says, since
   the first read pins it. The user's own request for a QA swarm in the
   thread takes level high. Then start round one on HEAD without naming lenses:
   `hedge proof review --repo <owner/repo> --pr <number> --commit <full SHA>`.
   The CLI prints the level line and runs the lenses of the
   [level](PANEL.md#levels). Add `--lens security` when the diff has a hunk
   in a security danger area, and `--lens ui`, `--lens systems`, or a Team
   perspective when its trigger in [`PANEL.md`](PANEL.md) holds; never pick the
   level's lenses yourself. Round two and later add
   `--scope fixes --base <previous round's SHA>` and the lenses whose findings
   you fixed.
   The CLI reserves the round, so a resumed session cannot reset the count,
   starts one reviewer per lens in the background, and returns. Then wait in
   one call with `hedge proof review --wait`, and call it again while it exits
   2. `hedge proof show` prints each lens with its model and raw answer. Exit 1
   names a lens that failed twice: run the same `review --lens` command, which
   reruns only the failed lenses. The same command resumes an unfinished
   round. The CLI saves the joined answers as the round's findings; keep your
   triage in the ledger. Do not edit the files under review while the panel
   runs. A timeout, an error, or no reply is not approval.
   Without the CLI, write the round number, scope, and HEAD to the ledger,
   dispatch the panel per the Lanes of [`PANEL.md`](PANEL.md), mark the round
   finished after the panel, and count the rounds from the ledger on resume.
   The level sets the base **budget** (3 reads at low, 4 at medium, 5 at high):
   every read counts, panels and final reads, clean reads too. When
   `hedge proof review` refuses a read, do what the refusal prints. Past the
   base budget, in mode auto or full, `--agent "<reason>"` runs up to 2 narrow
   `--scope final` reads (for fixes from a review bot, StampHog, the judge, or
   a proof failure) and never another full or fixes panel; three failing final
   reads in a row trigger the scope-cut brake. In mode supervised or auto, the
   user's `--override` runs a read past the ceiling. Otherwise list each
   non-blocking major under `## Known issues` in the PR body and answer it
   `known`; an open blocker still holds the merge. Never close and recreate a
   PR or split a small fix into a stack to reset a spent read budget: recreate
   or split only when the design itself changes. Without the CLI, keep the
   level's budget in the ledger.
   While the panel runs,
   wait at most 15 minutes until the review bots of the repo's recent PRs have
   reviewed HEAD and the **gating checks** on HEAD have finished. Record a bot
   that stays silent. The gating checks are the repo's **full gate** in CI:
   the required checks (`gh pr checks --required`), or every check when the
   repo marks none as required.
2. **Triage** every panel finding, unresolved review thread, bot comment on
   HEAD, and failed check per [`TRIAGE.md`](TRIAGE.md). Done when each one is
   in the ledger with exactly one bucket. With the `hedge` CLI, also record
   your answer to each finding of the round with
   `hedge proof respond ... --round <number> <responses file>`, one numbered
   item per finding in the findings' order, as [`PROOF.md`](PROOF.md) says:
   `1. fixed in <sha>: <how>`, `2. rejected: <why>`. Blockers, majors,
   findings without a severity, and `TESTS` items need an answer; minors and
   nits are noted and need none. When round one returns zero blockers, zero
   majors, and zero `TESTS` items, leave minor and nit findings unfixed and go
   straight to proof refresh and `hedge proof gate` rather than spending a read
   on optional polish. The gate's judge checks each answer against HEAD.
3. **Fix** every Fix and Call item. Fix a bug red first with the `tdd` skill:
   a test that fails on the bug, then the fix. Close the sibling sites a
   finding names in the same commit. Run the lane gate, verify the behavior
   the fixes affect, commit, and push. Refresh the description with
   `pr-description` before another panel reads it. Then answer the threads per
   the Sources in [`TRIAGE.md`](TRIAGE.md).

The round is clean when it produced no Fix or Call item. A clean first round
ends the rounds.

At level low, fixes after round one get narrow final reads within the level's
budget (3 base reads, plus up to 2 `--scope final` reads with `--agent`). At
medium and high, after a first round with fixes, run round two on the new HEAD.
It is narrow:
its panel runs only the lenses whose findings you fixed, plus Systems when its
trigger in [`PANEL.md`](PANEL.md) holds, and their briefs carry the fix diff,
`git diff <round 1 head>...HEAD`, in place of the full diff. When every fix
only renamed, reworded, or reformatted code, round two skips the panel, waits
for the bots and checks, and goes straight to the final read.

Round two is the last planned panel. Fix what it finds and push. Every commit after
the last reviewed one then gets a **final read**: one fresh reviewer from the
review lane reads the fix diff since that commit,
`git diff <last reviewed SHA>...HEAD`, in place of the full diff, with the
lens brief of the findings those fixes close. With the `hedge` CLI, run it
with `hedge proof review ... --scope final --base <last reviewed SHA>`: the CLI
runs the other family's reviewer on the fix diff, records its findings, and
prints them; answer them with `hedge proof respond ... --round final-<n>`. A final read
counts toward the budget. A fix from a final read is a new commit, so it gets
its own final read while the budget lasts; at the budget, the rule above
applies. The last read of the review phase covers every fix since the first
panel with the Correctness lens. Skip the final read when a review already
covered HEAD. A Fix item you cannot
close becomes a Decision, and the handoff is Blocked.

Done when every ledger item is fixed, rejected, or a Decision, and the full
gate is green in CI on HEAD. A check that has not reported yet is not green.
A check that waits for a maintainer to approve the run is a gap, not a
failure. A repo without CI relies on its full local gate green on HEAD; name
that as a gap.

## 4. Refresh proof

1. Rerun every owed proof whose behavior changed since its last run. For UI
   changes, use the refresh rules in
   [UI evidence](../pr-description/references/ui-evidence.md).
   Keep the evidence for the final reviewed commit in the proof storage from
   step 2. Evidence you reuse from an earlier commit gets
   `hedge proof save ... --kind <kind> --reuse-from <sha> --reason "<why>"`.
2. A failed proof is a Fix item in the ledger, and its fix gets a final read
   like any other. An unresolved proof blocks the handoff.
3. Update the description with `pr-description`. Its evidence and gaps
   describe the final behavior, its merge risk matches the final diff, and its
   Decisions block carries the same decisions and calls as the handoff, with
   the rounds and bots on its Involvement line.

Behavior that only production can show belongs to the post-deploy watch,
which the handoff names. Done when the description carries the final
evidence and gaps, a merge risk that matches the final diff, and the
Decisions block. With the `hedge` CLI, `hedge proof gate` also exits 0 or 3,
and `hedge proof receipt` then exits 0 on HEAD.

## 5. Hand off

Report to the user, then stop:

- The PR link and its outcome. **Ready**: every ledger item is fixed or
  rejected on `<short sha>`, the lane gate is green locally, the full gate is
  green (in CI, or the full local gate when the repo has no CI), every owed
  proof has evidence or an accepted gap, and no Decision is open. Report them
  in that order: lane gate, full gate, proofs. With the `hedge` CLI, quote the
  verdict line of `hedge proof gate` for the proofs, with its `judge` lines.
  A judge fail is a Fix item; `judge: unavailable` blocks until a rerun passes.
  **Blocked**: anything else, with what blocks it: the open
  Decisions, the unaccepted gaps, or a red check.
- The merge risk and its first bullet.
- The rounds, and the number of fixed and rejected items per source.
- **Decisions**: each load-bearing question the PR's tier leaves to the user,
  with your recommended answer.
- **Calls made**: each choice between defensible options, as a 🤖 decision
  line with the alternative, so the user can redirect it in one line.
- **Drafts**: each reply that needs the user's approval, with its thread URL.
- **Read first**: the danger hunks.
- **Follow-ups**: real problems outside the goal that earned a build verdict, with their worth lines.
- **Parked**: real problems the PR did not introduce, below the worth bar, with their tripwires.
- **Gaps**: each owed proof that could not run, with who accepted it per
  Gaps in [`PROOF.md`](PROOF.md), or as a Decision for the user;
  a lane that failed and its substitute; a skipped Team lane; a silent bot;
  a repo without CI; a step of the lane gate that could not run, as a
  Decision unless the full gate on HEAD runs that step.

When the user's agent instructions ask for a Slack message at the end of a
PR, end with it, formatted by the `slack-pr-update` skill. When the user asks
you to babysit the PR, the `babysit-pr` skill takes over; for "ship it" or
"stamp it", that skill does.
