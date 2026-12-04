---
name: build
description: Size and run new work that changes code, docs, or config, from a one-line fix to a project of many pull requests, in the one thread the human talks to. Use at the start of every task that builds, fixes, or changes something, when running work outgrows its size, and when asked to conduct a map or take one over.
metadata:
  requires: wayfinder research prototype grilling
---

# Build

Take a request to shipped work in **one thread**: the thread the human wrote in. That thread sizes the work, prepares what a decision needs, shapes the work with the human in conversation, builds on its own, and comes back with the result. Workers leave the thread as lanes, and their results come back to it as links. The human talks to this thread only.

## Judge

Read the request, the thread so far, and the code it touches. Take the first size whose test holds:

| Size | Test | Path |
| --- | --- | --- |
| `none` | A question, a status check, a lookup, an explanation, or a review of someone else's work. Also more work inside an open pull request or a lane that another skill started, such as a review fix, a map ticket, or a loop lane: that skill carries it. A running build judges again instead. | Answer it, or go on with that skill. The build ends. |
| `one-off` | One session finishes it in one pull request of at most about 400 changed production lines, or in a change with no pull request, and no **important question** is open. | [ONE-OFF.md](ONE-OFF.md) |
| `issue` | Bigger than a one-off, such as a second pull request, more than about 400 production lines, or an important question that is open before the code, and still one stack of at most 3 pull requests in one repository with a clear destination. | [ISSUE.md](ISSUE.md) |
| `map` | More than 3 pull requests, more than one stack, several repositories, or a destination still in fog: you cannot yet list the decisions. | [MAP.md](MAP.md) |

Then add each **first step** whose test holds. A first step other than `research` makes the size at least `issue`.

- `research`: a fact outside this repository decides the shape, such as a third-party API, a price, or a limit.
- `prototype`: how it looks or behaves is open, such as a layout or a state model the human should see first.
- `contract`: two slices or two workers will share an interface, a data shape, or a rollout rule, or the change moves a contract that a released client reads.

When two sizes fit, take the smaller one: judging again catches growth.

Say the **verdict line** and go on in the same turn. It is a statement, not a question: `Build: issue + research. <one reason>.`

Done when, for every size but `none`, the verdict line stands in the thread before the first change.

## Important questions

An **important question** is one that the human answers. Every other decision is yours: take it, write it down where the work lives, and report it at the return. A question is important when one of these holds:

- **It changes the shape**: a contract between modules or with a released client, the data model, what a user sees, or the destination itself.
- **It is hard to undo**: a migration, a public API, a send, a deletion.
- **Only the human can answer it**: a teammate's wish, a price, a priority.

Yours are, for example, names, file layout, test shape, and the fix for a review finding.

An important question that comes up during the build is a **critical point**. The user's agent instructions can move this line, such as a mode that asks at more points or at none. Where they do, they win. A rule against plan questions does not move it, per [SHAPE.md](SHAPE.md).

## Judge again

Judge again when the work outgrows its size's test: a one-off passes about 400 production lines, needs a second pull request, or meets an important question; an issue needs a fourth pull request or a second stack; any build reaches another repository; or the human adds scope. Say the new verdict line, read the new size's file, and carry the work you have: a one-off becomes the first slice of the issue, and an issue becomes the destination of the map. A running build only grows; when scope shrinks, finish at the current size.

## Start

Right after the verdict line, run the `impact` skill when it is installed: its **Worth** check first for a bug fix or a performance change, then its **Start** decision. A park ends the build with its park line. A map writes the result into its body, per [MAP.md](MAP.md).
