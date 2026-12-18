# Handoff

At the Draft or Ready stop, fetch the target branch and check the live PR's
head, base, checks, reviews, and mergeability: open, at its stop, and not set
to merge without the user. If someone else merged it, report that instead, and watch its deploy as
[Steps](SKILL.md#steps) says after the merge.
When the gate cannot pass, explain what blocks it, what you tried, and what
is needed, and ask per [Asking the user](SKILL.md#asking-the-user).

At the Draft stop in a repo with an approval bot, forecast its verdict on the
final head instead of a run: it refuses drafts, and a passing run posts a
real approval. Run `hedge pr forecast --repo <owner/repo> --pr <number>`,
check [Qualify](APPROVAL.md) against the final diff, name every other team that owns a
changed path, check that every bot finding is fixed or answered and resolved,
and check the refusal patterns that the user's agent instructions record for
the bot. The verdict is **likely approve**, or **likely refuse** with the rule
that fails. Label it a prediction, not the bot's verdict.

Report the PR link, final head, its stop, proof, reviewer outcome, merge
risk, the bot's verdict or forecast, and remaining risks, and that it is
unmerged. With the `hedge` CLI, run `hedge decision report --pr
<owner/repo#n>... --lane <lane key>` with every PR of the lane, put its output
after those lines, and post it once as a comment on the bottom PR; `--lane`
adds the revoke link of each lane secret and the lane's late puts. In a
public repo, check it against the public-repo rule of the user's agent
instructions first. In a Wayfinder lane, the lane rules post it on the ticket
instead. After the user reverses a decision, run the report again and edit
that comment.

End with the user's next word: "ship it" continues this path from the PR
as it stands, to Merge, and "stamp it, ship it" does so on the bot's
approval.
