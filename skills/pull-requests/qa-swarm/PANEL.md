# QA swarm panel

The panel is one brief per lens. Each reviewer works alone and never learns of
the others. Cast each lane with the model selection policy in the user's
agent instructions, or with the runtime defaults when there is no policy:

- **Review lane**: the policy's **Review** model for the change's author, or
  a strong model from the other family. It runs Correctness, Risk, Design,
  Anti-Overengineering, Systems, and Sweep when asked for.
- **Fresh-eyes lane**: the policy's **fresh-eyes** model, or a strong model
  from the author's family. It runs Fresh eyes and UI, with UI cast by the
  policy's UI defaults when it has them.
- **Security lane**: the policy's **Deep security review** model, or the
  Review lane's model when the policy has none. It runs Security, and only
  when the diff has a hunk in a security danger area: authentication,
  permissions, secrets or crypto, or a sandbox, a
  guard, or machine access. Without the CLI, start it on that model where the
  runtime can pick one; otherwise run it on the Review lane's model and report
  the substitution as a gap.
- **Team lane**: the Review lane's model. It runs one lens per PostHog Review
  perspective of the area's owners, see [Team](#team). The author's own
  perspective stays out: the brief already carries the user's rubric.

## Lanes

With the `hedge` CLI, `hedge proof review --lens <name>` runs each lens: the
names are the lens files of the Hedge engine's [panel folder](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel), such as
`fresh-eyes` or `anti-overengineering`. It fills the [Brief](#brief) itself
and casts each lens on its lane's family; `:same` or `:other` after the name
picks the family. Pass the repo knowledge of a lens with
`--knowledge <lens>=<file>`, and each Team perspective as
`--lens <perspective> --knowledge <perspective>=<file with its body>`. The CLI
applies the lane failure rules below, and a rerun with `:same` or `:other`
moves a lens off a family in an outage.

Without the CLI, every lens runs as a subagent of the current thread. Launch
each lens with the column for its model's family.

| Runtime     | GPT model                                                 | Claude model                                        |
| ----------- | --------------------------------------------------------- | --------------------------------------------------- |
| Claude Code | One foreground `Agent` per lens with `codex:codex-rescue`, when the Codex plugin provides it | One foreground `Agent` per lens with the selected Claude model |
| Codex       | One native subagent per lens                              | One `claude -p` per lens, in parallel, when the `claude` CLI is installed |

When the runtime cannot reach the other family, treat that family as an
outage.

Write each brief to a file next to the ledger. From Claude Code, dispatch
every lens of both lanes in one message. The `codex:codex-rescue` agent only
forwards its prompt to Codex, so give it the brief's path, not its text:

```text
--fresh --wait Read-only review. Read <brief file> and follow it.
```

From Codex, set `claude_review_model` to the selected Claude CLI model
identifier and start each Claude lens read-only, from the repo root:

```sh
claude -p --model "$claude_review_model" --allowedTools "Read,Grep,Glob" < <brief file>
```

Dispatch the Sweep lens after every other lens of the round has finished, and
append their `FINDINGS` blocks to its brief. The CLI does both on its own.

A lane fails when it ends without a `FINDINGS` block, when its `COVERED`
list misses a changed file, or when it runs longer than 30 minutes. Stop an
overdue lane. Rerun a failed lane once for the files it did not cover. When
it fails again, run that brief on the strongest model you have and report the
substitution as a gap.

A 429 or a usage-limit error is an **outage**, not a lane failure, because a
rerun hits the same limit. Skip that family's lanes for the rest of the swarm,
every round. Run one lane on the strongest model you have, with every lens of
the missing family in one brief, and report the outage as a gap.

## Repo knowledge

Before dispatch, collect the repository's own review material, its memory of
how it broke before: review skills such as `qa-team` with its incident
patterns and personas, or `security-audit`, and the security or review docs
that the repo's agent docs point to. With the `hedge` CLI, every `REVIEW.md`
above the changed files reaches every lens on its own; pass only the rest. Each brief carries the material for its
lens after the lens text: incident patterns to Correctness and Risk, the
security audit and security docs to Risk and Security, personas to Fresh eyes. The hunting
grounds below stay the floor. Name in the ledger the material each lens
received.

## Brief

Every brief carries the same text and the full diff first, so the lanes share
a prompt cache. The Design and Anti-Overengineering lenses get no Context
block: they judge the design from the goal and the code alone, so the author's
framing cannot settle it.

The brief is `brief.md` in the Hedge engine's [panel folder](https://github.com/PostHog/hedge/tree/main/packs/pull-requests/lib/panel), which is
`~/.local/share/hedge/engine/packs/pull-requests/lib/panel` where Hedge is
installed. Hedge owns it, and `hedge proof review --lens` fills it. Without
the CLI, fill each `<placeholder>` yourself, and leave out the Context block
for Design and Anti-Overengineering.

## Design pass

Before a PR opens, one reviewer reads the branch with the Design and
Anti-Overengineering lenses, so the design is settled before a person reads
it. Cast it on the Review lane and
give it the brief above for the branch diff against the base, with no Context
block. Triage each finding per [`TRIAGE.md`](TRIAGE.md), fix the Fix and Call
items, and keep the findings in a ledger file outside the repository. When
the PR opens, copy them into its ledger, so the first review sees them as
settled. The pass runs once, before and outside the round count and
`hedge proof`; the review that follows reads its fixes. Done when every
finding has a bucket and every Fix and Call item is committed.

### Size contract

After the design pass, compare the branch with the Cost that its spec or
`impact` worth line states: production lines and new concepts. Run
`hedge pr size --base <base> --lines <n> --concepts <n>`. Without the CLI,
count the added non-test lines, and the new flags, env vars, config keys, and
files, with `git diff`.

- Within 1.5 times the estimate, or no estimate: nothing runs. With no
  estimate, write `Size: no estimate` in the PR body.
- Over 1.5 times the estimate: one delete pass runs. Cast it like the design
  pass, with the Anti-Overengineering lens narrowed to its **delete** rung, and
  give it the spec and the worth line. Each hunk that cites no spec line and
  no worth line is a delete finding. Cut each one without triage, then run
  the lane gate and the count again. When the branch is still over, add a
  Decision row to the PR body with the count, the estimate, and the lines the
  kept hunks cite.

## Levels

Round one runs the lenses of the PR's review level. With the `hedge` CLI,
`hedge proof level` prints the level, and `hedge proof review --help` has each
level's budget and stop. Without it, derive the level and name it in the
ledger: high when the merge-risk grade is high or the Tier is critical, low
when the grade is low or none and the Tier is non-critical, else medium.

| Level | Round one | Budget |
| --- | --- | --- |
| low | One combined Correctness and Risk lens on the Review lane | 3 base reads (panel and up to 2 final reads), plus up to 2 narrow `--scope final` reads with `--agent` in mode auto/full (hard agent ceiling 5); the user's `--override` runs past it in mode supervised/auto |
| medium | Correctness and Risk on the Review lane, Fresh eyes on the Fresh-eyes lane | 4 base reads, plus up to 2 narrow `--scope final` reads with `--agent` in mode auto/full (hard agent ceiling 6); the user's `--override` runs past it in mode supervised/auto |
| high | Fresh eyes, Correctness, Risk, Design, Anti-Overengineering, and Security | 5 base reads, plus up to 2 narrow `--scope final` reads with `--agent` in mode auto/full (hard agent ceiling 7), or done at the first read with no blocker or major the PR introduced; the user's `--override` runs past it in mode supervised/auto |

Three final reads in a row that each find a production blocker or major the PR
introduced trigger the scope-cut brake before another non-override read runs.

Every level adds Security, UI, Systems, and Team when their triggers hold.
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
