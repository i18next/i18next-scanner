---
"i18next-scanner": minor
---

Extract JSON v4 cardinal and ordinal plural defaults from translation calls, `<Trans>` `tOptions`, and `parser.set()` when `compatibilityJSON: 'v4'` is enabled. Generate forms for each configured language, including explicit zero forms, without overwriting existing nonempty translations. JSON v3 remains the default.
