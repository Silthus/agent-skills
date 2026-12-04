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
**Stops** pick: **Draft**, also where **Ready on green** is on, or **Ready**
when "stamp it" comes with the word in a repo with an approval bot. Never
merge it. When the user's agent instructions or the thread's mode run this
skill as their default, without the user's word, the stop is **Draft**, or
**Ready** when **Ready on green** is on.
The word, or the user's agent instructions making draft PR the default,
grants the work and the testing of that path without a separate "ship it",
even where a project file says to ask first.

The PR waits at its stop for the user's next word: "ready PR" takes it to
Ready, "ship it" continues the same path from the PR as it stands to Merge,
and "stamp it" asks the approval bot for its stamp. The kickoff intake lives in [INTAKE.md](INTAKE.md).
