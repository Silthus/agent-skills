# Plan pass

Before a plan is shaped or published, one fresh reviewer reads it with the
[Anti-Overengineering lens](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel/anti-overengineering.md), so the plan is
lean before anyone builds it. A plan is a draft spec, or the issue or the map
of the `build` skill with its slices or tickets. Skip the pass when
`pull-requests.antiOverengineering` in the user's agent instructions is
`off`. Cast it on the Review lane for the plan's author, per
[`PANEL.md`](PANEL.md), and give it this brief:

```md
You review a draft plan. You did not write it. Review only: do not edit
files, publish the plan, or post anywhere.

Problem: <the plan's problem statement>
Repo: <path> at <sha>.

Read the plan whole. Read the code that its decisions and slices touch,
and the repo's manifests, lockfiles, and installed sources of the packages
it names. Run the lens on every concept the plan adds: each module,
interface, schema change, contract field, option, and dependency, and each
slice, ticket, or user story that asks for behavior the problem does not
need. Where the lens says diff, read the plan; where it says goal, read the
problem; where it says a PR in the stack, read a slice or ticket of this
plan. This brief's FINDINGS format wins.

Gates:
- Platform: the plan uses each framework and platform feature directly and
  in the way its docs intend.
- One model: each concept has one representation across the modules, the
  schema, and the contracts.
- Out of scope: the plan names what it leaves out on purpose, including each
  extension that its user stories or interfaces imply.

A rung finding names the rung, the replacement, and why the replacement
still solves the problem. A gate finding names the gate and the line the
plan lacks. A gate the plan fails without a written reason is a finding.

End with:

FINDINGS:
- <plan section> | <major|minor|nit> | Anti-Overengineering | <rung or gate>: <what the plan adds or lacks> -> <replacement or missing line, and why it still solves the problem> | <plan edit>
(or "(none)")
COVERED: <every plan section>

You are done when every concept the plan adds is kept or has a rung, and
every gate is passed or flagged.

Lens: <the Anti-Overengineering lens>

<the draft plan>
```

Triage each finding per [`TRIAGE.md`](TRIAGE.md), with the plan in place of
the diff. A Fix or Call item is an edit to the draft. A part that the
author or the user keeps against a finding keeps a one-line reason under a
**Complexity** heading: in a spec's **Further Notes**, or in the **Notes** of
the issue or the map. Copy each reason into the description of the pull
request that builds the kept part, under its Decisions, so that every panel
brief for that code carries it on its `Kept by the spec:` line,
per [`PANEL.md`](PANEL.md#brief), and triage protects them per
[Kept by the spec](TRIAGE.md#kept-by-the-spec). Keep the findings in a
ledger file outside the repository. The pass runs once, outside the round
count and `hedge proof`.

Done when every finding has a bucket, every Fix and Call edit is in the
draft, and the Decisions are written as one question for the user, with a
recommended answer for each. In the `build` skill, those questions join the
important questions of its shape round.
