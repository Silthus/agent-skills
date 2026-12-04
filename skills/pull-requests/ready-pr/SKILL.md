---
name: ready-pr
description: Trigger this if the user says 'ready PR'.
metadata:
  requires: ship-it
---

# Ready PR

"ready PR" is the user's word to take the named PR to its **Ready** stop, in
any mode: also in a mode that would stop at Draft or go on to Merge. Run the
delivery path in [ship-it](../ship-it/SKILL.md) to its **Ready** stop: mark
the PR ready, clear its ready-only checks, bot reviews, and the ready gate,
and hand it off per **Handoff** with one question that asks the user to
merge it, per **Asking the user**. Ask it for this PR once it reaches Ready,
apart from the rest of its stack. Never merge it.

The word grants the work and the testing of that path without a separate
"ship it", even where a project file says to ask first. It asks the approval
bot only when the mode asks it at Ready; "stamp it, ready PR" asks it in any
mode, and still stops at Ready. In a repo without an approval bot, "stamp
it" tells the user there is none.

The PR waits at Ready for the user's merge word: "ship it" continues the
same path from the PR as it stands, and "stamp it, ship it" does so on the
bot's approval.
