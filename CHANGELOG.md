# i18next-scanner

## 4.8.0

### Minor Changes

- 3fa3702: Extract JSON v4 cardinal and ordinal plural defaults from translation calls, `<Trans>` `tOptions`, and `parser.set()` when `compatibilityJSON: 'v4'` is enabled. Generate forms for each configured language, including explicit zero forms, without overwriting existing nonempty translations. JSON v3 remains the default.

## 4.7.0

### Minor Changes

- 4003071: Preserve static formatter strings, including built-in formatter options and custom formatter chains, when extracting `<Trans>` interpolation into translation values and generated fallback keys.
