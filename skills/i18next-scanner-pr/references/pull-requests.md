# Pull requests

1. Check `git status --short`, the relevant diff, and recent commit subjects. Inspect relevant untracked files separately; `git diff HEAD` does not include them.
2. Confirm the repository and head and base branches from the request or PR metadata. Do not guess an unconfirmed target. Keep unrelated edits out of the PR.
3. Match recent title and commit style. Prefer an imperative, behavior-focused subject; use a conventional prefix when it fits, for example `fix(parser): preserve contextual plural defaults`. Do not add a `(#123)` suffix to a PR title or ordinary commit; GitHub can add it at squash merge.
4. In the PR body, include **Summary** and **Testing**. Explain what changed and why, and give the checks and results actually observed. Add **Migration** for a breaking API, configuration, resource format, or runtime change. Use a closing reference only for a verified issue that the change resolves.
5. Assess the need for a release note using [Changesets](changesets.md) when the PR affects users or what is shipped. If PR creation or updates were not requested, return the draft only.
