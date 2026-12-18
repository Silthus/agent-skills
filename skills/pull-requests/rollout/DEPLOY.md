# Deploy signals

Find when the merge commit reached production. In
`PostHog/posthog`, run `hedge deploy wait <pr>` (on `PATH` or at
`~/.local/share/hedge/engine/hedge`) as one background command whose timeout is longer than
its `--timeout`, 120 minutes by default. It blocks until the deploy bot's
PR comment shows prod-us and prod-eu deployed. It prints each region's
deploy time, the minutes since the merge, and the workflow links, and when
the one-hour check is due. It exits 0 when the PR is live. Exit 1 means a
failed row or a PR closed without a merge. Exit 2 is a timeout. The bot
writes no failure status, so a failed deploy usually shows as a timeout:
open the state-deploy runs it links. Do not poll Slack, Grafana, or image
builds for this. Its rows track the Django `posthog` release only. For a
change to a Node or Rust service, also confirm that service's own deploy,
as the PostHog deploy-signal memory describes. In other repos, wait on the
repo's deploy signal: a deploy workflow run with
`gh run watch <id> --exit-status`, or a release tag. When no deploy shows up within 24 hours,
record a gap and decide it or ask, per **Gaps** in `PROOF.md` of
`qa-swarm`. Then **mark the deploy** on each insight that the
PR's Impact section links: in PostHog, an annotation at the deploy time
that reads `<owner/repo>#<number> deployed`, scoped to that insight
(`dashboard_item`, the numeric ID behind the link's short ID), or for any
link to a dashboard, to that dashboard. The impact reading compares
the metric on both sides of this mark.
Keep it off the whole project, where every chart would show it.
