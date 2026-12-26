---
phase: approve-merge
mode: checkpoint
skill: human
from: [qa-run, address]
to:
  - phase: merge
  - phase: address
    when: an open thread on the PR waits for a reply before the brief
artifact: the checkpoint is closed
ask: the PR URL, the review rounds run, every thread still open with why it is open (a push-back, a decision it waits for, or an answer without a change), the QA waves passed, and the two lines on a comment written after the brief
---
# approve merge

The human approves the merge. A no: close this checkpoint with the reason and lay `address round N+1` by hand.

The threads are counted once, before the brief. `merge` reads no threads, so a comment written in a thread after the brief does not send the unit to `address`. The brief says so with the lines `The merge does not wait for a comment written in a thread after this brief.` and `To have such a comment addressed, answer no and lay address round N+1.`

**Before the brief:** count the PR's open threads that wait for a reply (`address.md`). Any: the human has nothing to approve yet. Lay `address round N+1` with `bd dep add <this id> <new id>` so this checkpoint waits behind it, and stop with the `waits` result line: `<this id> waits: address round N+1 laid for <count> threads that wait for a reply`. None: the open threads that remain each carry a reply of an `address` round. `qa-run` wrote this item's description when it laid the checkpoint, and an `address` round after that can leave another thread open. So read the open threads on the PR now and rewrite their list in the description (`bd update <this id> -d`), one line each with why it is open as its `address` reply says, before the brief is posted.
