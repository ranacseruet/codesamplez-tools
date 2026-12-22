# Changelog

All notable changes to this tool are documented in this file.

## [1.0.26] - 2026-12-22

### Data Format Converter

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.25] - 2026-12-22

### Data Format Converter

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.24] - 2026-12-15

### Data Format Converter

- Page title, description, and guide copy now name JSON, XML, YAML, and Java .properties conversion. The properties note matches the dotted-key flattening the converter already does. Conversion behavior is unchanged.

## [1.0.23] - 2026-12-07

### Data Format Converter

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.22] - 2026-11-26

### Data Format Converter

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.21] - 2026-11-26

### Data Format Converter

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.20] - 2026-11-24

### Data Format Converter

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.19] - 2026-11-02

### Data Format Converter

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.18] - 2026-10-27

### Data Format Converter

- Add a Learn more section with links to related codesamplez.com tutorials. A click sends the tool id and the tutorial path only.

## [1.0.17] - 2026-10-26

### Data Format Converter

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.16] - 2026-10-21

### Data Format Converter

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.15] - 2026-10-21

### Data Format Converter

- Record a tool_used analytics event when a conversion runs, with from and to format names only. Document text is not sent.

## [1.0.14] - 2026-10-21

### Data Format Converter

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.13] - 2026-10-19

### Data Format Converter

- Shared CopyButton update (no user-visible change for this tool).

## [1.0.12] - 2026-10-17

### Data Format Converter

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.11] - 2026-10-17

### Data Format Converter

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.10] - 2026-10-17

### Data Format Converter

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### Data Format Converter

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### Data Format Converter

- Privacy section now says tool input is processed in the browser and is not uploaded, and that the site uses Google Analytics and Google AdSense cookies.
- Security FAQ now says converter input is processed in the browser and is not uploaded, and that the site uses Google Analytics and Google AdSense cookies.
- Footer tagline now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### Data Format Converter

- Shortened the browser title so it stays within 60 characters.

## [1.0.6] - 2026-09-26

### Data Format Converter

- XML attributes no longer gain a stray `_` on XML→JSON→XML round-trips (builder prefix now matches the parsers' `@_`).
- Converting nested objects/arrays to properties flattens them with dot-separated paths (`db.host=localhost`, `items.0=a`) instead of destroying values as `[object Object]`; `null` values render as empty.
- Auto-detection no longer misreads a properties file as YAML just because a value contains `: ` (e.g. `greeting=Hello: World`), nor a YAML file as properties just because of environment-list lines (`- NODE_ENV=production`); comment lines are ignored during detection. Root-level arrays flatten without a leading dot (`0=apple`, not `.0=apple`).

## [1.0.5] - 2026-09-24

### Data Format Converter

- A multi-file drop says which file was loaded and how many were ignored.

## [1.0.4] - 2026-09-24

### Data Format Converter

- Round-trip carriage returns and form-feeds, and decode Java Unicode escapes in properties files.

## [1.0.3] - 2026-09-21

### Data Format Converter

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### Data Format Converter

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### Data Format Converter

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### Data Format Converter

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
