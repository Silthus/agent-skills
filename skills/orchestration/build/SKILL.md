---
name: build
description: Start every task that builds, fixes or changes code, docs or config. Size the work, revisit it when it grows, and conduct or take over a map in one thread.
metadata:
  requires: wayfinder research prototype grilling draft-pr impact lessons pr-description qa-swarm rollout usage-brief
---

# Build

Keep scope, decisions and results in the thread the human wrote in. Bring back links from every lane. Read only the path **Judge** selects.

## Brief

For work already covered by `none`, go to **Judge**. Before sizing or editing new work, check the request, thread and affected code. Use the **Trivial bypass** and skip to **Judge** for a typo, copy or formatting fix, revert, dependency bump, review fix on an open PR, single-cause bug whose cause and fix the request names, or unchanged work within an approved issue, map ticket or signed brief.

Otherwise state the destination, scope and exclusions, architecture and seams. Use at most five lines for a small change and a picture or contract when structure moves. Apply the **consent and rewrite test** to each commitment.

1. **Consent.** Did the user, an accepted decision or an existing contract settle it? Check what the product already does. A plausible default never proves consent.
2. **Rewrite.** Would another defensible answer change what ships, how much to build, ownership of durable state or a contract, or force a PR rewrite?

A commitment without consent that triggers a rewrite is **unsettled**. Trace settled choices to their source. Decide mechanical details yourself unless the mode reserves them for the human.

Settle every open commitment with the mode's signer per [Shape](SHAPE.md#shape) before production edits. For a one-off, do this before the first edit. When preparation is needed, carry the brief into Shape on the selected path. Read-only research and throwaway prototypes may come first.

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

Immediately after the verdict line run `impact` when installed. Run **Worth** first for fixes and performance changes, then **Start**. A park ends the build with its park line. Otherwise follow the selected path. A map records the result in its body.

## Critical point

When evidence reopens scope, architecture, a contract, state ownership or user-visible behavior, pause only the affected slice. Follow [Critical point](SHAPE.md#critical-point) and the thread's mode for who decides.

## Judge again

Reassess when the human adds scope or the work exceeds its size, including a new repository. Only grow. Announce the new verdict, read its path and carry the one-off as the first issue slice or the issue as the map destination.
