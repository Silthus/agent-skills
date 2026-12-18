---
name: stamp-pr
description: Trigger this if the user says 'stamp it'.
metadata:
  requires: ship-it
---

# Stamp PR

"stamp it" asks the repo's approval bot to stamp the named PR in place of a
teammate's review. It grants no merge by itself. Resolve the stop and approver
with [Stops](../ship-it/SKILL.md#stops), including combined requests and repos
without a bot. Run that path and follow **Approval by the bot** when applicable.
