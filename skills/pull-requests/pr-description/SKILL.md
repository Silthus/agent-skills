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
2. Collect **Author facts**. Grade **Merge risk** before choosing the **Word budget**.
3. Edit the live body in place. Map **Reviewer sections** to the repo's
   headings. Keep every image, link, checked box and fact from existing notes.
   Refresh merge risk, Impact when applicable, proof and decisions in the same edit.
4. Check CI and word count, push the body, then run the receipt when the
   gate has run on HEAD. Read back the live body and verify every required
   section, insert and limit. Repeat on each change.

## Author facts

Check the thread, ticket, map and receipt. Ask the driver for missing facts.
Write `unknown` when a reviewer needs an answer nobody knows. Omit optional
lines without evidence, such as an Involvement count. Keep the Decisions
table or the no-decisions line.

Collect the facts for each section below, including what the driver checked
(design, code or neither), why each chosen number has its value, any judge
or risk disagreement, whether the judge and receipt cover HEAD, and the
outcome of each owed check.

## Reviewer sections

Map each section to the repository's own heading, such as "Motivation and
Context" for Problem, and keep the body inside the word budget below.

- **Problem**: one or two bullets on who met the problem and what they saw
  or could not do. The mechanism belongs in Changes. When nobody has met it
  yet, say so and why it matters now.
- **Changes**: the new behavior from the person's side in two to four
  sentences, then the shape of the change and one
  `Rejected: <option>, because <reason>.` line. A config or copy change
  has the line only when another value or wording was weighed, such as a
  staged list of teams in place of all of them; otherwise leave the line
  out, and never write `Rejected: unknown`. Then the **picture slot**,
  filled as [picture](references/picture.md) says. Then one bullet per
  other change a person can notice; mark the rest `(mechanical)`. Then a
  `Depends on:` line and a `Blocks:` line naming the PRs by number, when
  there are any.
- **Read yourself**: the last line of Changes. One to three links to
  `https://github.com/<owner>/<repo>/blob/<full HEAD SHA>/<path>#L<a>-L<b>`,
  each with the question to answer while reading:
  `**Read yourself:** [<lines>](<link>): <question>` When the diff and the body settle every question, write
  `**Read yourself:** No code reading needed: <reason>.`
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

### Word budget

Use 400 to 800 words. The 800-word limit is hard. Cap a small change at 350 when it changes about
50 lines or fewer excluding tests and generated files, grades low or medium
and has a two-way door. Use one or two bullets per section for small changes.
One sentence can describe the behavior. Keep every ❌ and write each fact once.

Run `bun scripts/word-count.ts <body file>` from this skill's folder.
It exits 1 above 800, or above 350 with `--small`. Without Bun use `wc -w`
excluding only the receipt, fenced code and diagrams, template checklist and
release status lines, and HTML comments. Count tables, collapsed blocks,
Known issues and merge risk. A tighter template aim never removes an insert.

Keep at most two one-sentence gaps per category, one line per Rollout entry,
two sentences of test rationale and twelve words per receipt cell. Never
repeat a receipt row as a ✅. For overflow follow [block caps and folding
order](references/folding.md) before cutting anything.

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
Keep this exact header and keep the table even after folding.

```markdown
| Question | Answer | Who | Where |
| --- | --- | --- | --- |
```

With no rows, put the following line in the body as plain text on its own,
outside code blocks and HTML comments.

No load-bearing decisions.

Put the table, or the no-decisions line, and one **Involvement** line under it inside the template's
collapsed agent-context block when it has one; otherwise in a Decisions
section after the evidence. The Involvement line names the grilling rounds
answered, the prototypes iterated with their round counts, the reviews run
(panel lanes and bots), and whether proof was captured. It carries no
numbers beyond those counts. Name only what happened: leave out each part
with nothing on record, and the whole line when nothing is.

A question put to the user without an answer is open, not a decision. List
it on an **Open** line with the recommendation, outside any collapsed
block, at the end of the changes. It blocks the PR until the user answers.
