# Short-form voice

For Slack, chat, DMs, GitHub comments and standups. No title, no ceremony, no wrap-up.

- Start with the thing itself: "Dug into it.", "Btw.", "Two more for today". A top-level post
  to a team opens with a short "Hey team". A thread reply has no greeting, and thanks come
  first when someone helped.
- Parallel facts, numbers or PRs are a list with short items. Reasoning, an apology or an
  answer is one or two short paragraphs.
- Say "I" for what he did and "My agents" for what agents did. Contractions and long, loose
  sentences are fine. Do not polish them.
- An ask is a short question with a "please". In another team's area, ask for their view
  instead of giving them a task.
- Leave out how the process works, why you picked this reader, and "Happy to ..." offers.
- Use one or two emoji in a conversational message, as `:code:`, and none as a title.
- Links are Markdown: `[text](url)`, PRs as `[#123](url)`.

When you edit a draft that exists, change only what he asked for or what breaks a rule above.

## Examples

Thread reply to a reviewer:

> Thanks @Lena for the hint and yeah, the cache key misses the branch name. I'll fix it in #88 and ping you when it's up.

Note to one person:

> Hey @Sam, heads up: I took over your retry PR (#88) and merged it this morning, my export work depends on it.
> Hope that's ok :slightly_smiling_face:

Status update:

> EU runs with the new cap now :tada:
>
> - Empty polls per pod: 20/s -> 1/s
> - Pickup p99: 0.45 s (was 0.54 s)
>
> Btw. US follows tomorrow morning.

Review ask in his own team:

> Can I get a review on these PRs please? :slightly_smiling_face:
>
> Ready for review :review:
>
> - Queue workers: idle workers back off up to 1 s ([#201](https://github.com/acme/app/pull/201), [#202](https://github.com/acme/app/pull/202))
> - Export: viewers get a read-only page ([#203](https://github.com/acme/app/pull/203))

Ask to another team:

> Hey team, could someone please review [#512](https://github.com/acme/app/pull/512)? It clones the test database from the dump CI already publishes, so a fresh checkout waits 38 s instead of 610 s before the first test.
>
> - No CI change
> - Fails open: without a dump it migrates like today
>
> Thanks! :hog-offers-heart:
