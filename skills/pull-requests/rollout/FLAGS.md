# Feature flags

Only change flags under a rollout grant. On a watch without one, report their
state and run the authorized checks. Never infer a grant from a scheduled check.

## Before merge

List every feature flag the PR introduces or depends on. A flag that does not
exist evaluates as off. In `PostHog/posthog`, look for `feature_flag:` keys in
`products/*/mcp/tools.yaml`, keys in `FEATURE_FLAGS` in
`frontend/src/lib/constants.tsx`, and `posthog_feature_flag_enabled(...)` or
`posthoganalytics.feature_enabled(...)` calls in the diff.

Before the merge, create each missing flag in the project the user's
instructions name, off for everyone. Check first that it does not exist. If
creating it fails, stop and follow the user's instructions for a failed flag;
without any, ask.

## Stages

After [Deploy](SKILL.md#stages), use the following cadence unless the user
names another. A flag-off hunk needs a clean one-hour check before any flag
stage. Follow [Check](SKILL.md#check) before advancing.

2. **Sandbox**, only when `merge-risk` grades the PR high, calls it a one-way
   door, or names harm that nobody would see: enable the flag for the sandbox project and its
   test user. Walk the changed journey in production as that user with the
   `agent-browser` skill, and save the walk as proof. The walk is part of the
   rollout grant.
3. **Internal**: enable the flag for the internal project, after the check one
   hour after the deploy is clean.
4. **10%**: 24 hours after Internal.
5. **50%**: 48 hours after 10%.
6. **100%**: at least 3 days after 50%.
7. **Done**: 24 hours after 100%.

A PR that `merge-risk` grades low goes from Internal to 100% after a clean
check 24 hours later.

A flag on a **rare trigger**, such as a notice that shows only after an
uncommon action, gathers too few showings at small stages to judge. At the
one-hour Internal check, trigger it on purpose on the real path and save that
trial as the Internal evidence. Once the trial proved what it shows, the later
checks gate on errors and regressions: too few showings alone is no Hold.
Offer the user a stage skip on that proof.

## Cleanup

At Done, schedule a check two weeks after 100% that starts a `draft-pr`
thread to remove the flag from the code. When a merged PR removes a flag
from the code, delete the flag at that PR's Done.
