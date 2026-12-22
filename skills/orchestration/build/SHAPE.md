# Build: shape and return

The two moments where the thread and the human talk. **Shape** comes before production edits and settles the brief. **Return** comes after the build and ends with the human's steer. A **critical point** between them is a short shape round.

Send the brief or pack so the human reads it in full before answering: use `send_to_user` when the harness has it and you ask with a question card, or post it in the final reply when asking in prose. The thread's mode skill says who signs the brief: the human in supervised and auto, or the agent in full. Follow the mode's council triggers. In full, open the return with the brief and the decisions.

## Shape

In Auto and Supervised, ask the user. Use `grilling` when many choices depend on each other. In Full, answer the rounds yourself. Start with the earliest open decision in [Brief](SKILL.md#brief). If the goal changes the options, ask about it before proposing scope or architecture. Keep routine intake out of that round. For example, “Which decision should this dashboard help dispatchers make first, assigning uncovered jobs or investigating late ones?” Explain your recommendation. Wait for the answer before designing the view.

Bring only what the current round needs. Use five lines for a one-off, a picture or contract when structure moves and the full pack for a map.

1. **The brief.** Destination in one sentence, why it runs now, what is in and out of scope, and what this round settles.
2. **What the research found**, when preparation ran. One line per finding, with its link and what it changes. Read each finding in the original, not in a worker's summary.
3. **The shape**, when structure is at stake: modules, seams, and who calls whom, with today beside the proposal when moving existing code. Draw it with the harness's inline visual tool (`html_preview` then `html_render` in T3 Code); use a fenced `mermaid` block in tracker comments.
4. **The prototype**, when one ran: its link and the one question it answers.
5. **The proposed contract**, when one is needed, per **Contract** below.
6. **The questions.** Ask concrete choices that can be answered together, up to four per card. Recommend one answer and explain what each option changes. When scope is ready to decide, offer the proposed slice, a thinner one and the option to park. Credit each idea to its author, the human's first. Bring evidence against their idea as a question for them to decide.
7. **What you decide yourself**, as one line, so the human can pull a decision up if they care.

Keep mechanical details (names, files, helpers, test shape, code-path rows) out of the brief and off the card unless the thread runs in mode supervised. The pack is ready when a cold reader can see why each question is asked and what each option changes without opening a link.

After each answer, update the brief, say what changed and ask the next questions it unlocks. Record decisions in the thread, issue or map. Leave code and implementation lanes waiting until the signer settles the whole brief.

**The go.** When the user requested a build and their answers settle the brief, their choice to proceed with that scope is the go. Record the date and follow the mode’s intake rules without a second go. A choice to park ends the build. For exploration, return the agreed direction and stop.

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

Come back during the build only for a **critical point** or a secret. Apply [Brief](SKILL.md#brief) to each new choice against the signed brief: answer anything inside the agreed brief yourself, send the answer to the lane, and write the decision line. Keep every slice the fork does not touch running. Bring unsettled forks in one batch: what changed, the redrawn picture when structure moved, your recommended answer first with the cost of alternatives, and what waits on the answer. Relay each answer to its lane word for word, and write it down as a decision line.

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
