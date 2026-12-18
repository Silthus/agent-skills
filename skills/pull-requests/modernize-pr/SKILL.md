---
name: modernize-pr
description: >-
  Bring an old PR up to date with its base branch: decide whether it still
  belongs, rebase, adapt the code to what changed, verify, and report. Use
  when the user asks to modernize, refresh, rebase, or update a stale PR.
metadata:
  requires: leaving-pr-comments pr-description
  credits:
    - skill: modernize
      author: Theo Browne
      license: MIT
      url: "https://github.com/t3dotgg/tstack"
---

# Modernize PR

Modernize the idea, not just the branch. A clean rebase does not prove that the
PR still belongs in the product.

For several PRs, dispatch one subagent per PR. Each works in its own worktree
and returns its report.

## Guardrails

- Always check to make sure you have pulled latest origin for your branch, main
  branch, and any other branch related to your work before starting.
- Treat existing worktree changes as user-owned. Work in a new worktree on the
  PR head; never change the current checkout.
- Modernizing authorizes rebasing and updating the PR branch. It does not
  authorize merging, closing, changing the base branch, or expanding scope.
- Never use an unqualified force push. Update a rebased branch with
  `--force-with-lease=<branch>:<head SHA observed before the rebase>`.
- Do not post a PR comment unless the user asked for one. Use the
  `leaving-pr-comments` skill for every comment posted on the user's behalf.

## Establish the PR's intent

Resolve the PR and record its URL, state, base, head repository and branch,
current head SHA, author, checks, and review state. Read the title, body, linked
issues, commits, review threads, and complete diff. State the smallest coherent
goal the PR was trying to accomplish before judging its implementation.

Fetch the latest remote base and PR head. Use the PR's actual base branch
rather than assuming the local branch is current. Record the merge base so the
original PR and later base-branch changes can be compared separately.

## Check what changed around it

Inspect commits and diffs added to the base branch since the PR diverged. Search
merged and open PRs when titles, code paths, or behavior suggest a replacement
or competing implementation.

Look beyond overlapping lines:

- Has the same user-facing problem already been solved?
- Did APIs, types, schemas, dependencies, or architectural boundaries change?
- Do both sides now claim ownership of the same behavior or invariant?
- Was the code being changed deleted, moved, or intentionally simplified?
- Would landing the PR restore an old behavior or create two ways to do the
  same thing?
- Is the original benefit still large enough to justify the maintenance cost?

Do not describe a PR as current merely because Git reports no conflicts.

## Choose a disposition before pushing

Use one of these recommendations:

- **MODERNIZE**: the goal is still useful and the implementation remains the
  right shape. Rebase, resolve conflicts, test, and update the branch.
- **REWORK**: the goal is still useful, but a mechanical rebase would preserve
  the wrong implementation. Explain the smallest credible rewrite and stop
  before pushing unless the user also asked for that rework.
- **CLOSE**: the PR is superseded, obsolete, directionally wrong, or no longer
  worth its cost. Cite concrete evidence and stop. Do not spend time rebasing an
  obsolete branch, and do not close it without explicit permission.

Be willing to recommend `CLOSE`. Age alone is not evidence, and sunk effort is
not a reason to keep a PR alive.

If the PR is approved and only waits for CI or a merge, push only to fix a
conflict: a push can dismiss the approval, and some repositories need a
maintainer to authorize CI again.

## Rebase without losing intent

For a `MODERNIZE` disposition:

1. Create a disposable worktree at the recorded PR head.
2. Rebase its commits onto the freshly fetched base branch.
3. Resolve each conflict according to the PR's current intent and the base
   branch's newer invariants. If a conflict reveals a product or architecture
   disagreement, stop and reconsider the disposition instead of guessing.
4. Adapt the change to the drift: renamed APIs, moved files, and the patterns
   that neighboring code uses now. Keep the PR's goal and size.
5. Compare the pre-rebase and post-rebase commit series with `git range-diff`
   and inspect the final diff. Confirm that no intentional behavior disappeared
   and no already-landed behavior was reintroduced.
6. Run the repository's focused checks for the touched area. Distinguish real
   failures from pre-existing or infrastructure failures. For UI changes,
   refresh the browser verification and media through
   [UI evidence](../pr-description/references/ui-evidence.md).
7. Push with `--force-with-lease` tied to the previously observed remote head.
   If the lease fails, fetch and reassess rather than overwriting new work.
8. Update the description with the `pr-description` skill so it describes the
   current change and its evidence.

Do not merge the PR.

## Report

Lead with `MODERNIZE`, `REWORK`, or `CLOSE` and the reason. Then summarize:

- meaningful changes on the base branch;
- conceptual conflicts or confirmation that none were found;
- the rebase and push result, if performed;
- checks run and their results;
- the remaining decision or work, with a link to the PR.

Separate observed facts from judgment. Say what could not be verified instead
of manufacturing confidence.
