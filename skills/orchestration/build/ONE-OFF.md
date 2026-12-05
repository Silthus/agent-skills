# Build: one-off

A **one-off** is one change that one session finishes in a single pull request (or direct push).

1. **Research and brief.** With `research`, read the source first and cite it in the pull request. Complete **Brief** in [SKILL.md](SKILL.md) before the first edit: outside the trivial bypass, settle any unsettled scope or architecture commitment per [SHAPE.md](SHAPE.md) (using a compact 5-line brief).
2. **Delivery and intake.** When it ends in a pull request, run the `draft-pr` skill now, before the first change: it carries the build, the pull request, and its gate. Handle its kickoff intake per the thread's mode (ask in supervised outside the trivial bypass; answer routine intake items yourself with their recommended answers in auto and full, reporting them in the handoff). A secret it needs is still asked on its own card.
3. **Build.** Build the change test-first when it changes behavior. At a **critical point**, come back per **Critical point** in [SHAPE.md](SHAPE.md). When the repository's agent instructions say to commit to the default branch, commit and push there with the repository's checks, in place of `draft-pr`.

Done when the change is in a pull request that passed the gate of `draft-pr`, or, without a pull request, when it is committed and pushed where the repository's agent instructions say and its checks pass. A change outside a repository is done when it is applied and its effect is seen.
