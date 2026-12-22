---
name: impact
description: Decide whether work starts or parks, including new ideas raised mid-task. Weigh fixes and performance changes the agent adds before the first commit. Work the user asked for starts without it. Check goal fit and choose a metric for a feature, map or PR.
metadata:
  requires: grilling pr-description
---

# Impact

**What the user asks for starts.** Skip **Worth**, **Start** and **Push back**
for it, fixes included. When it pushes aside work on their focus list, say so
in one line. A metric for a feature, a map or a PR still applies.

For a fix or performance change you add yourself, run **Worth**, then **Start**
for new work. Do the same for an idea the user only voiced.
For a PR or map, use **Class the work** and **Record**. Apply **Push back**
before proceeding when goals cover the work and no exemption applies.

Before you build a PR that removes a dependency or a default behavior, list
everything the component does by default (including what runs without an
explicit call), count live use and get the owning team's view on the removal.

## Find the goals

Read this project's goals, focus list, exemptions, pressure and analytics sources. Team goals cover off-focus work for that team. Keep private targets, usage and revenue in their sources. Link the insight without quoting numbers.

- **Exempt** work starts with its attention cost and no Impact section. Keep **Worth** for fixes and performance changes.
- **Pushback-exempt** work skips **Push back** and its questions.

### No goals yet

Without project goals skip **Push back** and **Ask**. Never park for missing goals or borrow unrelated analytics. Give features of either size the no-metric line.

- For your own work run Worth and Start. Only rules 1 and 2 can start it.
- Without the corresponding log, include worth and park lines in the final reply.

## Worth

A fix or performance change earns its code only when it changes what users meet. Before the first commit of any of them, including a side fix, a review follow-up, a new-front map ticket, and a bug a test found, write its **worth line**. The user's own request needs none. An exempt area still runs Worth.

1. **Reach.** Read the evidence that already exists first: the signal, the error tracking issue, the logs, the PR's own prod-shape read. Count in this order and stop at the first that answers:
   - **failures**: how often the exact failure happened, and to how many users or teams, over a window that says so (up to 90 days; count an outage as one incident);
   - **exposure**: how many stored rows, senders, or teams are in the state the fix handles today;
   - **no trace**: neither can be read. Name the query that could not see it.

   A zero on a path opened in the last 30 days is not evidence yet. Widen the search only when the verdict turns on it.
2. **Harm.** 3 for data loss, wrong or missing delivery, or a blocked task; 2 for a visible error with a workaround; 1 for a cosmetic or internal-only problem, such as an internal metric off its bar or work delivered late and whole with no user report.
3. **Cost.** The production lines you expect, the new concepts (a column, state, queue, counter, retry, flag, env var, or config key), and whether it runs on a hot path.
4. **Verdict.** Harm 1 parks unless an always-build class applies. Otherwise **build** when one of these holds, else **park**:
   - failures were observed;
   - exposure is above zero and harm is 3, or the fix adds no new concept;
   - it is an **always-build** class: an auth or access bypass, a send to a suppressed or opted-out recipient, a duplicate or wrong-recipient send, a billing or quota leak, or data loss. It still needs a path a real input can take, and the smallest fix.

   A regression the current PR introduces is no new fix: fix it in that PR.
5. **Re-check.** When a review finding needs new code before the change can switch on or merge, such as a follow-up ticket or a redesign, run Worth again for the whole change with the added cost. A park verdict parks the change with its follow-ups.

Write the worth line to the **worth log** that the user's agent instructions name: the failure, the reach with its source and window, the harm, the cost, the verdict, and the evidence class (see **Start**). Then run **Start**, which parks the fix or starts it. The PR gets one line without numbers: `Worth: <log id>`, and a launched side fix's handoff carries the log id. Over 150 authored lines, a side-fix PR needs a count or better, or it goes to the user as a decision.

Done when every fix and performance change has a worth line with its evidence class, a re-check for each review finding that added code, and its **Start** verdict.

## Start

Decide before starting a map, feature, prototype, research toward code, fix, side fix or idea raised mid-task. Recheck map tickets only for a **new front** outside the original checklist or prompted by a missed watch metric. For each reading name the source. Unsourced readings are `unknown` and cannot support a start.

1. **Fit and evidence.** Name the focus item, in-scope goal or neither. Class evidence as incident, user report, count (failures or users hit), metric only or code reading (including chat). A missed watch metric prompts investigation only. For fixes use Worth's evidence class and honor its park verdict.
2. **Pressure.** Count threads waiting on the user, their ready PRs waiting for teammate review and open focus work. High means above 5 waiting threads or 10 waiting PRs unless configured otherwise.
3. **Attention cost.** Count user questions and decisions, human reviews and days open. Identify hot paths, areas the lead flagged for care and whether proof and merge can finish without a person.

**Verdict.** Take the first rule that holds:

1. An **always-build** class (see **Worth**) with a path a real input can take: start now.
2. On the focus list, with an incident, a report, or a count: start now. The focus item's own finish line counts as evidence for the work charted to reach it; a new front brings its own.
3. No focus list exists, the work pays into a goal with an incident, a report, or a count, and pressure is not high: start now.
4. Everything else parks.

A start that needs more than 2 reviews by people or more than 3 in-flight decisions starts as its thinnest slice within those counts, and the rest parks with the tripwire "slice merged" (upfront Brief and Shape questions in `build` do not count against this limit). Exempt work skips all of this and starts; its verdict line still states the attention cost.

Report one line with the three readings, evidence class and any Worth harm. Include it on every card offering work, including plan and map scope cards. The user can override either verdict in one word. Record their word and date on the park line or as a decision line per `pr-description`.

For an off-focus park backed by an incident, report or count, ask with park recommended only when pressure is not high and instructions leave the decision to the user. Other parks go to the daily digest without a question.

Write one park line in the worth log for fixes or the ideas list otherwise. Include the work, reason, readings and observable **tripwire** (date, threshold, user report or focus item finishing). No branch, thread or PR until it fires and you decide again.

## Class the work

- **Fix**: bug fixes, refactors, tests, docs, dependency bumps, and internal tooling. Leave the Impact section out, unless an existing metric would show the fix: an error tracking issue, a failure or retry rate, a latency. Then record that metric. Bug fixes and performance changes also run **Worth** before their first commit.
- **Feature**: a change to user-facing behavior that fits in one PR. Record a metric when an insight exists or one on existing events can show the change. Otherwise write the no-metric line.
- **Large feature**: a map, a stack of several PRs, or a new capability behind its own flag. It must have a metric. Build the missing insight or instrumentation first, so a **baseline** collects before users reach the feature. When no metric can show that the feature works, **Ask**.

When the class is unclear, take the larger one.

## Pick the metric

When a metric applies, follow [Pick the metric](METRICS.md#pick-the-metric)
for the insight, baseline and instrumentation before shipping.

## Ask

If a large feature cannot be measured, resolve [Ask](METRICS.md#ask) before continuing.

## Push back

Check the work against the goals: which objective it pays into, and whether the payoff lands inside the objective's Scope line. Revenue or usage moved in from outside the scope counts as zero. When an objective with a revenue or usage target has no Scope line, ask which lines it counts. When the work moves usage onto another engine or path, compare what each unit costs to run there with the path it replaces.

Push back before you go on when its payoff falls outside the scope, when it costs more to run than the path it replaces without in-scope revenue that covers the extra cost, or when the usage brief or the code shows that it reaches clearly fewer users than open work it would delay. Name the higher-impact work when you can see it. Offer three choices: carry on, reshape, or drop. The user decides. Record the choice as a decision line.

Put every question you cannot settle from the goals, the work, and the code to the user in one short round with the `grilling` skill. Keep grilling until the questions are settled or the calling skill's round limit is reached. At the limit, hand the open questions back to the calling skill.

## Record

For a metric or a feature, use [Record](METRICS.md#record) for the Impact
section and the 14-day reading. Omit it for exempt work and fixes without a metric.
