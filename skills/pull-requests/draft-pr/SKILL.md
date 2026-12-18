---
name: draft-pr
description: >-
  Trigger this if the user says 'draft PR' or 'create a draft PR', or when
  the user's agent instructions make draft PR the default for work that ends
  in a PR.
metadata:
  requires: ship-it build impact merge-risk pr-description qa-swarm
  credits:
    - skill: full-stop
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Draft PR

"draft PR" or "create a draft PR" stops the named PR at **Draft** even with
**Ready on green**. Never merge. For combined words such as "stamp it, draft PR"
or a default invocation, use [Stops](../ship-it/SKILL.md#stops).

Run [ship-it](../ship-it/SKILL.md#steps) to that stop, with [kickoff intake](INTAKE.md)
when step 1 calls for it. The request or default grants the work and testing
without a separate "ship it", even where a project file says to ask first.
Wait there for the user's next word.
