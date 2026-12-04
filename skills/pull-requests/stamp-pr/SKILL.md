---
name: stamp-pr
description: Trigger this if the user says 'stamp it'.
---

# Stamp PR

"stamp it" asks the repo's approval bot to stamp the named PR, in place of a
teammate's review. It does not decide the merge. Run the delivery path in
[ship-it](../ship-it/SKILL.md) as its **Stops** say for "stamp it": to at
least its **Ready** stop with the bot asked per its **Approval by the bot**,
and to **Merge** only when "ship it" comes with it, or the thread's mode
merges and no "draft PR" or "ready PR" comes with it. "stamp it, ship it"
stamps and ships; "stamp it, ready PR" stamps and stops at Ready.
