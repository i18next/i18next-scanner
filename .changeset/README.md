# Changesets

Run `npx --yes --package=@changesets/cli@3.0.3 changeset` with Node.js 24 to describe a user-facing change. Select `i18next-scanner` and the appropriate semver bump, then include the generated Markdown file in your pull request. Changeset tooling runs separately from the scanner’s Node.js compatibility matrix.

After a changeset lands on `master`, `ci-release` opens or updates a version pull request. Merging that pull request publishes the new version to npm and creates its GitHub release.

Before the first release, allow GitHub Actions to create pull requests in the repository settings. In the npm package’s Trusted Publisher settings, configure GitHub Actions for `i18next/i18next-scanner` with workflow filename `ci-release.yml`. The workflow uses OIDC; no npm token is needed.
