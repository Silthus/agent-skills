---
name: build
description: Start every task that builds, fixes or changes code, docs or config. Size the work, revisit it when it grows, and conduct or take over a map in one thread.
metadata:
  requires: wayfinder research prototype grilling draft-pr impact lessons pr-description qa-swarm rollout usage-brief
---

# Build

Keep scope, decisions and results in the thread the human wrote in. Bring back links from every lane. Read only the path **Judge** selects.

## Brief

If the user asks to explore a change, use the questions below and stop at shared understanding. Exploration alone never authorizes a build. For other work covered by `none`, go to **Judge**.

**Trivial bypass.** When the work introduces no new capability or material change of scope, skip to **Judge** for a typo, copy or formatting fix, revert, dependency bump, review fix on an open PR, single-cause bug whose cause and fix the request names, or unchanged work under an approved brief, including one on an issue or map ticket.

**Grill before choosing a solution.** For a new capability or a substantial product or architecture change, even one PR, run [Shape](SHAPE.md#shape) with the user in Auto and Supervised. Skip grilling only when their request or an approved brief settles the outcome, scope and major trade-offs. Cite the source for each.

- **Outcome.** Who has the problem, why now and what would success look like? Ask even without a team metric when the purpose is unclear.
- **Scope.** What is the smallest useful version? What stays out?
- **Trade-offs.** Which choices change user behavior, coverage, contracts or who owns data? Show the consequences of credible alternatives.

Look up facts yourself. A named solution, existing pattern or council recommendation can inform an option. None establishes the user's intent. If a constraint narrows or replaces the promised outcome, bring that choice back to the signer before proceeding. In Full the agent signs and follows the mode's council rules.

For other changes, apply the **consent and rewrite test**. Is a choice settled by the request, an accepted decision or an existing contract? If it is open and another answer changes the outcome, scope, ownership or contract, or forces a PR rewrite, settle it in Shape. Decide mechanical details yourself unless the mode reserves them for the user.

Settle the brief before production edits, including the first edit of a one-off. Use at most five lines for a small change and a picture or contract when structure moves. Research and throwaway prototypes may inform a round.

## Judge

Take the first match. A brief question alone never increases size.

| Size | Test | Path |
| --- | --- | --- |
| `none` | Question, status, lookup, explanation, someone else's review, or work already owned by an open PR or lane unless **Critical point** applies. A running build uses **Judge again**. | Answer or continue the owning skill. End this build. |
| `one-off` | One session, no PR or one PR of at most about 400 changed production lines, no prototype or contract first. | [ONE-OFF.md](ONE-OFF.md) |
| `issue` | Larger or needs a prototype or contract, with a clear destination and one stack of at most 3 PRs in one repository. | [ISSUE.md](ISSUE.md) |
| `map` | More than 3 PRs, multiple stacks or repositories, or too much uncertainty to list the slices. | [MAP.md](MAP.md), then [LANES.md](LANES.md) for workers |

Add every applicable **first step**. Prototype and contract require at least an issue.

- `research` when a design still depends on an external fact after checking the primary source or running system. Use the `research` skill for that investigation or on request.
- `prototype` for open questions about appearance or behavior.
- `contract` for an interface, data shape or rollout rule shared by slices or workers, or a changing contract a released client reads.

Break ties toward the smaller size only after scope is settled. For every size except `none`, before the first change state the **verdict line** and continue in the same turn, e.g. `Build: issue + research. <one reason>.`

## Start

What the user asked for starts now. For an idea they only voiced, or work you add yourself, run `impact` when installed right after the verdict line: **Worth** first for fixes and performance changes, then **Start**. A park ends the build with its park line. Otherwise follow the selected path. A map records the result in its body.

## Critical point

When evidence reopens scope, architecture, a contract, state ownership or user-visible behavior, pause only the affected slice. Follow [Critical point](SHAPE.md#critical-point) and the thread's mode for who decides.

## Judge again

Reassess when the human adds scope or the work exceeds its size, including a new repository. Only grow. Announce the new verdict, read its path and carry the one-off as the first issue slice or the issue as the map destination.
