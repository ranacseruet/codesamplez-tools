# Changelog

All notable changes to this tool are documented in this file.

## [1.0.25] - 2026-12-22

### CSS Minifier

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.24] - 2026-12-22

### CSS Minifier

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.23] - 2026-12-07

### CSS Minifier

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.22] - 2026-11-26

### CSS Minifier

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.21] - 2026-11-26

### CSS Minifier

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.20] - 2026-11-24

### CSS Minifier

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.19] - 2026-11-19

### CSS Minifier

- Guide adds a before-and-after stylesheet minified by this tool, with the byte sizes and percent saved, plus how to test the result and three FAQs. The meta description now says you can minify CSS online in the browser and see the size savings.

## [1.0.18] - 2026-11-02

### CSS Minifier

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.17] - 2026-10-26

### CSS Minifier

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.16] - 2026-10-21

### CSS Minifier

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.15] - 2026-10-21

### CSS Minifier

- Record a tool_used analytics event when Minify runs, tagged with trigger and outcome. The CSS is not sent.

## [1.0.14] - 2026-10-21

### CSS Minifier

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.13] - 2026-10-19

### CSS Minifier

- Shared CopyButton update (no user-visible change for this tool).

## [1.0.12] - 2026-10-17

### CSS Minifier

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.11] - 2026-10-17

### CSS Minifier

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.10] - 2026-10-17

### CSS Minifier

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### CSS Minifier

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### CSS Minifier

- Footer tagline now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### CSS Minifier

- Shortened the browser title so it stays within 60 characters.

## [1.0.6] - 2026-09-26

### CSS Minifier

- calc()/min()/max()/clamp() math expressions are masked during whitespace stripping, so `calc(100% + 20px)` no longer becomes the invalid `calc(100%+20px)` that browsers drop.
- Named-color shortening no longer rewrites `green` to `#0f0` (which is lime); the keyword stays, which is both color-correct and byte-shortest.
- The selector-combining pass now walks rules in document order and recurses into nested at-rule blocks, so @supports/@keyframes/@layer/@container are no longer severed into orphan braces, @media overrides no longer get hoisted above the base rules they override (cascade inversion), and statement at-rules such as @import/@charset/@font-face are preserved instead of being silently dropped.
- Whitespace inside multiline math expressions is normalized to single spaces (newlines and indentation stripped) while the mandatory spaces around `+`/`-` stay intact.
- Rule scanning no longer skips rules after the second one in a sequence (orphan `}` corruption); @font-face/@page declaration bodies get the same declaration cleaning as normal rules.

## [1.0.5] - 2026-09-24

### CSS Minifier

- One minification pipeline (minifyCSS) backs the UI; CSS validation no longer adds and removes a style element in the page; a multi-file drop says which file was loaded; size labels use the shared B/KiB/MB formatter.

## [1.0.4] - 2026-09-24

### CSS Minifier

- Preserve quoted strings throughout CSS minification.

## [1.0.3] - 2026-09-21

### CSS Minifier

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### CSS Minifier

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### CSS Minifier

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### CSS Minifier

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
