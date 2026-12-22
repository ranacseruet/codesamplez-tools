# Changelog

All notable changes to this tool are documented in this file.

## [1.0.31] - 2026-12-23

### JSON Formatter

- Guide adds a Beautify, Indent and Minify worked example, a Common JSON Errors table that says which errors Auto fix repairs, and links to JSON Editor and Diff Checker.

## [1.0.30] - 2026-12-22

### JSON Formatter

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.29] - 2026-12-22

### JSON Formatter

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.28] - 2026-12-07

### JSON Formatter

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.27] - 2026-11-26

### JSON Formatter

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.26] - 2026-11-26

### JSON Formatter

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.25] - 2026-11-24

### JSON Formatter

- Title and description now say this page validates JSON. Add a Validate JSON online section whose example is the formatter's own error line, column, and repaired output.

## [1.0.24] - 2026-11-24

### JSON Formatter

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.23] - 2026-11-02

### JSON Formatter

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.22] - 2026-10-27

### JSON Formatter

- Add a Learn more section with links to related codesamplez.com tutorials. A click sends the tool id and the tutorial path only.

## [1.0.21] - 2026-10-26

### JSON Formatter

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.20] - 2026-10-21

### JSON Formatter

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.19] - 2026-10-21

### JSON Formatter

- Accept converter format, JWT algorithm, and image export format names on shared tool_used events. This tool's actions are unchanged.

## [1.0.18] - 2026-10-21

### JSON Formatter

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.17] - 2026-10-17

### JSON Formatter

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.16] - 2026-10-17

### JSON Formatter

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.15] - 2026-10-17

### JSON Formatter

- Shortened the meta description so it stays within search-result snippet limits while keeping JSON formatting and schema validation upfront.

## [1.0.14] - 2026-10-17

### JSON Formatter

- Records a tool_used analytics event for Format, Minify, and Validate after the JSON is parsed, tagged with trigger and outcome. The JSON and schema text are not sent.

## [1.0.13] - 2026-10-17

### JSON Formatter

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.12] - 2026-10-17

### JSON Formatter

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.11] - 2026-10-17

### JSON Formatter

- Footer tagline now says tool input is processed locally and is not uploaded.
- Safety FAQ and feature list now say JSON input is processed locally and is not uploaded.

## [1.0.10] - 2026-10-17

### JSON Formatter

- Reworded the browser title to "JSON Formatter & Beautifier Online | CodeSamplez" so the primary keyword stays first, still within 60 characters.

## [1.0.9] - 2026-10-17

### JSON Formatter

- Shortened the browser title so it stays within 60 characters.

## [1.0.8] - 2026-10-15

### JSON Formatter

- Fix quadratic tree view indentation and auto-fix handling of quotes and hyphenated keys

## [1.0.7] - 2026-10-05

### JSON Formatter

- Updated the bundled fast-uri (used by the schema validator's Ajv) to 3.1.8 to pick up a host-normalization security fix; no change to formatting or schema validation behavior.

## [1.0.6] - 2026-09-24

### JSON Formatter

- Error-path stats describe the input that failed, not a later edit; Formatted Size no longer resets to 0 B when formatting right after typing; a schema passing under the Draft 7 fallback warns about Draft 2020-12 keywords it ignored; a multi-file drop says which file was loaded; size labels use the shared formatter.

## [1.0.5] - 2026-09-23

### JSON Formatter

- Preserve valid JSON strings during auto-fix.

## [1.0.4] - 2026-09-21

### JSON Formatter

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.3] - 2026-09-21

### JSON Formatter

- Fixed: a formatting run superseded by a newer one (e.g. an indent change while a large worker format is in flight) no longer paints a transient 'Invalid JSON' error over the newer run's output or disables its Copy/Download/Expand/Collapse controls until the newer run completes.

## [1.0.2] - 2026-09-21

### JSON Formatter

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### JSON Formatter

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### JSON Formatter

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.