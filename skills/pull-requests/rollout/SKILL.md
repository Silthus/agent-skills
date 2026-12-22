---
name: rollout
description: >-
  Merge a PR whose merge gate passed, watch its deploy, and roll its feature
  flags out in stages while you watch production. Use when the user says to
  roll out a PR, when ship-it reaches its Merge stop, or to watch a
  merged PR after its deploy.
metadata:
  requires: babysit-pr build draft-pr lessons merge-risk pr-description qa-swarm ship-it
---

# Rollout

Follow the change through deployment and clean checks until Done or rollback.
Check the user's settings for projects, sandbox and test user, alerts and
rollout log. Ask for missing values only when needed.

Merge only under `ship-it` at Merge or the user's explicit instruction to
merge or roll out this PR. The user's PR guide says when that typed word is
the merge answer and when a direct merge (`gh pr merge`, REST, MCP or app)
still needs a question. Respect stricter repo rules.

Without a grant, stop unless already merged. Then start at **Deploy** and
watch only. Never change a flag without a rollout grant, even for rollback
or cleanup. For an unready PR use `babysit-pr` until the `ship-it` merge gate
passes. Stop and report if the PR is a draft, or if only approval remains and
no grant covers marking it ready. Check **Flags** before merging.

## Merge

Right before the merge, run `git fetch` and check the PR again. Update
the branch and wait for green again when it has a conflict, when the
repository requires an up-to-date branch, or when base commits that landed
after the last green run touch this PR's files.

Right before every merge or queue entry, run the **deploy-order check** when
the `hedge` CLI is available:
`hedge pr deploy-order --repo <owner/repo> --pr <number>`. Exit 0 lets the
PR enter. Exit 1 refuses it and prints the PR to wait for: a migration this
PR reads that is not live in every production region yet, or a migration
mixed with another deploy unit in this PR. Exit 2 means the deploy state is
unknown and waits the same way. On exit 1 or 2, do not enqueue: report the
PR it names, or the unknown state, and enter the queue only after a later
run exits 0. For a stack, check every layer that enters. Without the CLI,
apply **Deploy order** below by hand.

Right before the merge or queue entry, read the PR's comments and reviews
once more. A **person's comment** the user has not answered holds it, per
ship-it's merge gate, even under a merge grant with every check green: ask
the user first. For a stack, check every layer.

Use the repo's allowed method and recent merged PRs. Never use `--admin` or
another bypass. A direct merge still needs any required recorded answer.
For a queue, follow [Queue entry](QUEUE.md) and wait for GitHub to confirm
the merge. Push nothing while queued.

### Merge a stack as one

[Queue the approved bottom](QUEUE.md#merge-a-stack-as-one) together as soon
as it is green and safe on its own, under a grant covering every layer.
Otherwise offer it to the user. Deploy order always wins.

### Deploy order

Services that deploy on their own, such as a background worker or the
frontend, can go live before the migrations of a PR that merged at the same
moment. A worker that reads a column before its migration runs fails every
request until the migration lands.

Before each merge or queue entry, list each column, table, and API field that the diff reads
or sends and that does not exist on the default branch's production
deploy yet. For each one, find the PR that adds it. Merge this PR only when
that PR's merge commit is deployed to production in every region, with its
migrations run, per the Deploy stage below. This holds for every PR, stacked
or not.

In a stack, merge the layer that adds it, follow it to its production deploy,
and only then merge the layer that reads what it adds. Never merge both in one
go or one queue run. A layer that mixes a migration with a reader in another deploy
unit goes back to the author to split, per ship-it step 1. Never merge it.
The user's agent instructions name the repo's deploy units.

## Flags

List flags the PR adds, uses or removes. For flagged work follow
[Before merge](FLAGS.md#before-merge). Create missing flags off before
merging. Stop if creation fails. Report existing stages on a watch only.

## Stages

1. **Deploy.** Confirm the merge commit in production for every region and
   affected service. Follow [Deploy signals](DEPLOY.md) for commands,
   timeouts and scoped Impact annotations. No deploy within 24 hours is a gap.
2. **Watch.** Skip the watch for non-runtime changes. Check unflagged runtime
   changes one hour and 24 hours after deploy, low risk only at one hour.
   Do the same for a flag-off hunk and run its one-hour check before any
   flag stage. For flagged work follow [flag stages](FLAGS.md#stages).
   Require a clean check before advancing.

A check on a changed path that has not run since the deploy, such as a cron
job or a weekly digest, has nothing to judge. It holds the stage and does
not count toward a second Hold in a row. Schedule the next check just after
the path's next scheduled run, and advance only once a check has read one
scheduled production run clean, with the flag on when it has one. A runtime
change without a flag keeps its watch open until then. A rare-trigger flag
whose trial passed follows [flag stages](FLAGS.md#stages) instead.

Check one hour after each stage change, then every 24 hours, and right before
the next stage. The last check before a stage is its gate. Schedule each check
with the harness's scheduler: in T3 Code, one `schedule_task` bound to this
thread, updated after each check to the next one, and settle between checks,
per **Settle between checks**. Without a scheduler, park the next check with
its due time, the PR, the head SHA, and the ledger path.

After each stage change or Hold, append one line to the rollout log and push it:

```json
{"at":"<ISO time>","repo":"<owner/repo>","pr":123,"flag":"<key>","stage":"merged|deployed|sandbox|internal|10%|50%|100%|cleanup|done","state":"watching|holding|rolled-back|done|gap","next":"<ISO time of the next check>","note":"<one short line>","thread":"<this thread's id>"}
```

Use `null` for a missing flag, next check, or thread. The note carries no
numbers or customer data.

When the user's agent instructions name a deploy ledger, the ledger writes
the `deployed` line. Write one by hand only when the ledger has not run:
pull the log after the deploy, and append the line when it still has none
for this PR.

## Check

Map each changed path to its signals once: the services, error groups, log
sources, and metrics that carry it. Every path gets at least one signal, or the
report names it unmonitored. Compare the window since the last check with the
flag on against the flag off, using the `$feature/<key>` event property, or
without a flag, with the 24 hours before the deploy. A **flag-off hunk**
(the **Switch-off** line of the merge-risk block, per `pr-description`) changes the flag-off side too, so that side is
no baseline: compare its paths with the 24 hours before the deploy, the
errors and latency of each endpoint it touches. Read:

- Error tracking: new issues whose stack frames hit the changed files, and
  error rates.
- Logs and metrics of the services the changed paths run in.
- For delivery code: failed deliveries and dead-letter queue alerts.
- Support tickets that mention the feature.
- The alert channels the user's instructions name, including the
  investigations a triage bot posts there for alerts in the window.
- The feature's own usage: its key events still fire.

On any error or unexpected change, start authorized read-only triage at once,
even before a Hold. Choose the order by impact and urgency. Never ask for
permission to investigate within that scope or which trace to run first.
Honor stop rules, paging, escalation and authorized emergency actions immediately.
During an incident, report what you know and keep investigating where allowed.
Never wait for certainty or a notebook before acting on a tripwire.

Check access and AI processing rules before each read. Use only permitted
aggregates when narrower reads are off limits. Start with PostHog MCP
where available. Verify the project, environment and service,
then correlate APM Logs, traces, error groups and metrics. Follow a failing
request across services to the first failing step. Compare with successful
requests and the baseline. Check exposure and timing, test competing causes
and distinguish the original failure from retries and downstream symptoms.
Prefer telemetry over direct production access. Missing telemetry grants
no new access or approval to make changes.

When the user's instructions name a production debug tool, run it on each
Hold or roll-back signal within those limits. Check the deploy state of the
changed services and the metrics and logs behind the alert. When the tool is
out of reach, record that as a gap and go on.

Save each check's queries and results with
`hedge proof save ... --kind post-deploy-watch` when the `hedge` CLI is
available (on `PATH` or at `~/.local/share/hedge/engine/hedge`), else in the ledger. Every
`hedge proof` command here takes `--commit <the PR's final head SHA>`, never
the merge commit.

Each check ends in one verdict:

- **Roll back** when any of these holds:
  - A new error-tracking issue whose stack frames hit the changed files, with
    at least 5 affected users or 20 occurrences.
  - The error rate with the flag on is more than twice the rate with it off,
    with at least 50 errors in the flag-on group.
  - On an endpoint a flag-off hunk touches, the error rate or the p95
    latency since the deploy is more than twice the 24 hours before.
  - A support ticket clearly ties a breakage to the change.
  - Delivery failures, data loss, or a security problem that the change caused.
- **Hold** when errors run 1.2 to 2 times the flag-off rate, a ticket might be
  related, or too few events exist to judge, except on a rare-trigger flag
  whose trial passed, per **Stages**.
- **Advance** otherwise.

A roll-back signal must show in two checks at least 30 minutes apart. When a
check finds one, schedule the confirming check 30 minutes later. Delivery
failures, data loss, and security problems roll back at once. To roll back,
restore the previous stage under the rollout grant. Without one, escalate immediately. A runtime change without a flag, a
flag-off hunk included, cannot roll back with the flag: prepare a revert and
ask.

On Hold, keep the stage and investigate. After a rollback, or a second Hold in
a row, follow "Before you ask". After a rollback, the flag never advances on
its own. It advances only when the user says so, or when a fix has
merged and passed its own rollout.

## Settle between checks

A clean rollout stays off the user's list; the thread comes back to them only
with a problem or something to look at.

Once the deploy is confirmed and the next check is scheduled, and after each
check with nothing for the user (an **Advance**, a first Hold, or a roll-back
signal that waits for its confirming check): save the check per **Check**,
append the rollout-log line a stage change or Hold owes, and schedule the next
check or finish. Confirm that the scheduler lists the next check, bound to
this thread with its due time. Then settle the thread (in T3 Code,
`t3_thread_organize` with `action: settle` and no `threadId`) and end the turn
with a short report, the stage, the verdict, and the next check, closed with
the user's closing form for a thread that waits on its own check. The bound
check wakes the thread on its own, and settles it again when it is clean.
Settle only while no question waits on the user; while one does, restate it in
full instead.

Keep the thread unsettled and escalate a rollback or a second Hold
(**Before you ask**), a gap only the user can accept, a check that failed
again on its retry an hour later, or a flag that needs the user's word to
advance. Report as required even when no decision is due. Use the question
tool only for a decision the user must make.

The woken turn may not read this skill. In every new or updated prompt, give
the PR, flag, stage, check, stop and escalation rules, and grant ("watch only,
change no flag" when none covers flag changes). Include the following text.

```text
Run the rollout Check. Honor stop, page and escalation rules immediately.
On errors, trace the root cause yourself with authorized read-only checks.
Start with PostHog MCP and APM. Respect access, AI processing and change
approval limits. A watch grants no new access or permission to make changes.
Never ask whether to investigate or which trace to run. Report urgent findings
without waiting for certainty and keep tracing where allowed. Ask only for a
decision the user owns, via the question tool. Give evidence, likely cause,
confidence, options and a recommendation. If telemetry falls short, name the
exact gap and what to instrument to close it.
With nothing for the user and no pending question, record the check, schedule
the next one, settle this thread and end with the stage and next check.
```

A lane of a map settles the same way and reports its state to the thread that
started it; for a problem it parks, per the lane rules in `LANES.md` of
`build`, instead of asking.

## Before you ask

Escalate on time with the evidence so far. Continue authorized investigation
after reporting unless a stop rule applies. Each write still needs its grant.

1. Write the investigation down: the signal, the window, the flag-on and
   flag-off comparison, the affected users, and the root cause with its file
   and line when known. Give the evidence for and against a link to the
   rollout and your confidence. Use a notebook in the internal project when
   the evidence needs queries or charts, otherwise the ledger.
   If the cause remains uncertain, give the best supported diagnosis, the
   exact missing observation and the metric, log or span to add in APM
   that would distinguish the remaining explanations.
2. Cite the triage bot's investigations of alerts in the window and the
   debug tool's findings.
3. When the evidence supports a fix, start it in a new top-level thread from
   the default branch, in `draft-pr`, with the evidence and a link to this thread.
4. Prepare the revert: a `git revert` of the merge commit on its own branch,
   and the revert PR's body. Open it only when the user says so.
5. When the user must decide, ask per ship-it's "Asking the user". Give the
   evidence, cause and confidence, remediation options and trade-offs, with
   your recommendation first. Link the investigation and any prepared fix or revert.

| Example | What to do |
| --- | --- |
| Thumbnail requests time out and retries spike. | Trace both without a card. Compare first attempts across decoder versions, then check whether retries amplify the failure. |
| Traces end at the worker. Queue time is flat. | Slow decoding looks more likely than queueing, but remains unverified. Propose a span around decoding to measure its duration. |
| Only the new decoder times out. A page is due and disabling it needs approval. | Page now. Recommend switching back to the working decoder, explain the cost of holding instead and ask for that decision. Keep tracing within the grant. |

Numbers stay in the notebook, the ledger and the proof storage. The revert PR and any
other public text carry the conclusion only.

Record the rollback or the second Hold as a ❌ line, per the `lessons` skill:
on the map's ticket when the PR belongs to a map, whose harvest collects it.
Outside a map, run the `lessons` harvest for the PR once the rollout ends: at
Done, or once the user decides the rollback.

## Finish

1. At Done, run `hedge proof gate ... --landed`. Exit 0 ends the watch. Exit 3
   means gaps wait for acceptance: accept or ask, per **Gaps** in `PROOF.md`
   of `qa-swarm`. Exit 1 names a missing proof,
   an unreviewed head, CI not green on the head, or a failed judge: fix a
   missing proof, and record an unreviewed head on a merged PR as a gap.
2. For flagged work follow [Cleanup](FLAGS.md#cleanup) at Done within the rollout grant.
3. Record a gap with `hedge proof gap ... --kind post-deploy-watch --reason
   "<reason>"` when the deploy signal or a project is unreachable, or no
   deploy shows up in time. Then accept it yourself, as a `post-deploy-watch`
   gap, per **Gaps** in `PROOF.md` of `qa-swarm`.

When the thread comes back to the user, report each flag and its stage, each
check's verdict, and the next check.
