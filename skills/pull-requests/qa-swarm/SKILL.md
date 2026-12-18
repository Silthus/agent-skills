---
name: qa-swarm
description: >-
  Take a PR to review-ready with a cross-model reviewer panel, and review
  draft plans for overengineering. Use when a PR gets its review, when the
  user asks for a QA swarm, or before a spec, an issue, or a map is shaped
  or published.
metadata:
  requires: code-review tdd babysit-pr impact leaving-pr-comments merge-risk pr-description rollout share-preview ship-it slack-pr-update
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
    - skill: spec-kit constitution gates, the gates of the plan pass
      author: GitHub (MIT)
      url: "https://github.com/github/spec-kit"
---

# QA swarm

For a draft plan, spec, issue or map, use [Plan pass](SPEC.md) and stop here.

For a PR, frame the goal, prove the behavior and have independent reviewers
check the diff. Fix verified issues and review the fixes. Leave the PR in
draft for the user or calling delivery workflow.

## Rules

- Start fresh reviewers for every read. Review and Fresh eyes use different
  model families, the latter the author's. You frame, triage and fix.
- Verify claims at HEAD. Keep panel findings in the ledger and route every
  GitHub comment through `leaving-pr-comments`. Apply `impact` **Worth** to
  real problems outside the goal for Follow-up or Park.
- Keep tests and observed behavior distinct. Run and save [proofs](PROOF.md).
- Use `hedge` on `PATH` or at `~/.local/share/hedge/engine/hedge`.
  `hedge proof review --help` owns the read limits and stop rules.
  `hedge proof gate --help` owns gate checks and exit meanings.

## 1. Frame

Fetch the base and record all six items before review.

1. **Goal** in one or two sentences and the issue it closes. State what a
   user can now do. Scrutinize unrequested behavior and work no caller
   can observe even after lower layers merge.
2. **Approach** separately, including contracts and where the logic lives.
   The panel judges it against the goal.
3. **Base** and `git diff origin/<base>...HEAD`.
4. **Danger areas** from the merge-risk rules of `pr-description`.
5. **Split** per `ship-it` step 1 or the map ticket. Propose a split to the
   user before round one for mixed concerns, more than about 400 changed
   production lines or a migration paired with a reader in another deploy
   unit. Never restack it yourself. Review stacks bottom up, one PR at a time.
6. **Proofs** owed under [Kinds](PROOF.md#kinds), including persisted inputs
   and boundary formats the changed path touches.

## 2. Open the draft

1. Before opening a PR, follow [Design pass](PANEL.md#design-pass) and its size check. Fix what holds.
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
   and check failure with its source, location, bucket, and evidence. Get the
   commit proof directory with
   `hedge proof path --repo <owner/repo> --pr <number> --commit <full SHA>`
   and save the verification output and captures there with `hedge proof save`.
   Keep the canonical ledger in its parent PR directory as `ledger.md`. Copy an
   existing Git-metadata ledger there once and keep its findings.

Done when the PR exists, its head is your HEAD, and the description carries
the observed behavior and any verification gaps.

## 3. Rounds

Follow [Rounds](ROUNDS.md) on each head. Run `hedge proof level` and set
any required level before the first read pins it. A user's explicit QA
swarm request takes high. Recheck deferred Design and apply the triggers
in [Panel](PANEL.md). Let the CLI choose the default lenses.

1. Review one HEAD at a time. Wait for the panel without editing the diff.
   A silent or failed reviewer gives no approval.
2. [Triage](TRIAGE.md) each finding, unresolved thread, bot comment and
   failed check into one ledger bucket. Answer blockers, majors and ungraded
   items including `TESTS` with `hedge proof respond`. Leave minors and nits
   out of the review loop.
3. Fix every Fix and Call, testing bugs red first with `tdd`. Verify and
   complete any required pre-push read before pushing and updating the PR. Follow [Rounds](ROUNDS.md) for fixes, pruning and
   final reads. A round that produced no Fix or Call is clean.
   Never reset the budget by recreating a PR or splitting a fix. Obey a refused read. Open blockers
   block handoff.

Require green gating checks at HEAD. Record a missing CI system or a run
waiting for maintainer approval as a gap. A pending check is never green.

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
Decisions block. Run `hedge proof gate` on HEAD and follow its verdict and
required actions. After a pass or pending gap decision run `hedge proof receipt`
and require exit 0 on HEAD. A pending gap still blocks Ready.

## 5. Hand off

Report to the user, then stop:

- The PR link and its outcome. **Ready**: every ledger item is fixed or
  rejected on `<short sha>`, the lane gate is green locally, the full gate is
  green (in CI, or the full local gate when the repo has no CI), every owed
  proof has evidence or an accepted gap, and no Decision is open. Report them
  in that order: lane gate, full gate, proofs. Quote the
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
