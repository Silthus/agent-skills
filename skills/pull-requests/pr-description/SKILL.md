---
name: pr-description
description: Write or refresh a PR body before `gh pr create` or `gh pr edit --body`, including follow-ups, review fixes and rebases. Use the repository's description skill and template alongside this one.
metadata:
  requires: blast-radius impact leaving-pr-comments merge-risk qa-swarm
  credits:
    - skill: pr
      author: Matt Pocock
      license: MIT
      url: "https://github.com/mattpocock/skills"
    - skill: show-me
      author: Dex Horthy
      organisation: Humanlayer
      url: "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md"
---

# PR description

Write for a teammate who has never seen the thread. Show who hit the
problem, what changed, which lines need a human read and what remains unproven.

## Steps

1. Read the diff, live body (`gh pr view <n> --json body --jq .body`),
   repository instructions and PR template. Keep their headings, media and
   length rules. Without a template or description skill use
   [full body](references/full-body.md).
2. Collect **Author facts** and grade **Merge risk**.
3. Edit the live body in place. Map **Reviewer sections** to the repo's
   headings. Keep every image, link, checked box and fact from existing notes.
   Refresh merge risk, Impact when applicable, proof and decisions in the same edit.
4. Check CI, push the body, then run the receipt when the gate has run on
   HEAD. Read back the live body. Repeat on each change.

## Author facts

Check the thread, ticket, map and receipt. Ask the driver for missing facts.
Write `unknown` when a reviewer needs an answer nobody knows. Keep the
Decisions table or the no-decisions line.

Collect the facts for each section below, including what the driver checked
(design, code or neither), why each chosen number has its value, any judge
or risk disagreement, whether the judge and receipt cover HEAD, and the
outcome of each owed check.

## Reviewer sections

Map each section to the repository's own heading, such as "Motivation and
Context" for Problem. Write as much as the reviewer needs to judge the change,
say each fact once, and leave out what the diff shows by itself.

- **Problem**: who met the problem and what they saw or could not do. When
  nobody has met it yet, say so and why it matters now.
- **Changes**: the new behavior from the person's side, then the shape of the
  change. Add what helps this reviewer: the option you rejected and why, a
  [picture](references/picture.md) when words explain the mechanism badly, the
  lines that need a human read with the question to answer there, and the PRs
  this one depends on or blocks.
- **Test section**: open it with `**What was proven, and what not**`: a ✅
  bullet per run or read beyond CI and what it showed, and a ❌ bullet per
  thing nothing showed. A receipt or judge that is missing, older than
  HEAD, or failed at HEAD gets one ❌ bullet. State CI as CI below says.
  The test rationale and the receipt follow as Proof says. What the driver
  checked goes in the template's agent-context block, or in this list when
  the template has none.
- **Known issues**: their own heading, after the test section, one bullet
  each, outside any collapsed block.

### CI

CI changes within minutes, so a CI fact names its commit and the time it
was read: `CI at <short SHA>, read <YYYY-MM-DD HH:MM> UTC: <state>.` Read it
with `gh pr checks <n>` or the check runs of HEAD right before you push the
body, and read it again on each later push. The state names every run that
failed, was cancelled, or still runs, and the skipped runs: by name when a
required check or a job that this change should run was skipped, else as
one phrase, such as `the rest skipped by path filters`. A cancelled or
skipped run is not a pass: write `all pass` only when no run failed, was
cancelled, or still runs. When the commit is not HEAD, the line says so.
The repository's own CI rule, such as no pass counts, still holds.

## Merge risk

Grade every diff with `merge-risk` and [merge-risk rules](references/merge-risk-rules.md).
Use the [merge-risk block](references/merge-risk-block.md) with its
`<!-- merge-risk -->` markers, one line per category, the Tier line and
Rollout when required. Keep the highest-risk gaps here and move all others
to Known issues.

## Impact

After the problem use `impact` when installed. Omit the section when it
says to, including most fixes. For a map narrow its section to this PR,
validate the insight against **Pick the metric** and replace it or follow
the no-metric rules if needed. Skip pushback already settled on the map.
Keep numbers, customer data and internal findings from private maps out of
public bodies, including decision lines.

## Proof

Keep generated receipt markers and contents intact, even when stale.
For [QA proofs](../qa-swarm/PROOF.md) follow [Proof receipt](references/receipt.md)
for evidence storage, uploads and errors. After the body edit and
`hedge proof gate` on each new head run
`hedge proof receipt --repo <owner/repo> --pr <number> --commit <full SHA>`.
Resolve warnings and verify the live receipt covers HEAD. Above it write
only the proof list and rationale.

## Decisions

Include each load-bearing decision or call from [triage](../qa-swarm/TRIAGE.md)
and each revision to an earlier decision. Exclude mechanical choices,
process and slice summaries. Use [Decision rows](references/decisions.md)
for attribution, recording, comment approval and links. Sort 👤, 👍, 🤖.
Keep this exact header.

```markdown
| Question | Answer | Who | Where |
| --- | --- | --- | --- |
```

With no rows, put the following line in the body as plain text on its own,
outside code blocks and HTML comments.

No load-bearing decisions.

Put the table or the no-decisions line inside the template's collapsed
agent-context block when it has one, otherwise in a Decisions section after
the evidence.

A question put to the user without an answer is open, not a decision. List
it on an **Open** line with the recommendation, outside any collapsed
block, at the end of the changes. It blocks the PR until the user answers.
