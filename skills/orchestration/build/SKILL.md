---
name: build
description: Size and run new work that changes code, docs, or config, from a one-line fix to a project of many pull requests, in the one thread the human talks to. Use at the start of every task that builds, fixes, or changes something, when running work outgrows its size, and when asked to conduct a map or take one over.
metadata:
  requires: wayfinder research prototype grilling
---

# Build

Take a request to shipped work in **one thread**: the thread the human wrote in. That thread aligns on scope and architecture before edits, sizes the work, prepares what a decision needs, builds on its own, and comes back with the result. Workers leave the thread as lanes, and their results come back to it as links. The human talks to this thread only.

## Brief

Before sizing or editing any new work (every size except `none`), check whether scope and architecture are already settled.

**Trivial bypass** (skip the brief and go straight to **Judge**):

- a typo, copy, or formatting fix;
- a revert or dependency version bump;
- a review fix on an open pull request;
- a single-cause bug fix whose cause and fix the request already names;
- work inside an already-approved issue, map ticket, or signed brief whose scope has not changed.

For everything else, read the request, the thread, and the code it touches, then draft a compact **Brief**: destination in one sentence, what is in and out of scope, and the architectural approach and seams (at most 5 lines for a small change; a picture or contract when structure moves).

Run the **consent and rewrite test** on every scope and architecture commitment in the brief:

1. **Consent:** Did the user's request, an accepted prior decision, or an existing contract already settle this? Check how the current product handles the same case before reopening it. An agent's own plausible default or recommendation is an option to offer, never proof that the choice is settled.
2. **Rewrite:** Would a different defensible answer change what ships to a user or caller, how much we build, which module or team owns durable state or a contract, or force rewriting a pull request?

Any commitment that fails **Consent** and triggers **Rewrite** is **unsettled**. Mechanical details (names, file layout, internal helpers, test seams, review fixes) stay out of the brief and belong to the agent unless the thread's mode keeps them for the human.

- **Nothing unsettled** (every commitment traces to the user's request, a prior decision, or an existing contract): go straight to **Judge**.
- **One or more unsettled commitments**: settle them with the signer before writing production code, per [SHAPE.md](SHAPE.md) (the thread's mode names the signer and when to consult the council). Read-only research and throwaway prototypes may run first so the brief brings concrete facts. When the request is a `one-off`, ask the brief card right here before the first edit; when preparation (`research`, `prototype`, `contract`, or a map) is needed first, carry the brief into the Shape step of `ISSUE.md` or `MAP.md`.

Done when every scope and architecture commitment is either bypassed as trivial, traced to an existing source, or settled by the signer before the first production edit.

## Judge

Read the request, the thread so far, and the code it touches. Size strictly by pull-request count and preparation needs; asking a brief question never upgrades a `one-off` into an `issue`. Take the first size whose test holds:

| Size | Test | Path |
| --- | --- | --- |
| `none` | A question, a status check, a lookup, an explanation, or a review of someone else's work. Also more work inside an open pull request or a lane that another skill started, such as a review fix, a map ticket, or a loop lane: that skill carries it (unless new evidence changes a settled commitment of the brief, which triggers **Critical point**). A running build judges again instead. | Answer it, or go on with that skill. The build ends. |
| `one-off` | One session finishes it in one pull request of at most about 400 changed production lines, or in a change with no pull request, with no `prototype` or `contract` first step. | [ONE-OFF.md](ONE-OFF.md) |
| `issue` | Bigger than a one-off, such as 2 or 3 pull requests, more than about 400 production lines, or a `prototype` or `contract` first step, and still one stack of at most 3 pull requests in one repository with a clear destination. | [ISSUE.md](ISSUE.md) |
| `map` | More than 3 pull requests, more than one stack, several repositories, or a destination still in fog: you cannot yet list the slices. | [MAP.md](MAP.md) |

Then add each **first step** whose test holds. A first step other than `research` makes the size at least `issue`.

- `research`: a fact outside the repository still decides the design after a direct check of the primary source or running system. Use the `research` skill for that investigation or when the user asks for it.
- `prototype`: how it looks or behaves is open, such as a layout or a state model the human should see first.
- `contract`: two slices or two workers will share an interface, a data shape, or a rollout rule, or the change moves a contract that a released client reads.

When two PR sizes fit after scope is settled, take the smaller one: judging again catches growth. Never use this tiebreaker to skip **Brief** or to settle how much to build without asking.

Say the **verdict line** and go on in the same turn. It is a statement, not a question: `Build: issue + research. <one reason>.`

Done when, for every size but `none`, the verdict line stands in the thread before the first change.

## Critical point

An unsettled commitment that surfaces during the build — because new evidence would change a settled sentence of the brief, a contract, durable state ownership, user-visible behavior, or scope — is a **critical point**. Pause only the affected slice and settle it per **Critical point** in [SHAPE.md](SHAPE.md). The thread's mode skill says who answers it and what else belongs to the human.

## Judge again

Judge again when the work outgrows its size's test: a one-off passes about 400 production lines, needs a second pull request, or needs a prototype or contract; an issue needs a fourth pull request or a second stack; any build reaches another repository; or the human adds scope. Say the new verdict line, read the new size's file, and carry the work you have: a one-off becomes the first slice of the issue, and an issue becomes the destination of the map. A running build only grows; when scope shrinks, finish at the current size.

## Start

Right after the verdict line, run the `impact` skill when it is installed: its **Worth** check first for a bug fix or a performance change, then its **Start** decision. A park ends the build with its park line. A map writes the result into its body, per [MAP.md](MAP.md).
