---
name: i18next-scanner-version
description: Inspect and maintain i18next-scanner versioning and npm releases. Use for release PRs, Changesets automation, publishing configuration, or verifying a released version; not for drafting feature PRs or release notes.
---

# i18next-scanner version and release workflow

Read `.changeset/config.json`, `.changeset/README.md`, the scripts and engines in `package.json`, and `.github/workflows/ci-release.yml` at the relevant ref. Check `baseBranch`, actual workflow triggers, and the repository and ref guard independently. Paths are repository-relative. To draft a Changeset or ordinary PR, use the [PR skill](../i18next-scanner-pr/SKILL.md) instead.

- With pending release entries, `ci-release` runs `npm run ci-version` and opens or updates a version PR. Check the generated package version, `CHANGELOG.md`, and consumed entries against the release plan. Unrelated changes do not belong in the version PR.
- With no pending entries, a qualifying run attempts `npm run ci-publish` for unpublished versions. This normally follows a version PR merge, but an ordinary push can reach the same path. Check the npm Trusted Publisher and GitHub PR-creation prerequisites documented in `.changeset/README.md`.
- For local release-gate verification, use `npm run prepublishOnly`; for versioning verification, run `npm run ci-version` in a disposable checkout. Never run a publish command to verify the workflow. To confirm publication, check the exact version in npm, the remote tag, and the GitHub release separately; a green workflow alone is not proof.
- If a version PR is missing, inspect pending entries, the run trigger, ref guard, and permissions. For a publication failure, inspect the job logs, release gate, and OIDC setup. If a bump is wrong, inspect its source entries; do not hand-edit generated versions, changelogs, or tags.

A release, publish, tag, merge, push, workflow dispatch, permission change, or other external write requires authorization for that exact action. Report observed results separately for local verification, the version PR, and publication.
