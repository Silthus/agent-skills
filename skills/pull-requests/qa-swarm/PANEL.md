# QA swarm panel

The panel is one brief per lens. Each reviewer works alone and never learns of
the others. The lenses run on four lanes:

- **Review lane**: the review row of the model table, the other family when
  the plan has both. It runs Correctness, Risk, Design,
  Anti-Overengineering, Systems, and Sweep when asked for.
- **Fresh-eyes lane**: the author's family. It runs Fresh eyes and UI.
- **Security lane**: the security row of the model table. It runs Security,
  and only when the diff has a hunk in a security danger area:
  authentication, permissions, secrets or crypto, or a sandbox, a guard, or
  machine access.
- **Team lane**: the Review lane's model. It runs one lens per PostHog Review
  perspective of the area's owners, see [Team](#team). The author's own
  perspective stays out: the brief already carries the user's rubric.

## Lanes

`hedge proof review --lens <name>` runs each lens: the
names are the lens files of the Hedge engine's [panel folder](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel), such as
`fresh-eyes` or `anti-overengineering`. It fills the [Brief](#brief) itself
and casts each lens on its lane's family; `:same` or `:other` after the name
picks the family. Pass the repo knowledge of a lens with
`--knowledge <lens>=<file>`, and each Team perspective as
`--lens <perspective> --knowledge <perspective>=<file with its body>`.
`hedge proof review` casts each lens, runs Sweep last with the other
lenses' findings, and applies the lane failure rules in its `--help`. When a
lens stops on spent quota, rerun it with `:same` or
`:other` to move it to the family that is up. While the outage lasts, give
every lens of every later panel round that would run on the out family the
same suffix, a lens added in that round too, and report the outage as a
gap.

## Repo knowledge

Before dispatch, collect the repository's own review material, its memory of
how it broke before: review skills such as `qa-team` with its incident
patterns and personas, or `security-audit`, and the security or review docs
that the repo's agent docs point to. Every `REVIEW.md`
above the changed files reaches every lens on its own; pass only the rest. Each brief carries the material for its
lens after the lens text: incident patterns to Correctness and Risk, the
security audit and security docs to Risk and Security, personas to Fresh eyes. The hunting
grounds below stay the floor. Name in the ledger the material each lens
received.

## Brief

The brief is `brief.md` in the Hedge engine's [panel folder](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel), which is
`~/.local/share/hedge/engine/packs/pull-requests/lib/panel` where Hedge is
installed. Hedge owns it, and `hedge proof review --lens` fills it. The
standalone Design and Anti-Overengineering lenses get no Context block: they judge the
design from the goal and the code alone, so the author's framing cannot
settle it.

## Design pass

The Design lens of the panel's first round covers the design of most PRs. Add
`--lens design` when the level's default panel leaves it out. Run the size
check below before the draft either way.

**Separate reviewer.** A PR that adds a contract or durable state, or makes a
sensitive change such as access, money or deletion, gets one design read
before the draft, because a finding there can change the whole diff. So does
a PR for which the user asks it. Run it once outside `hedge proof` and the
read budget. Cast one Review lane reviewer. Give it the branch diff against
the base and the brief above with each placeholder filled and no Context
block. Include Design and, unless `pull-requests.antiOverengineering` is off,
Anti-Overengineering. If the Review lane is unavailable, use the strongest
model available and report the substitution as a gap.

Triage per [TRIAGE.md](TRIAGE.md). Commit each Fix and Call before the next
read. Keep findings and answers outside the repository and copy them into
the PR ledger as soon as it exists. The next read covers the fixes.

### Size contract

Before the draft, compare the branch with the Cost that its spec or
`impact` worth line states: production lines and new concepts. Run
`hedge pr size --base <base> --lines <n> --concepts <n>`.

- Within 1.5 times the estimate, or no estimate: nothing runs. With no
  estimate, write `Size: no estimate` in the PR body.
- Over 1.5 times the estimate: one delete pass runs, unless
  `pull-requests.antiOverengineering` in the user's agent instructions is
  `off`. Cast it like the design
  pass, with the Anti-Overengineering lens narrowed to its **delete** rung, and
  give it the spec and the worth line. Each hunk that cites no spec line and
  no worth line is a delete finding. Cut each one without triage, then run
  the lane gate and the count again. When the branch is still over, add a
  Decision row to the PR body with the count, the estimate, and the lines the
  kept hunks cite.

## Prune pass

Review fixes add code, and some of it guards an edge case that the goal does
not need. Run one prune pass after the last planned panel round when the
production lines the PR adds grew to at least 1.3 times those at round one,
from 50 lines or more. Skip it when `pull-requests.antiOverengineering` in the
user's agent instructions is `off`, or when no read is left to cover its cuts.

Cast it like the design pass, with the Anti-Overengineering lens narrowed to
its **delete** rung. Give it the fix diff and the ledger's findings with their
answers. Keep a hunk that closes a blocker or a major with a trigger that a
real input reaches, and every hunk of the guard, redaction, secret,
untrusted-input, and send code in **Edge cases** of
[`TRIAGE.md`](TRIAGE.md#edge-cases). Cut each other hunk that the rung flags,
without triage. Run the lane gate, commit the cuts, and note each one in the
ledger with the finding whose fix it cuts. When a cut removes a fix that a
round answered `fixed in <sha>`, run `hedge proof respond` for that round
again with that answer changed to `rejected: <why the finding needs no fix>,
fix pruned in <sha>`. Cut whole fix commits with `git revert`, newest first,
so that each revert undoes its commit exactly and the review carries across it, as `hedge proof gate --help` says. Any other cut
moves HEAD, so a final read runs, even when a panel round covered the HEAD
before the cuts. The
pass runs outside the round count and `hedge proof`. Done when every flagged
hunk is cut or kept with its reason, and every answer matches HEAD.

## Levels

Round one runs the lenses of the PR's review level. `hedge proof level`
prints the level and how it was derived, and `hedge proof review --help` has
each level's lenses, budget, stop, and the scope-cut brake.

Every level adds Security, UI, Systems, and Team when their triggers hold.
For later reads follow `hedge proof review --help`. Apply lens triggers only
when the CLI runs a panel. A verify read uses the delta and previous findings.
Sweep runs only when the user asks for it.

## Lenses

**UI** runs when the diff changes a user interface. **Systems** runs when the
diff changes a boundary that many callers pass through: a shared helper, an
executor, a serializer, a default resolved in one place. In round two,
Systems runs when a round-one finding named the same cause at more than one
site. **Team** runs one lens per perspective of the area's owners.
**Sweep**, when asked for, runs in round one only and last.

Each lens's hunting grounds are the file of its name in the [panel folder](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel):
Fresh eyes, Correctness, Risk, Security, Design, Anti-Overengineering,
Systems, UI, and Sweep. Fresh eyes and UI run on the Fresh-eyes lane,
Security on the Security lane, and the rest on the Review lane.

### Team

The review perspectives of the people who own the code the PR touches, not
the author's own. These are the `review-hog-perspective-*` skills in the
team's PostHog project. Select them before dispatch:

1. Collect the owners of the touched area. Match the changed paths against
   the repository's `CODEOWNERS` and expand each team with
   `gh api orgs/<org>/teams/<slug>/members --jq '.[].login'`. Add the
   maintainers: the five most frequent authors of the touched directories,
   `git log --since=1.year --format=%aN -- <dirs> | sort | uniq -c | sort -rn | head -5`.
2. List the perspectives on the PostHog MCP server with the `posthog-exec`
   tool: `call skill-list {"search": "review-hog-perspective-"}`. When the
   active project differs from the team's project that the user's agent
   instructions name, switch to it first. An empty list from another project
   is not an empty lane.
3. Keep a perspective when one of its `owners` is not the author and has a GitHub
   login in the owner set per `org-member-get-github-login`, or has a name in
   the maintainer set. A perspective with no owners is a canonical one and
   stays out, because the other lanes already cover its ground.
4. `skill-get` each kept perspective and run it as its own lens with the
   shared brief, named after the perspective, with the perspective's body as
   the lens text. The brief already carries the harness rules.

Name the kept perspectives and the owners they matched in the panel brief.
When the PostHog MCP server is not available or nothing is kept, skip the
lane and, before dispatch, write its gap line to the ledger, naming the owners
it searched for.
