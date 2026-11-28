# Changesets

For a user-facing change, open the pull request first. Then add `.changeset/i18next-scanner-pr-<number>.md` to its branch with the published package name, the appropriate semver bump, and a short release note. See the [Changesets workflow](../skills/i18next-scanner-pr/references/changesets.md) for the entry format and naming rules. Changeset tooling runs separately from the scanner’s Node.js compatibility matrix.

After a changeset lands on `master`, `ci-release` opens or updates a version pull request. Merging that pull request publishes the new version to npm and creates its GitHub release.

Before the first release, allow GitHub Actions to create pull requests in the repository settings. In the npm package’s Trusted Publisher settings, configure GitHub Actions for `i18next/i18next-scanner` with workflow filename `ci-release.yml`. The workflow uses OIDC; no npm token is needed.
