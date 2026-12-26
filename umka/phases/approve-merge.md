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
ask: the PR URL, the review rounds run, every thread still open with why it is open (a push-back, a decision it waits for, or an answer without a change), the QA waves passed
---
# approve merge

The human approves the merge. A no: close this checkpoint with the reason and lay `address round N+1` by hand.

**Before the brief:** count the PR's open threads that wait for a reply (`address.md`). Any: the human has nothing to approve yet. Lay `address round N+1` with `bd dep add <this id> <new id>` so this checkpoint waits behind it, and stop with the `waits` result line: `<this id> waits: address round N+1 laid for <count> threads that wait for a reply`. None: the open threads that remain each carry a reply of an `address` round, and the brief shows them.
