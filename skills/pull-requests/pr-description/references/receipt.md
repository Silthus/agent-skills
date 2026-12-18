# Proof receipt

When the work ran proofs per [`PROOF.md`](../../qa-swarm/PROOF.md) of the
`qa-swarm` skill, do not list the proofs by
hand. After `hedge proof gate` on a new head, run
`hedge proof receipt --repo <owner/repo> --pr <number> --commit <full SHA>`.
It writes the receipt into the template's testing section, between its
`fleet-proof-receipt` (or `hedge-proof-receipt`) markers: a row per owed proof, the review and judge
rows, what was not checked, the gaps, and the link to the full receipt.
Above the markers, write only the "What was proven, and what not" list and
your own reason for this test approach (the template's rationale line when it
has one). Never edit between the markers, and never remove the block, an
older one included: run the receipt again at HEAD. The receipt prints each
kind's `--ran` and `--result` in its cells as they were saved, so save each
as one clause. When a cell is longer, save the kind again with
`hedge proof save --kind <kind> --ran '<clause>' --result '<clause>'`: it
replaces both lines, which the gate and the judge never read. Then run the
receipt again. The receipt goes under a "How did you test this code?" heading, and
adds that heading at the end of the body when the body has none. Name what the proofs did not check with
`--not-checked '<item>'`, once per item; a later run without the flag keeps
the list. The command edits the live body itself, so run it after your own
body edit, never before.

- A warning names a kind without its two lines or a screenshot without a
  caption or a published URL, with the command that fixes it. Run that
  command, then the receipt again.
- Exit 2: the body guard refused a field and names it. It refuses a number
  of four or more digits, a percentage, a thousands separator, an email
  address, or an HTML entity. Rewrite that field without it: save the kind's
  `--ran` and `--result` again, or pass the whole `--not-checked` list
  again, and put the detail in an evidence note. For a gap reason, record
  the gap again with `hedge proof gap`. Then run the receipt again.
- Exit 1: publishing, GitHub, or the body failed, and the message names the
  fix: repair broken markers by hand, pull the gateway key with
  `hedge apply`, or shorten the evidence notes and lens
  answers of a page over the budget. Apply it and run the receipt again; a
  rerun repairs a half-written receipt. When the same message comes back,
  stop and report it.
- Exit 3: the hub ledger cannot be reached, and nothing was written. Run the
  receipt again once the hub answers.

Store proof files outside the checkout, so they outlive the worktree: save
them with
`hedge proof save --repo <owner/repo> --pr <number> --commit <full SHA> <files>`.
When the repository's skill names no upload route for images and videos,
use [Upload media](ui-evidence.md#upload-media).
