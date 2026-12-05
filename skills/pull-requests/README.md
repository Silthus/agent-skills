# Pull requests

Skills that take a pull request from a draft to merged, and help you review the pull requests of others.

- **[pr-description](./pr-description/SKILL.md)**: Write a PR description a cold teammate can review from: the repository's own sections say who met the problem, the change with its rejected option and one picture, the lines to read yourself, and what was proven and what not. Adds the merge-risk block, the Impact section, owed proofs, and decision lines, alongside the repository's own description skill. Based on Matt Pocock's `pr`.
- **[merge-risk](./merge-risk/SKILL.md)**: Grade a PR's merge risk as low, medium, or high from five weighted categories. A verbatim copy of [warpdotdev/common-skills](https://github.com/warpdotdev/common-skills/blob/main/.agents/skills/merge-risk/SKILL.md); see [UPSTREAM.md](./merge-risk/UPSTREAM.md).
- **[qa-swarm](./qa-swarm/SKILL.md)**: Bring a PR to review-ready with a cross-model reviewer panel, the proofs the change owes, and a fix for every verified finding and bot thread, with panel rounds and final reads as the PR's review level allows. Its plan pass checks a draft spec, issue, or map for overengineering before anyone builds it, and its prune pass cuts what the review rounds added without need. Based on Paul D'Ambra's `qa-swarm` and `review-triage`, with Daniel Visca's verify-by-observation rules.
- **[ship-it](./ship-it/SKILL.md)**: The one delivery path for a PR: slice, prove, review, file the draft, babysit it, mark it ready, merge, and watch the rollout after every merge. It stops at Draft, Ready, or Merge, picked by your word for the PR, else by your mode, else at Draft. "ship it" takes it to Merge. Based on Theo Browne's `full-send`, MIT.
- **[draft-pr](./draft-pr/SKILL.md)**: "draft PR": run the path to a reviewed draft PR with green CI and every bot finding handled, also when your mode would go further. Never merges. Based on Theo Browne's `full-stop`, MIT.
- **[ready-pr](./ready-pr/SKILL.md)**: "ready PR": run the path to a ready PR with its checks, bots, and gate cleared, and ask you to merge it, in any mode. Never merges.
- **[stamp-pr](./stamp-pr/SKILL.md)**: "stamp it": ask the repo's approval bot, such as StampHog, to stamp the PR in place of a teammate. Your mode, or "ship it" said with it, decides the merge: "stamp it, ship it" stamps and ships.
- **[babysit-pr](./babysit-pr/SKILL.md)**: Keep a PR green and answered: watch CI and reviews, fix real findings, answer bots, rebase. Never merges. Based on Theo Browne's `babysit-pr`, MIT.
- **[rollout](./rollout/SKILL.md)**: Merge a PR whose gate passed, watch the deploy, and roll its feature flags out in stages with production checks, rollback thresholds, and an investigation before any question.
- **[modernize-pr](./modernize-pr/SKILL.md)**: Decide whether a stale PR still belongs, then rebase it and adapt it to what changed. Based on Theo Browne's `modernize`, MIT.
- **[leaving-pr-comments](./leaving-pr-comments/SKILL.md)**: Draft every GitHub comment an agent posts on your behalf, and get your approval before a person reads it.
- **[review-pr](./review-pr/SKILL.md)**: Get an entry point to someone else's PR or stack: a flow diagram, the change in a few bullets, the merge risk, and a lean. Then ask questions.
- **[review-pr-setup](./review-pr-setup/SKILL.md)**: Tailor `review-pr` to you from your recent reviews and a short interview.
- **[audit-prs](./audit-prs/SKILL.md)**: Triage all your open PRs into readiness groups with next actions, merge confidence, and the changes since the last audit. Needs Bun and `gh`.
- **[review-lens](./review-lens/SKILL.md)**: Interview one teammate for the architecture knowledge and coding style they hold for the code they own, fact-check it against their review comments, and publish it as a PostHog Review perspective that the bot and `qa-swarm` run on every PR. Grew out of Paul D'Ambra's `paul-reviewer`. Needs `gh` and the PostHog MCP server.
- **[slack-pr-update](./slack-pr-update/SKILL.md)**: Format Slack PR updates, PR lists, and review or merge handoffs.

These skills use `gh` (2.100.0 or later for `--attach`), `writing-voice` from [communication](../communication/README.md) when it is installed, and `impact` from [orchestration](../orchestration/README.md) when it is installed. `qa-swarm` uses Matt Pocock's `tdd` and `code-review`.
