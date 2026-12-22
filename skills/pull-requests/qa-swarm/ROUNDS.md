# Review a PR head

## Panel

Use [Design pass](PANEL.md#design-pass) for the Design lens and
[Levels](PANEL.md#levels) for the default panel. Run
`hedge proof review --repo <owner/repo> --pr <number> --commit <full SHA>`.
Add `--lens security` for security danger areas and `--lens ui`,
`--lens systems` or Team perspectives when [Lenses](PANEL.md#lenses) applies.

While the panel runs, allow at most 15 minutes for the bots seen on recent
PRs and the gating checks on HEAD. Record silent bots. The full CI gate is
`gh pr checks --required`, or all checks when none are required.

Block on `hedge proof review --wait`. Repeat on exit 2. Use `hedge proof show`
for models and raw answers. On a failed lens retry the same `review --lens`
command with every `--knowledge` argument. It resumes the reservation and
reruns only failed lenses. Follow [Lanes](PANEL.md#lanes) for spent quota.
Never edit under review or treat timeouts, errors or silence as approval.

## Findings

Give each panel finding, unresolved review thread, bot comment on HEAD and
failed check one [triage bucket](TRIAGE.md) in the ledger. Fix each Fix
and Call. Start a bug fix with a failing test per `tdd` and close its sibling
sites in the same commit. Run the [lane gate](SKILL.md#2-open-the-draft),
verify the changed behavior and commit. Record answers in findings order
with `hedge proof respond ... --round <number> <responses file>` per
[Record](PROOF.md#record). The judge checks each answer against HEAD.
Push after any required pre-push read, refresh `pr-description` and answer
threads per [Sources](TRIAGE.md#sources).

## Fixes and final reads

Use `hedge proof review --help` for the pinned level's budget, stop rules,
permitted scopes and closing read. Follow each refusal and the thread's mode.
Never solicit `--override` in auto or full. Never recreate a PR or split a
small fix to reset its count.

- A clean first round ends the rounds. For low use final reads for fixes.
  At medium or high when the level still calls for round two, review
  `git diff <round 1 head>...HEAD` with `--scope fixes --base <previous round's SHA>`.
  For rename, wording or formatting fixes alone, wait for bots and checks
  and go to final read. Round two is the last planned panel. The CLI decides
  which lenses apply to a fix diff.
- After the last planned panel's fixes, run [Prune pass](PANEL.md#prune-pass)
  once when its growth threshold is met. Skip the final read when review already covers HEAD.
  For uncovered fixes use `git diff <last reviewed SHA>...HEAD` and
  `hedge proof review ... --scope final --base <last reviewed SHA>`.
  Use a fresh reviewer from the other family. Answer with
  `hedge proof respond ... --round final-<n>`. The last read covers every
  fix since the first panel for correctness, including fixes from final reads.
- When the CLI permits a closing read on an unpushed fix, run it before
  pushing that commit. At the cap follow the CLI's cut or revert instructions
  and list remaining non-blocking majors under `## Known issues` with a
  `known` answer per [Triage](TRIAGE.md). A Fix you cannot close becomes a
  Decision and blocks handoff.

Return to [Refresh proof](SKILL.md#4-refresh-proof) when every item is fixed,
rejected or a Decision and the full gate is green. Without CI require the
full local gate on HEAD and record the gap.
