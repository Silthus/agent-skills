# Build: map

A **map** is work too large for one stack. This thread is its **conductor**: it keeps the map, sends one worker per ticket out as a lane, and stays the human's one contact.

Read the `wayfinder` skill's `SKILL.md` file completely first; read the file itself, since the skill cannot be invoked. Its map body, child tickets, native blocking, claims, frontier, and fog hold. Its **Invocation** and **Ticket Types** sections do not apply: **Tickets** and **Flow** below replace them. Execution stays inside the map, a decision for the human is shaped in conversation in this thread and never becomes a `grilling` ticket, and this one thread works many tickets.

## The map

The map and its tickets live in the **map tracker**: the tracker the user's agent instructions name for maps, else the code repository's own tracker. When the map tracker and the **code repo** differ:

- Record `Code repo: <owner/repo>` in the map's **Notes**.
- Name the map tracker in every tracker command, such as `-R <owner/repo>` on `gh issue`.
- Cross-repo references use the full form, `<owner/repo>#<n>`.
- When the map tracker is private and the code repo is public, everything written to the code repo keeps only public context: the decision and the ticket link. The numbers, customer data, and internal findings behind it stay on the map.

The map body is Wayfinder's, with an `## Impact` section after **Destination** that holds the result of `impact`. **Notes** say that execution stays inside the map and name this thread. **Decisions so far** holds one line per closed ticket and one decision line, per `pr-description`, for each answer the human gave.

Read the map's state with the frontier query of the tracker doc, per Wayfinder; `hedge frontier <map URL>`, when the `hedge` CLI is installed, returns every ticket's state in one call. The tracker is the truth. A lane, a worker's last message, and your own context are caches. Name a pull request's state, the slice that closes a ticket, or a code fact only after you read it this turn: the pull request itself, the design ticket's newest comment, or the file at its line. Mark a claim you carry from earlier as `predicted:`.

## Tickets

A ticket is its worker's whole brief. Its `wayfinder:<type>` label is one of:

| Type | The worker | Resolved when |
| --- | --- | --- |
| `research` | finds a fact with the `research` skill | the finding is the resolution comment, each claim with its source |
| `prototype` | builds a throwaway with the `prototype` skill on a `prototype/<name>` branch | the human accepted it in this thread; `main` keeps only the decision |
| `task` | does prerequisite work, such as access or an insight on existing events | the work is done and the facts later tickets need are recorded |
| `implement` | builds one stack with `draft-pr` | every pull request is merged, and rolled out when `rollout` ran |

A `research` ticket keeps Wayfinder's `## Question` body. Every other ticket has this body:

```md
## Problem

<what is wrong or missing, and for whom>

## Scope

<what this ticket changes, and what it leaves alone>

## Done when

<the checks that show it works, each one a worker can turn into an artifact>
```

An `implement` ticket is one stack: at most 3 pull requests of at most about 400 changed production lines each, listed in merge order as a checklist. Slices that share a file go in one ticket. A shared hot file, such as a lockfile, an index file, or a migration folder, does not put two slices in one ticket. A ticket that needs another's slice is natively blocked by it. Prefer several short independent stacks over one long chain. Each `implement` ticket also carries an `## Intake` section, per `INTAKE.md` of the `draft-pr` skill, with every item answered. Its review level is your floor for each PR: the lane raises a lower derived level to it with `hedge proof level set` before the PR's first read, as the user's PR workflow says, and in mode supervised you ask the user's level card when the lane comes back with the draft, and send the lane the answer's message id. When the human accepted a UI prototype, copy its element checklist into the `implement` ticket that builds it.

When two tickets share an interface, a data shape, or a rollout rule, both carry the same `## Contract` section, per **Contract** in [SHAPE.md](SHAPE.md).

## Flow

### 1. Open the map

Name the destination from the request and the thread. Create the map: **Destination**, **Impact**, **Notes**, and the fog in **Not yet specified**. Create tickets only where the question is sharp now, usually `research` and `prototype` tickets. If the destination is unclear, start the first [Shape](SHAPE.md#shape) round now. Keep preparation independent of unanswered choices. Link the map to this thread where the harness can; in T3 Code, `link_issue`.

Done when the map exists and the thread shows its link.

### 2. Prepare the shaping

Start the preparation the current round needs. Each one is a lane, per [LANES.md](LANES.md):

- **Research**, one lane per open fact.
- **Prior art**, when the idea is loose and others may have met the problem: one lane for the team's chat and one for the issue trackers of the organization. Each returns an inventory of links with date, author, and one line on how it relates. Search private chat only for a build the human asked for.
- **Usage**, when the work changes an existing product surface: the `usage-brief` skill at map scope.
- **Lessons**, when the user's agent instructions name a lessons log: **Read** in the `lessons` skill.
- **A prototype**, when how it looks or behaves is open.
- **A proposed contract**, when workers will share a seam.

Preparation never waits on the human, and the human never waits on preparation: answer what they write while the lanes run. Post each finding on the map as a comment, or, in a public tracker, in a private note the comment names.

Done when every lane you started has a result you checked, per **When a lane comes back** in [LANES.md](LANES.md).

### 3. Shape it together

Before the pack, list the kickoff intake items of the stacks you expect, per `INTAKE.md` of the `draft-pr` skill. Answer each routine item with its recommended answer, and carry every item that fails the consent and rewrite test in [SKILL.md](SKILL.md) into the pack. Run the plan pass in `SPEC.md` of the `qa-swarm` skill on the map, its tickets, and the draft `implement` briefs and contracts that the pack proposes, unless `pull-requests.antiOverengineering` in the user's agent instructions is `off`: edit them with each Fix and Call item, and put each of its Decisions into the pack. Then run **Shape** in [SHAPE.md](SHAPE.md). After the go, close each `prototype` ticket the human accepted, turn the fog that is now sharp into tickets with their briefs, intake answers, and contracts, and wire the blocking. Ask each secret a stack needs on its own card.

Done when the go is on the map and every ticket on the frontier has its brief.

### 4. Build on its own

Start one lane for every unblocked, unclaimed ticket, and again each time a ticket closes. When a lane comes back, read its ticket, check its done, and name the result in the thread as a link, per [LANES.md](LANES.md). A mechanical decision inside the agreed brief is the worker's: it writes a decision line on its ticket, and you collect those lines for the return. Send work on an open ticket's files to that ticket's lane. Chart each other follow-up as its own ticket. A follow-up that opens a new front runs `impact` **Worth** and **Start** first, and one past the destination goes to **Out of scope** and into the return.

When a ticket closes, add its line to **Decisions so far** and graduate the fog its answer made sharp. Run the plan pass on each `implement` ticket that graduates after the go, as in step 3, before its lane starts.

Done when every `implement` ticket that can start has handed over its pull requests, and every other open ticket is closed or blocked by one of them.

### 5. Stop only at a critical point

Run **Critical point** in [SHAPE.md](SHAPE.md) when a lane parks, when fog graduates into an unsettled scope or architecture commitment, or when the built shape must change a settled sentence of the brief. Otherwise keep building.

Done when each answer is with its lane and on the map.

### 6. Come back with the result

Run **Return** in [SHAPE.md](SHAPE.md) once step 4 is done. Then merge per **Merge** in [LANES.md](LANES.md). When tickets are still blocked by the stacks you return, this return covers one wave: say what is still to come, go back to step 4 when the merged tickets close, and return again for the wave they unblock.

When the user's agent instructions name a lessons log, run the **Harvest** of the `lessons` skill in one lane before you close the map.

Done when every in-scope ticket is closed, every lane has ended, and the human has a final report: what shipped with each merged pull request as a link, what is live and at which flag stage, the metric to watch from `impact`, and what was parked or dropped.
