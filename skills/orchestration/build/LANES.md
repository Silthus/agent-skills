# Build: lanes

A **lane** is one worker on one ticket, started from the thread and reporting back to it. Read this before you start the first lane of a map.

## Brief

A lane's prompt is context pointers and the lane rules, never a restatement of the ticket:

- the ticket link, which is the brief, and the map link;
- links to the findings and the contract it needs;
- the skill for its type, per **Tickets** in [MAP.md](MAP.md);
- its model and effort, from the model selection policy in the user's agent instructions, when one exists;
- the map's `Lessons:` line from **Notes**, when it has one;
- its cap, when you set one, in active turns: time the lane waits on a card or on the human never counts;
- for a `prototype` ticket that changes an existing UI, the order to run the `usage-brief` skill at element scope first;
- the **lane rules** below, verbatim.

Mark each code fact you did not read at the current base, such as a path or where a bug lives, as `predicted:`.

A preparation, review, or harvest worker without a ticket gets a short prompt of its own and no lane record. It writes nothing to the tracker and reports in its final message; post its result on the map yourself.

```md
- You work one ticket. Read it and its map first. Change only this ticket, its branches, and its pull requests.
- Work in your own worktree. Fetch `origin` and branch from `origin/<default branch>`, or from the pushed branch you continue.
- Check each fact marked `predicted:` with a read on your branch before your first test, and name each wrong one in your first ticket comment.
- Ask the human nothing. Take each mechanical decision that stays inside the signed brief and ticket scope, and write it on the ticket as a decision line, per `pr-description`, with the option you rejected.
- For any fork that changes a settled commitment of the brief, a contract, user-visible behavior, or scope, or that rests on the human's own idea, park: post a ticket comment with what you found, the question, and your recommended answer first, add the label `wayfinder:awaiting-human`, and make the last line of your final message `NEEDS_HUMAN: <the question>`. The thread that started you asks for you and sends you the answer. When the answer comes, write it on the ticket as a decision line, remove the label, and go on.
- Every claim is an artifact linked from the ticket: for a behavior change, the test failing before the change and the same test passing after it; the repository's gate green on the pull request head; for a browser UI change, the `ui-walk` proof of the `qa-swarm` skill. An artifact you cannot produce is a park.
- Run every gate unpiped and read its exit code before you push.
- Before the first `hedge proof review` round of a guard, validator, parser, filter, or redaction over open-ended input, list its bypass classes in the pull request body and write one test per class that fails before the fix. For input with a grammar, such as source text, shell commands, or URLs, use its parser, never a regex.
- Before a production action that fans out and cannot be undone, give the job a kill switch it checks before each unit, run it on one unit, and park.
- Never merge, and hold no pull request watch. Open each pull request as a draft with `draft-pr`, link it to the ticket, and hand over with the last line `PR <url>, head <full sha>, <state>` for each one. The thread that started you watches the pull request and wakes you.
- When **Done when** holds, post a resolution comment with your decision lines and links, and close the ticket. An `implement` ticket closes after its last merge and rollout. A `prototype` ticket stays open: the thread that started you closes it when the human accepts it.
- Record each thing that did not work as a ❌ line in your ticket comments, per the `lessons` skill.
- Wait for an event, never poll, and leave nothing running when your turn ends.
```

## Start a lane

Claim the ticket first: assign it to the user who drives the map, per Wayfinder, so no second lane starts on it. Give every lane that writes files its own worktree. Record the lane on its ticket at once, and again each time a send returns a new task id, so a later session finds it:

```md
<!-- orchestration-wayfinder-dispatch -->

Runtime: <T3 Code, Claude Code, or Codex>
Child thread: <child thread id or worker name>
Task: <task id, when the harness gives one>
Title: <type> #<n>: <ticket title>
PR: <full pull request URL>
```

The record has one `PR:` line for each pull request of the ticket, and none until the lane hands one over. Write each as the bare, full URL with nothing else on the line: `hedge lessons` reads a map's pull requests from these lines, not from prose.

**In T3 Code**, a lane is a `delegate_task` subthread: `mode: "async"`, `isolation: "worktree"` for a writer, and `target` with the provider, model, and effort that `orchestrator_capabilities` resolves. Call `orchestrator_capabilities` once per thread. Its completion wakes this thread, so arm no waiter and never poll `task_status`. A subthread runs in this thread's T3 project. Build a ticket of another repository in this thread, in a worktree of that repository, one ticket at a time, after the other lanes are started. Record its pull requests on the ticket too, in a lane record that holds only the marker, the `Title:` line, and the `PR:` lines; a `Child thread:` line would make `hedge lanes` read this thread as a lane. While it builds that ticket, this thread handles no lane and answers the human only between steps; tell the human so once.

**Elsewhere**, use the harness's background agents with worktree isolation.

Before a lane that creates a worktree, run `hedge disk` when the `hedge` CLI is installed; `Disk is critical` means start only lanes that need no new worktree, and tell the human once.

## When a lane comes back

Read the ticket first, then check its **done** before you name the result in the thread:

- Each **Done when** item of the ticket has an artifact you opened.
- Each pull request exists at the head the lane reported, and its checks are in the state the lane named.
- Each research claim the shaping will rest on has a source you opened.

Send a done that fails this check back to the same lane with what is missing. Then act on the ticket's state:

- **Closed** → add its line to the map, and start the tickets it unblocked. For an `implement` ticket, run `hedge secret drop --lane <owner/repo#n>` when the `hedge` CLI is installed.
- **Open, with a pull request** → link and watch the pull request from this thread; in T3 Code, `link_pull_request` and `watch_pull_request` with `until: "merged"`, since a subthread cannot hold a watch. Post the lane record again with a `PR:` line for each pull request you checked, and carry those lines into each later record of the ticket. When a watch wakes you with a failed check, a review, or a conflict, send the event with the head and the pull request link to the lane's child thread with `t3_thread_send`. A send to a finished child thread starts a new task in the same worktree. An order to merge or restack names the pull request and its `baseRefName` that you read this turn, never a merge base: the lane computes the base from its own branch.
- **Open, `wayfinder:awaiting-human`** → a **critical point**, per [SHAPE.md](SHAPE.md).
- **Open, and the lane failed or is silent** → read it once with `task_status`. After a usage limit, send it `Continue where you left off.` once the provider is back. Stop a stalled lane with `task_cancel` and start a successor from its pushed branch and ticket comments. Write one ❌ line on the map for each lane you lose.

A hung lane never comes back. On every wake and every message of the human, run `hedge lanes <map URL>` when the `hedge` CLI is installed, and act on each line it prints as above; a finished lane whose open pull requests you watch needs nothing, and a lane that needs the human goes through **Critical point** in [SHAPE.md](SHAPE.md) first. Read each worker without a ticket, and, without `hedge`, each lane, once with `task_status` after 30 silent minutes. When you end a turn with lanes running and no pull request watch armed, schedule one check of the lanes 30 minutes out; in T3 Code, one `schedule_task` bound to this thread. Send each message to a lane with `t3_thread_send` to its child thread. An order that reverses an earlier one starts with `This replaces <the earlier order>`; first cancel or edit the earlier order while it is still queued (`t3_queue` in T3 Code).

## Merge

This thread merges; a lane never does. Merge when the steer at the **Return**, or the user's agent instructions, allow it, per **Merge** in the `rollout` skill, for the pull requests at the heads the return named. A pull request whose head moved goes back to its lane. After each merge, send the lane `merged <owner/repo#n> <merge sha>`: it runs `rollout` from Deploy, resolves its ticket once the stack is done, and ends.

A hunk that a pull request owes but cannot carry, such as a docs line, ships as its own pull request. Never move it onto another pull request that can still be parked.

## After a compaction or a restart

Reload the map and its **Notes**, read the frontier, and read each open ticket's lane record. Watch every open pull request of the map again. Then go on at the flow step in [MAP.md](MAP.md) that the map's state shows.
