---
name: addressing-pr-comments
description: "Fetch reviewer feedback on a GitHub pull request via the gh CLI, address each comment with a code change or a reasoned reply, then respond to and resolve the review threads. Use when the user asks to address, action, respond to, or fix PR review comments, reviewer feedback, or requested changes on a pull request."
---

# Addressing PR review comments

Work through every piece of reviewer feedback on a PR: fix what's right, push back with reasons on what's not, and leave no thread unanswered.

Copy this checklist and track progress:

```
- [ ] 1. Gather all feedback on the PR
- [ ] 2. Triage each thread: fix / push back / needs user input
- [ ] 3. Make the code changes (with tests)
- [ ] 4. Run the project's checks
- [ ] 5. Commit and push
- [ ] 6. Reply to every thread; resolve the fixed ones
- [ ] 7. Report the outcome per thread
```

## 1. Gather feedback

Check out the PR branch if not on it: `gh pr checkout <number>`.

Feedback lives in three places — collect all of them:

- **Review bodies + top-level comments**: `gh pr view <number> --json title,url,reviews,comments`
- **Inline review threads** — REST cannot see resolution state, use GraphQL:

```bash
gh api graphql -F owner='{owner}' -F repo='{repo}' -F pr=<number> -f query='
query($owner:String!, $repo:String!, $pr:Int!) {
  repository(owner:$owner, name:$repo) {
    pullRequest(number:$pr) {
      reviewThreads(first:100) {
        nodes {
          id isResolved isOutdated path line
          comments(first:50) {
            nodes { databaseId author { login } body url }
          }
        }
      }
    }
  }
}' --jq '.data.repository.pullRequest.reviewThreads.nodes | map(select(.isResolved | not))'
```

Keep each thread's `id` (for resolving) and the first comment's `databaseId` (for replying).

## 2. Triage

For each unresolved thread decide one of:

- **Fix** — the reviewer is right; plan a code change.
- **Push back** — you have a concrete, evidence-based reason not to change. Reply with the reasoning; do not resolve.
- **Needs user input** — the comment implies a product/scope decision the code can't answer. Don't guess; collect these for the report.

Never silently skip a comment. Treat `isOutdated: true` threads as still live unless the code shows the concern no longer applies.

## 3–4. Fix and verify

Group related comments into coherent changes. Match the repo's conventions; update or add tests when behaviour changes. Run the project's checks (typecheck, affected test files, full suite once at the end).

## 5. Commit and push

One commit per logical fix (or one commit for small rounds), message stating what review point it addresses. Push to the PR branch.

## 6. Reply and resolve

Reply on each inline thread (target the thread's **first** comment `databaseId`):

```bash
gh api repos/{owner}/{repo}/pulls/<number>/comments/<databaseId>/replies \
  -f body='Fixed in <short-sha>: <one-line summary>'
```

Resolve only threads you actually addressed with a change:

```bash
gh api graphql -f query='
mutation($id:ID!) { resolveReviewThread(input:{threadId:$id}) { thread { isResolved } } }' \
  -f id='<thread_id>'
```

Leave push-back and needs-input threads unresolved — the reviewer closes those. Answer review-body or top-level feedback with a single summary comment: `gh pr comment <number> --body '...'`. Follow any repo conventions for agent-posted comments (e.g. `docs/agents/`).

## 7. Report

End with one line per thread: `path:line — <what the reviewer asked> → fixed in <sha> / pushed back / needs your call`, flagging anything that needs the user's decision.
