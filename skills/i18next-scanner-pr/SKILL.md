---
name: i18next-scanner-pr
description: Draft i18next-scanner commit messages, pull request titles and descriptions, and Changesets entries. Use for PR preparation, release-note decisions, and adding a Changeset to an existing PR; not for cutting a release.
---

# i18next-scanner PR workflow

Inspect the actual diff, relevant untracked files, and recent history. For an existing PR, verify its repository, number, base, and head from GitHub and inspect the base-to-head diff. Identify any effect on the published package, scanner output, configuration, or supported runtimes.

Drafting does not authorize edits, commits, pushes, or GitHub writes. Create a Changeset only when requested and the existing PR number and head branch are verified. Do not hand-edit generated release versions or changelog entries.

Read only the routes that apply. Reference paths below are relative to this skill; paths in the references are repository-relative unless noted.

| Task | Read |
| --- | --- |
| Draft a commit subject, PR title, or PR body | [Pull requests](references/pull-requests.md) |
| Decide, draft, or add a Changeset | [Changesets](references/changesets.md) |
| Inspect or troubleshoot release automation or publication | [i18next-scanner-version](../i18next-scanner-version/SKILL.md) |

Describe only observed changes and checks. State migration steps for breaking changes, any unverified behavior, and the PR URL if one was opened or updated with authorization.
