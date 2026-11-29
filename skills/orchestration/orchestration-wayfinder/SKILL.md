---
name: orchestration-wayfinder
description: Hand a wayfinder map to the `build` skill, which conducts maps now. Use when asked to conduct a map, or to take one over as its conductor.
---

# Orchestration Wayfinder

The `build` skill conducts maps now, in the one thread the human talks to. Read [`build`](../build/SKILL.md), then its [MAP.md](../build/MAP.md) and [LANES.md](../build/LANES.md), and conduct the map from this thread.

## A map charted before the move

Bring an open map into the new flow once, when you take it over:

- **`wayfinder:grilling` ticket, open.** Bring its open questions to the human in this thread as one **Shape** round, per `SHAPE.md` in `build`. Record the answers on the ticket and close it. Leave out each question that is not important; decide it and write the decision line.
- **`wayfinder:spec` ticket.** A published spec stays the brief that its `implement` tickets link. For a spec that is not published, close the ticket and write the briefs and contracts onto the tickets, per **Tickets** in `MAP.md`.
- **Architecture `prototype` ticket, open.** Its questions join the same **Shape** round. A design file it already captured stays as a finding.
- **A build plan that waits for approval.** Its question joins the same **Shape** round.
- **Stacks board and `Conductor:` line in the map body.** Set the `Conductor:` line to this thread, since old lanes read it. Leave the board as it is and stop updating it.
- **Lanes in their own top-level threads.** Let each finish its ticket and report to this thread. Start every new lane per `LANES.md`.

Done when the map has no open `grilling` or unpublished `spec` ticket, and every open ticket has a brief or a published spec.
