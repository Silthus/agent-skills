---
name: draft-pr
description: >-
  Trigger this if the user says 'draft PR' or 'create a draft PR', or when
  the user's agent instructions make draft PR the default for work that ends
  in a PR.
metadata:
  credits:
    - skill: full-stop
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Draft PR

"draft PR" and "create a draft PR" are the user's stop words for the named
PR. Run the delivery path in [ship-it](../ship-it/SKILL.md) to the stop its
**Stops** pick: **Draft**, or **Ready** when **Ready on green** is on or
"stamp it" comes with the word. Never merge it.
The word, or the user's agent instructions making draft PR the default,
grants the work and the testing of that path without a separate "ship it",
even where a project file says to ask first.

The PR waits at its stop for the user's merge word: "ship it" continues the
same path from the PR as it stands, and "stamp it" asks the approval bot for
its stamp. The kickoff intake lives in [INTAKE.md](INTAKE.md).
