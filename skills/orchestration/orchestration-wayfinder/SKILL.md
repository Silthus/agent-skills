---
name: orchestration-wayfinder
description: Bring a wayfinder map that was charted before `build` conducted maps into the new flow. Use when a map to conduct or take over has grilling or spec tickets, a Stacks board, or a `Conductor:` line.
metadata:
  requires: build
---

# Orchestration Wayfinder

The `build` skill conducts maps now, in the one thread the human talks to. Read [`build`](../build/SKILL.md), then its [MAP.md](../build/MAP.md) and [LANES.md](../build/LANES.md), and conduct the map from this thread.

## A map charted before the move

Bring an open map into the new flow once, when you take it over:

- **`wayfinder:grilling` ticket, open.** Bring its open questions to the human in this thread as one **Shape** round, per `SHAPE.md` in `build`. Record the answers on the ticket and close it. Leave out each question that is not important; decide it and write the decision line.
- **`wayfinder:spec` ticket.** A published spec stays the brief that its `implement` tickets link. For a spec that is not published, close the ticket and write the briefs and contracts onto the tickets, per **Tickets** in `MAP.md`.
- **Architecture `prototype` ticket, open.** Its questions join the same **Shape** round. A design file it already captured stays as a finding.
- **A build plan.** An approved one is the go: write it on the map with its date. One that waits for approval joins the same **Shape** round.
- **An `implement` ticket without an `## Intake` section.** Answer its items per step 3 of `MAP.md`, and write the section before its lane starts.
- **The 2-hour sweep.** Delete the map's scheduled sweep; in T3 Code, `list_scheduled_tasks` and `delete_scheduled_task`.
- **Stacks board and `Conductor:` line in the map body.** Set the `Conductor:` line to this thread, since old lanes read it. Leave the board as it is and stop updating it.
- **Lanes that are still running.** Let each finish its ticket, in its own top-level thread or as a subthread of the old conductor. Continue a finished one from its pushed branch, per **Start a lane** in `LANES.md`. A `stack <name>: <state>` notice from one of them is a lane that comes back, per `LANES.md`.

Then go on per **After a compaction or a restart** in `LANES.md`.

Done when the map has no open `grilling` or unpublished `spec` ticket, no scheduled sweep, every open ticket has a brief or a published spec, and every open `implement` ticket has an `## Intake` section.
