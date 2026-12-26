---
phase: address
mode: afk
rounds: 3
skill: umka:addressing-pr-comments
from: [decide-blocking, qa-failed, approve-merge]
to:
  - phase: review
    when: commits were pushed and the round is below 3
  - phase: qa-plan
    when: commits were pushed, or no QA wave has passed yet
  - phase: approve-merge
    when: nothing was pushed after a passed wave (the checkpoint is already there and waits)
artifact: no open thread on the PR waits for a reply, and every Blocks merge thread still open carries a push-back or names the decision it waits for
budget: 100k
---
# address

An **open thread** is an unresolved review thread on the PR, whoever opened it: a human, this loop's `review`, or another review bot. The opener never changes the handling; the thread's words do. Count them with `gh api graphql` on `reviewThreads(first: 100) { nodes { isResolved } }`.

An open thread **waits for a reply** when its last comment does not start with `**Address round`: no round replied to it, or someone wrote in it after a round's reply. Read the last comment with `comments(last: 1) { nodes { body } }` on each node.

**Input:** the PR URL from the epic's `pr:` note; its open threads that wait for a reply.

**Run:** `/umka:addressing-pr-comments <PR URL>` (a PR that is not on GitHub: read and answer the threads as the repo's tracker doc says under "Pull requests"). Address only the threads that wait for a reply. In a thread that an earlier round replied to, the comments after that reply are the feedback to address. Start every reply in a thread with `**Address round N**`, N from this item's title, so that a later turn can tell the reply from a comment written after it. No human is in the run, so replace the skill's needs-user-input hand-off: such a thread gets a reply that names the decision and a recommended answer, and stays open like a push-back. End the skill's report with the line `Pushed: <n> commits` or `Pushed: nothing`, then every thread still open, one line each, with why it is open: a push-back, a decision it waits for, or an answer without a change.

**Done when:** no open thread waits for a reply, and every **Blocks merge** thread still open carries a push-back or names the decision it waits for.

**Reconcile:** no open thread waits for a reply: done.

**Close out:** commits pushed and this is round 1 or 2: `review round N+1` is laid and `qa plan wave M` is blocked by it too. Round 3 with commits pushed: `qa plan wave M` only. Nothing pushed after a passed wave: nothing new; the `approve merge` checkpoint behind this item is next, and its **Before the brief** rewrites the brief's list of open threads from the PR.
