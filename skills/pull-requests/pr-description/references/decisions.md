# Decision rows

- **Question**: the question the decision settled, in a few words.
- **Answer**: one clause. When the user changed the recommendation, name
  what it replaced.
- **Who**:
  - 👤 Human: the user asked for new scope, chose without a recommendation,
    picked another option, changed the recommendation, accepted a draft
    only after feedback that changed it, or set a standing instruction that
    decides it.
  - 👍 Accepted default: the user read the agent's recommendation and
    accepted it as written. When the user asks for new scope and accepts
    the agent's scoping of it as written, record two questions: the ask as
    👤 and the scoping as 👍.
  - 🤖 Agent: the agent decided without asking.
- **Where**: a link to the comment that holds the decision and its details.

Record each decision where it is made, in the ticket's handoff comment or
the map, as a **decision line**:
`- <mark> **<question>** <answer> (<who>, <class>, <where>)`. The mark is 👤,
👍, or 🤖, as in Who. The class is the ask class: `proof-gap`, `review`,
`merge`, `deploy`, `secret`, `design`, `scope`, or `status`. A 🤖 line adds
`Rejected: <option>.` to its answer.
Decisions made in the agent session or a review round, with no ticket
comment or map to hold them, go into one PR comment: the
`leaving-pr-comments` callout, then the decision lines. On the user's own
PR, post it, and each edit that adds or replaces a line, without asking; on
anyone else's PR, after the user approves it. The row's Where links to the
comment, or reads `pending approval` until it is posted. A later line for
the same question replaces the earlier one, and its row replaces the
earlier row.

`hedge decisions <map URL>` collects a
Wayfinder map's decision lines into the table, and
`hedge decision list --pr <owner/repo#n>` prints the PR's decisions from the
decision ledger as decision lines; add the rows for the PR comment's lines. A decision without a line gets one in the PR comment,
classified from its transcript. When the table has no row, write the
**no-decisions line** that `hedge decisions` prints in place of the table:
the words No load-bearing decisions. as plain text on a line of their own,
with the period, and without backticks, bold, or a bullet. Every body holds
the table or that line, also when the
repository's own description skill or template has no place for it:
`hedge proof gate` fails a PR body with neither, outside code blocks and
HTML comments.
