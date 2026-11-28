# Changesets

The published package is `i18next-scanner`. Recommend an entry for user-facing fixes or features, dependency changes that affect consumers, and changes to runtime support or published artifacts. Skill, documentation, test, and CI changes that do not affect delivered behavior generally need no entry. Assess the actual effect, not just the files changed.

## PR first

- **Recommendation:** State whether an entry is warranted and why.
- **Draft:** Provide the complete Markdown without writing a file.
- **Create:** Verify the existing PR number and head on GitHub, then check `.changeset/` for an entry covering the same change. With authorization to add the entry, create it on the PR's head branch as `.changeset/i18next-scanner-pr-<number>.md`. Use a `-<slug>` suffix only for a separate logical change in the same PR. Do not rename existing valid entries.

If no PR exists, return a draft. Do not create a placeholder or open a PR just to obtain a number. If opening the PR was independently authorized, open it first and add the entry afterward if requested. File creation does not authorize a commit or push.

## Entry format

```markdown
---
"i18next-scanner": patch
---

Preserve plural default values when a translation key also uses context.
```

Use `patch` for a compatible fix, `minor` for a compatible feature, and `major` for a breaking change. Confirm the intended release line when the impact is unclear. Write for package users; include compatibility or migration details where needed, not test output. Let Changesets generate the version and changelog and consume the entry.
