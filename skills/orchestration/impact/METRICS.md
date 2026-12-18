# Measure the change

Every PR that can move a number links the insight that will show it. Fourteen days after deploy, the **reading** loads that insight, compares the 14 days after deploy with the 14 days before, and sees what actually changed. The reader is a recurring job, such as the user's daily digest, not the `retro` session review. Pick the metric for that read. A metric picked to justify the work fails the reading.

## Pick the metric

The metric moves when, and because, this change ships:

- **Close to the change.** Pick the event, funnel step, error, or flag that the change touches, scoped to the users it reaches. One PR rarely shows on a goal-level metric. Name the goal metric it rolls up to when there is one.
- **Readable after deploy.** Link one saved PostHog insight, never a dashboard, a one-off query, or a chart in another tool. Its interval is a day or a week, never a month, and its range covers at least 28 days, so it holds the 14 days before deploy and the 14 after. It applies the filters the goals file requires, such as excluding internal users.
- **Success stated.** One clause says which way the number goes, and for whom, when the change works. Leave out size guesses such as small, medium, or large: the reading measures the size.
- **Split by flag.** For work behind a feature flag, break the insight down by the flag, so the reading also compares exposed and unexposed users.

Search for an existing insight first: in the goals file, then in the analytics project that the instructions name. When none fits, create one on existing events. When the events are missing, the instrumentation is part of the work. For a large feature, ship it in its own PR at the bottom of the stack, so the baseline collects before the feature ships. For a feature, add it when it is a few lines. Otherwise write the no-metric line and name the instrumentation.

## Ask

When a large feature has no way to show it works, raise the measurement trade-off in the Brief/Shape round of `build` before the work goes on (or on its own card when `build` did not run). In mode full, the agent decides with the council and records the choice as a decision line. Offer these choices, each with what it costs:

- Build the measurement first, and name the instrumentation and insight.
- Measure another way: the user names how.
- Build without a metric. The reading cannot judge the feature.
- Reshape or drop the feature.

Record the answer as a decision line (see `pr-description`).

## Record

Write the result as an Impact section. The calling skill decides where it goes.

```markdown
## Impact

Watch [<metric>](<insight link>): <the change that shows this worked, and for whom>. Rolls up to <goal metric>.
```

Drop `Rolls up to` when no goal metric fits. Add `Run cost: <per unit, against the path it replaces>.` only when the work moves usage onto another path. When the baseline starts with this work, add `Baseline since <date>.`

The `rollout` skill marks the deploy on each linked insight, and the reading loads the metric 14 days later from the PR's Impact section, so keep its format.

A feature without a metric gets one line instead: `No metric: <why, and the instrumentation that would make one>.` A fix without a metric gets no Impact section.

Done when the work has a class, and each feature or large feature links an insight that meets **Pick the metric**, or carries the no-metric line (feature) or the user's decision line (large feature). Each pushback choice is recorded as a decision line, unless the user chose to drop the work.
