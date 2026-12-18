# Fit the body to its budget

Write every block within its cap, and say each fact once: a fact in the
merge-risk block or Rollout is not repeated in the ❌ list or Known issues.

| Block | Cap | The rest goes to |
| --- | --- | --- |
| Merge-risk block | one line per category, at most two one-sentence gap bullets each, and the Tier line; one line per Rollout entry | Known issues |
| Receipt | each "What ran" and "Result" cell one clause of at most twelve words, saved as [Proof](../SKILL.md#proof) says | the evidence file |
| What was proven | no ✅ bullet that repeats a receipt row; every ❌ bullet stays | the receipt |
| Test rationale | two sentences | the tests |
| Decisions | the rows Decisions names; after fold step 3, the rows it keeps | the target of fold step 3 |

The block cap is hard: the proof judge in `hedge proof gate` fails a
category with more than two gap bullets. Keep the gaps that raise the risk
most. List each other gap under Known issues, one sentence each; the proof
judge accepts a gap named there. Each Rollout line stays, one line each.

When the body still passes its cap, fold in this order until it fits:

1. **Known issues**: one sentence each, without a file and line prefix.
2. **Changes**: the `(mechanical)` bullets merge into one line.
3. **Decisions**: keep the table, and drop rows from it. Keep every 👤
   and 👍 row. Keep a 🤖 row only when it sets a value, a limit, an
   accepted gap, or a rejected design that a reviewer must check. Keep at
   least one row. Under the table, link the rest:
   `<n> more lines in [<target>](<link>).` The target is the first that
   holds every row: the PR's decisions comment, posted first as [Decisions](../SKILL.md#decisions)
   says when you may post it; the full receipt, when its decision ledger
   holds the rows; the map's or the ticket's decision lines. Count `<n>`
   at the target. With no target, every row stays.

Never cut an element to fit: the picture, Read yourself, a ❌ bullet, the
merge-risk categories, the Tier and Switch-off lines, the receipt block,
and the Decisions table stay (fold step 3 drops rows, never the table). Never replace the table with a link: the
reviewer reads it in the body, and `hedge proof gate` fails a body without
it. When every block
is folded and the body still passes 800, the PR is too large to review from
its description: say so in the handoff and propose a stack. A small change
over 350 has a block that repeats a fact or the diff: cut it.
