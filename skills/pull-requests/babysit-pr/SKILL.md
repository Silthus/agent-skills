---
name: babysit-pr
description: >-
  Keep a pull request green and answered through CI and review. Never merges.
  Use when the user asks to monitor, watch, or babysit a PR.
metadata:
  requires: leaving-pr-comments modernize-pr pr-description qa-swarm ship-it
  credits:
    - skill: babysit-pr
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Babysit PR

Babysitting keeps a PR green and answered: fix real findings and CI failures,
answer the review bots, keep the branch mergeable. It leaves the PR's draft
or ready state as it found it, requests no reviewers, and never merges.
`draft-pr`, `ready-pr`, `ship-it`, `stamp-pr`, and `rollout` decide
those.

Many repos have AI review bots. They're helpful, even if they are not always
right.

## Waiting

Never write your own watcher, polling loop, or `sleep` loop. Use one watcher
per PR. Every watcher on a GitHub account shares one rate limit.

### In T3 Code: `watch_pull_request`

Handle the existing checks and comments first. Then call
`watch_pull_request` and end your turn. T3 Code wakes you with a message when
a check fails, the required checks pass, someone comments or reviews, or the
branch conflicts.

- **Every open PR has one owning thread that watches it**, each layer of a
  stack included, from its opening until it merges or closes. The owning
  thread babysits the PR, modernizes it with `modernize-pr` when it goes
  stale, and starts the merge once a merge grant covers it. A delegated child
  task (a reviewer, a review round, any `delegate_task` child) never calls
  `watch_pull_request`: the parent or conductor that owns the stack watches.
  A conductor that hands a PR to a lane checks that some thread still watches
  it. Do not watch PRs you do not own.
- **Hand the PR over before you settle.** A thread that settles, archives, or
  moves to another machine while it owns an open PR leaves that PR
  **ownerless**. First give each open PR a new owner that links and watches
  it: the conductor, the coordinator, or a successor thread. Name the new
  owner in your final report.
- **A wake is news, not a merge decision.** Read the PR yourself before you
  act.
- **Keep the watch through handoffs.** A report, a park, or a PR that waits
  on review keeps its watch, so a comment still wakes the owner. Unwatch only
  right before a question to the user, and watch again once the user
  answers. A merge or close ends the watch on its own.
- **"Stopped watching, could not read it"** usually means GitHub's rate limit
  is used up. Run `gh api rate_limit --jq .resources.graphql` before you
  watch again. If `remaining` is near 0, wait for `reset` with one background
  command, then watch again. Never watch again in a tight loop.

### Everywhere else

Wait in one command that blocks until the checks finish:
`gh pr checks <number> --watch`, with the shell tool's timeout near its
maximum. Run it again when it times out first. When only a review is pending,
end your turn and report who the PR waits on and since when, first in the
report. Under `ship-it` or
`stamp-pr`, ask instead with the question tool, per ship-it's "Asking the
user".

With either watcher: when an event needs no action, end your turn without a
message. Never post or say "still waiting".

## GitHub rate limits

`gh pr create`, `gh pr view`, and `gh pr checks` use GraphQL. When GraphQL is
used up, the REST limit is separate and usually still has room. Use
`gh api repos/<owner>/<repo>/pulls/<n>` to read a PR, and
`gh api repos/<owner>/<repo>/commits/<sha>/check-runs` for checks.

## First pass

Before you watch, close the review-bot threads that already exist:

1. List every unresolved review thread as bot or human, answered or
   unanswered. When the `hedge` CLI is available (on `PATH` or at
   `~/.local/share/hedge/engine/hedge`), run
   `hedge pr bot-threads --repo <owner/repo> --pr <number>`. It exits 1 while
   an unanswered bot thread remains. Otherwise read `reviewThreads` through
   `gh api graphql`.
2. Triage and answer each one as in Reviews.
3. Resolve each fixed bot thread with `--fixed <thread URL>`, and every bot
   thread whose last comment is yours with `--resolve`, or use the
   `resolveReviewThread` mutation. Human threads stay open. A human thread
   counts as answered once it carries your 👍; the command lists the rest as
   waiting on the user.

## Reviews

Only act on checks and comments newer than the latest push. Triage every
finding, thread, and failed check per [`TRIAGE.md`](../qa-swarm/TRIAGE.md) of
the `qa-swarm` skill: verify it against the source before you change code, fix
real findings and CI failures, tell repository failures from infrastructure
flakes, and reply with a written reason when you dismiss a false positive. Use
the `leaving-pr-comments` skill for every comment posted on the user's behalf.

A **person's comment**, as ship-it's merge gate defines it, holds the
merge. Check whether it holds, fix it if it does, and react 👍 per
`leaving-pr-comments`. Report it to the skill that called you, which asks the
user before any merge.

CodeRabbit is advisory. Treat its findings like any other finding, but never
wait for it and never hold a merge for it.

Keep the PR at the size the user's goal needs. Review loops tend to grow a
PR one cheap-looking fix at a time. Make the most minimal possible changes to
appease the reviewers. Be careful of scope creep and don't be scared to push
back. Fix real bugs in the intended case. Decline the rest with a written
reason: unneeded tests, guards for edge cases that do not matter, extra
integration or compatibility, and small performance costs. A real problem the
PR did not introduce is a Park or a Follow-up by its **Worth** verdict, as
`qa-swarm/TRIAGE.md` says. Prefer the fix that deletes or narrows code.

Every push gets a final read of its diff: one review from the other model
family for a fix that changes behavior, and your own `git range-diff` check
for a rebase or a reworded fix. With the `hedge` CLI, run
`hedge proof review ... --scope final --base <last reviewed SHA> --phase babysit`
and answer it with `hedge proof respond ... --round final-<n> <responses file>`,
one numbered item per finding as
[`PROOF.md`](../qa-swarm/PROOF.md) says: `1. fixed in <sha>: <how>`,
`2. rejected: <why>`. After each push, run `hedge proof gate`, then
`hedge proof receipt` as `pr-description` says under Proof, so the body's
receipt names HEAD.
Record a `range-diff` check with `review-start` and `review-finish` in the
same phase. Without the CLI, record both in the ledger. Each final read
counts toward the PR's review level, as in `qa-swarm`. When
`hedge proof review` refuses one, do what it prints: run a narrow
`--scope final --agent "<reason>"` read when post-stage delta reads remain in
mode auto or full, ask the user's `--override` card where needed, or list a
non-blocking major under `## Known issues` instead of reverting blindly or
closing and recreating the PR.

## Progress

Stop a fix loop when it stops moving, not after a count of tries. When the
`hedge` CLI is available, run
`hedge pr blockers --repo <owner/repo> --pr <number> --record` once on the
first settled head, and again on each head that carries a fix for a failing
check or a conflict, after its checks finish. Do not record a head that only
rebased.

- Exit 0: nothing an agent can fix blocks the PR. What is left waits on
  people.
- Exit 1: blockers remain, and the last fix moved them.
- Exit 2: checks still run or GitHub has not settled mergeability. Record
  after the next wake.
- Exit 3: the fix left the same failing checks and conflict as an earlier
  head. Read the failing log. A new cause under the same check is progress:
  fix it and say so. The same cause is the "same check fails twice for the
  same cause" of `ship-it`: stop and ask the user.

Without the CLI, compare the failing check names and the conflict state of
each fixed head with the earlier ones yourself.

## Base branch

Keep an eye on the base branch and rebase when needed. `watch_pull_request`
reports conflicts only, so check for BEHIND yourself before you report the PR
ready. Update only for a conflict, or for BEHIND when the repo requires an
up-to-date branch: every update restarts CI.

A stack takes the base in one pass, right before its approvals or stamps:
update the bottom layer, then carry it up through each layer above. After
that, update only for a conflict, or for BEHIND in a repo that requires an
up-to-date branch and has no merge queue. An update can dismiss an approval,
and a merge queue tests the stack against the latest base anyway.

A rebase must not change what the PR changes. Before it, save
`git diff --name-only origin/<base>...HEAD`. After it, run the same command:
the two lists must match, and `git merge-base --is-ancestor origin/<base> HEAD`
must exit 0. A file that joins or leaves the list means the rebase pulled in
base commits or dropped PR work; reset to the saved head and redo it. For a
stacked PR whose parent merged, drop the parent's commits, and expect the
parent's files to leave the list.

Push a rebase with `--force-with-lease=<branch>:<head SHA before the
rebase>`. If the lease fails, fetch and reassess rather than overwriting new
work.

If an overlapping PR makes this one obsolete, stop monitoring, report it to
the user, and ask before closing the PR unless closure was explicitly
authorized.

If nothing has changed, stay quiet rather than posting filler comments.

## Done

The skill that called you sets the end. Called alone, babysitting ends when
the PR is approved, or is still a draft, and its required checks are green on
the latest head, no bot thread is open, every human thread has your 👍 or a
draft you handed the user, and the branch is neither BEHIND nor DIRTY; or when the PR merges or closes. Report
that it is ready to merge, or for a draft, ready for the user's review. Never
merge it.
