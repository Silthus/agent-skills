# Build: shape and return

The two moments where the thread and the human talk. **Shape** comes before production edits and settles the brief. **Return** comes after the build and ends with the human's steer. A **critical point** between them is a short shape round.

Send the brief or pack so the human reads it in full before answering: use `send_to_user` when the harness has it and you ask with a question card, or post it in the final reply when asking in prose. The thread's mode skill says who signs the brief: the human in supervised and auto, or the agent in full. Follow the mode's council triggers. In full, open the return with the brief and the decisions.

## Shape

One prepared conversation about the unsettled scope and architecture commitments from **Brief** in [SKILL.md](SKILL.md). Scale the pack to the work: 5 lines for a one-off, a picture or contract when structure moves, the full pack for a map.

1. **The brief.** Destination in one sentence, why it runs now, what is in and out of scope, and what this round settles.
2. **What the research found**, when preparation ran. One line per finding, with its link and what it changes. Read each finding in the original, not in a worker's summary.
3. **The shape**, when structure is at stake: modules, seams, and who calls whom, with today beside the proposal when moving existing code. Draw it with the harness's inline visual tool (`html_preview` then `html_render` in T3 Code); use a fenced `mermaid` block in tracker comments.
4. **The prototype**, when one ran: its link and the one question it answers.
5. **The proposed contract**, when one is needed, per **Contract** below.
6. **The unsettled questions**, batched on one question card (at most 4 questions). Put your recommended answer first and state what each alternative changes. Whenever whether to build or how much to build is unsettled, make Question 1 `"Build this?"` with options for the pitched scope, a thinner slice, and park. Add up to 3 architectural or product forks. Put every idea on the table under the name of the person who proposed it, the human's own first; a finding against the human's idea goes in as a question with its evidence. Show the findings that bear on each fork before its round, and never record a fork on the human's own idea as locked from research alone.
7. **What you decide yourself**, as one line, so the human can pull a decision up if they care.

Keep mechanical details (names, files, helpers, test shape, code-path rows) out of the brief and off the card unless the thread runs in mode supervised. The pack is ready when a cold reader can see why each question is asked and what each option changes without opening a link.

When answers depend on one another, ask the answerable frontier first (`grilling` style) and run another round only if the answers open a new unsettled fork. Write each answer onto the map or issue as a decision line. Preparation lanes may keep running; no production edit or implementation lane starts before the go.

**The go.** When the original request authorized a build and the human answers the Shape card with a build option, that answer **is** the go — do not ask a second "build it" confirmation. Record the go and date on the issue or map (or thread for a one-off) and start building.

Done when the signer settled every unsettled commitment of the brief and each answer is recorded.

## Contract

A **contract** is the short agreement at a seam that two slices or two workers share: an interface, a data shape, or a rollout rule. It replaces a spec. Propose it in the pack, and write the agreed one into the issue, or into both tickets of a map:

```md
## Contract

- Produces: <slice or ticket, and what it provides>
- Consumes: <slice or ticket, and what it relies on>
- Rule: <the interface, data shape, or rollout rule, as code where it is code>
- Merge order: <which lands first, and what must be live before the next>
- Seam check: <one test or check that crosses the seam>
```

After the go, have one review worker read the contract against the code on both sides of the seam, once, before the work on either side starts. Fix what it finds and note the review beside the contract.

## Critical point

Come back during the build only for a **critical point** or a secret. Test each lane's park or newly discovered fork with the consent and rewrite test in [SKILL.md](SKILL.md) against the signed brief: answer anything inside the agreed brief yourself, send the answer to the lane, and write the decision line. Keep every slice the fork does not touch running. Bring unsettled forks in one batch: what changed, the redrawn picture when structure moved, your recommended answer first with the cost of alternatives, and what waits on the answer. Relay each answer to its lane word for word, and write it down as a decision line.

## Return

Come back once the build is done, with everything the human needs to steer in one reply:

1. **The outcome.** What is built, and each pull request as a link with its state.
2. **The decisions you took.** One line each, with the option you rejected and a link to where it is written down.
3. **The shape as built**, against the shape agreed: the same picture redrawn, with each difference marked and its reason. Say "as agreed" where nothing moved.
4. **The proof.** What was proven and how, with links, and each gap named.
5. **What is open.** Follow-ups, and fog that is left.
6. **The steer.** Finish and merge, or adjust. The user's agent instructions decide who merges and on whose word.

An adjustment becomes new slices or tickets; it opens a shape round only when it creates an unsettled scope or architecture commitment.

Done when the human steered, and every adjustment is built or written down as a ticket.
