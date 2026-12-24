# Changelog

All notable changes to this tool are documented in this file.

## [1.0.26] - 2026-12-23

### JavaScript Minifier

- Meta description now targets minify JS online, modern ES6+ JavaScript, byte and percent size savings, instant copy, and in-browser processing. The guide adds a Common JS Minification Pitfalls table and inline links to the CSS Minifier, Diff Checker, and JSON Formatter.

## [1.0.25] - 2026-12-22

### JavaScript Minifier

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.24] - 2026-12-22

### JavaScript Minifier

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.23] - 2026-12-07

### JavaScript Minifier

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.22] - 2026-11-26

### JavaScript Minifier

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.21] - 2026-11-26

### JavaScript Minifier

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.20] - 2026-11-24

### JavaScript Minifier

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.19] - 2026-11-20

### JavaScript Minifier

- Guide adds the byte sizes and percent saved for the example, minified by this tool, plus how to test the result, how minifying differs from gzip/Brotli and obfuscation, and two FAQs. The meta description now says you can minify or compress JavaScript online in the browser and see the size savings.

## [1.0.18] - 2026-11-02

### JavaScript Minifier

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.17] - 2026-10-26

### JavaScript Minifier

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.16] - 2026-10-21

### JavaScript Minifier

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.15] - 2026-10-21

### JavaScript Minifier

- Record a tool_used analytics event when Minify runs, tagged with trigger and outcome. The JavaScript is not sent.

## [1.0.14] - 2026-10-21

### JavaScript Minifier

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.13] - 2026-10-19

### JS Minifier

- Shared CopyButton update (no user-visible change for this tool).

## [1.0.12] - 2026-10-17

### JS Minifier

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.11] - 2026-10-17

### JavaScript Minifier

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.10] - 2026-10-17

### JavaScript Minifier

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### JavaScript Minifier

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### JavaScript Minifier

- Footer tagline now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### JavaScript Minifier

- Shortened the browser title so it stays within 60 characters.

## [1.0.6] - 2026-10-15

### JavaScript Minifier

- Preserved top-level `var`, `let`, and `const` declarations by default when shortening variable names, preventing window globals and script variables from being mangled into single-letter identifiers. Added programmatic `toplevel` minifier engine option (defaulting to `false`) for configurable whole-program variable mangling via the API.

## [1.0.5] - 2026-09-24

### JavaScript Minifier

- Toggling an option with no input no longer shows an empty-input error; a multi-file drop says which file was loaded; size labels use the shared B/KiB/MB formatter.

## [1.0.4] - 2026-09-23

### JavaScript Minifier

- Use Babel AST parsing and generation to validate JavaScript modules and minify without corrupting comments, strings, regular expressions, or operator boundaries.
- Limit experimental property mangling to statically keyed properties on local object literals; leave API/config objects, method receivers, `this`-dependent objects, objects visible to `eval`/`Function` code and `with` scopes, class members, reflected objects, and dynamic access unchanged.
- Avoid generated names that collide with existing local properties, and preserve ECMAScript Unicode line terminators when removing comments.
- Preserve bindings visible to direct or script-level indirect `eval`, referenced by a `Function` constructor, or inside `with` statements when shortening variable names.
- Require TypeScript and JSX to be transpiled before minification.

## [1.0.3] - 2026-09-21

### JavaScript Minifier

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### JavaScript Minifier

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### JavaScript Minifier

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### JavaScript Minifier

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
