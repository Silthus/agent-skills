---
name: full-stop
description: >-
  Trigger this if the user says 'full stop', 'create a draft PR', or
  'draft PR', or when the user's agent instructions make full stop the
  default for work that ends in a PR.
metadata:
  credits:
    - skill: full-stop
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Full Stop

"full stop", "create a draft PR", and "draft PR" are the user's stop words for
the named PR. Run the delivery path in [full-send](../full-send/SKILL.md) to
its **Draft** stop, or to its **Ready** stop when **Ready on green** is on.
Never merge it. The word, or the user's agent instructions making full stop
the default, grants the work and the testing of that path without a separate
"full send", even where a project file says to ask first.

The PR waits at its stop for the user's merge word: "full send" or "stamp it"
continues the same path from the PR as it stands. The kickoff intake lives in
[INTAKE.md](INTAKE.md).
