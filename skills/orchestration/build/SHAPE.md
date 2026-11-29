# Build: shape and return

The two moments where the thread and the human talk. **Shape** comes before the build and ends with the human's go. **Return** comes after it and ends with the human's steer. A **critical point** between them is a short shape round.

Post each of them as the turn's final reply, so the human reads it in full. Where the user's agent instructions give a form for a round of questions, such as a question card, ask in that form.

Shape is the conversation this flow exists for, not a plan question: a rule against plan questions does not skip it. Only a rule that says to ask the human nothing replaces it. Then decide each important question as that rule says, and open the return with the pack and those decisions.

## Shape

One prepared conversation about the important questions. The human reacts to something concrete: bring the **pack** in one reply.

1. **Where this stands.** The destination in one sentence, why the work runs now, and what this conversation decides.
2. **What the research found.** One line per finding, with its link and what it changes. Read each finding the pack rests on in the original, not in a worker's summary of it.
3. **The shape.** A picture, when structure is at stake: the modules, the seams, and who calls whom, with today beside the proposal when the work moves something that exists. Draw it with the harness's inline visual tool; in T3 Code, `html_preview` then `html_render`. In a tracker comment, use a fenced `mermaid` block.
4. **The prototype**, when one ran: its link and the one question it answers.
5. **The proposed contract**, when one is needed, per **Contract** below.
6. **The important questions**, all of them at once, numbered. Each has your recommended answer first and what each choice costs. Put every idea on the table under the name of the person who proposed it, the human's own first. A finding against the human's own idea goes in as a question with its evidence.
7. **What you decide yourself**, as one line, so the human can pull a decision up.

Leave out every question that is not important, per **Important questions** in [SKILL.md](SKILL.md). The pack is ready when a reader who followed none of the work can say why each question is asked and what each option means without opening a link.

Then iterate. Each reply of the human reshapes the work: redraw the picture, change the contract, send prototype feedback to its lane, and start the research a new question needs. Open each later round with what the last answers changed and what is still open. Write each answer onto the map or the issue as a decision line when it is given. Preparation lanes keep running through the conversation; no implementation lane starts before the go.

The **go** is the human's words that the shape is good and the build can start, such as "build it". Write the go onto the map or the issue with its date.

Done when the human gave the go and every answer is a decision line.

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

Come back during the build only for a **critical point** or a secret. Test each lane's park with **Important questions** in [SKILL.md](SKILL.md) first: answer one that is not important yourself, send the answer to the lane, and write the decision line. Keep every lane the question does not touch running. Bring each open question in one batch: what was found, the picture when the shape moves, your recommended answer first, and what waits on the answer. Relay each answer to its lane word for word, and write it down as a decision line.

## Return

Come back once the build is done, with everything the human needs to steer in one reply:

1. **The outcome.** What is built, and each pull request as a link with its state.
2. **The decisions you took.** One line each, with the option you rejected and a link to where it is written down.
3. **The shape as built**, against the shape agreed: the same picture redrawn, with each difference marked and its reason. Say "as agreed" where nothing moved.
4. **The proof.** What was proven and how, with links, and each gap named.
5. **What is open.** Follow-ups, and fog that is left.
6. **The steer.** Finish and merge, or adjust. The user's agent instructions decide who merges and on whose word.

An adjustment becomes new slices or tickets; it opens a shape round only when it raises an important question.

Done when the human steered, and every adjustment is built or written down as a ticket.
