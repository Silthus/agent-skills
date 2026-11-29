# Build: issue

An **issue** is the brief for one stack: the problem, the scope, and the slices. This thread builds it.

1. **Prepare.** Start each judged first step at once and go on while it runs: one background worker with the `research` skill per fact, the `prototype` skill for `prototype`, and a proposed contract for `contract`, per **Contract** in [SHAPE.md](SHAPE.md). Done when every first step has a result with a link.
2. **Write the issue** in the tracker the user's agent instructions name for plans, else in the code repository's issues: the problem in one paragraph, the scope and what is out of it, the slices in merge order, what done looks like, and each decision you took. Each slice is a thin vertical slice of at most about 400 changed production lines that a test proves. In a public repository, the issue keeps only public context; numbers, customer data, and private findings go to a private note that the issue names. Done when the issue exists and links every first-step result.
3. **Shape, when an important question is open.** Run **Shape** in [SHAPE.md](SHAPE.md) once, with the issue as the brief. With no important question open, say so in one line with the issue link and go on: the issue is the plan, and the human can redirect the build with any message.
4. **Build the slices.** Run the `full-stop` skill for the stack. Answer each item of its kickoff intake yourself with its recommended answer and write the answers into the issue's `## Intake` section; a secret is still asked on its own card. `full-stop` builds the slices in order, each pull request stacked on the one before it and linked to the issue. Tick each slice on the issue with its pull request. At a **critical point**, come back per **Critical point** in [SHAPE.md](SHAPE.md). When the repository's agent instructions say to commit to the default branch, commit and push each slice there with the repository's checks, in place of `full-stop`.
5. **Return.** Run **Return** in [SHAPE.md](SHAPE.md).

Done when every slice has a pull request that passed the gate of `full-stop`, or is pushed where the repository's agent instructions say, the issue lists them, and the human has the return.
