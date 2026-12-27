---
phase: decide-blocking
mode: checkpoint
skill: human
from: [review]
to:
  - phase: address
    when: an open thread on the PR waits for a reply
  - phase: qa-plan
    when: no open thread on the PR waits for a reply
artifact: the checkpoint is closed
ask: the blocking count, the count of open threads that wait for a reply, the blocking bucket one line each, and how to move a finding between buckets
auto-close when: the brief says Blocking none
---
# decide blocking

The human confirms the blocking bucket of review round N before it is addressed. An empty bucket needs no human: the checkpoint auto-closes. `address` is next when an open thread on the PR waits for a reply (`address.md`), else `qa plan`. The brief's line `Threads that wait for a reply: <count>` is the count that decides it: an open thread that carries a reply of an `address` round does not send the unit to `address`.
