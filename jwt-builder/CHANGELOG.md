# Changelog

All notable changes to this tool are documented in this file.

## [1.0.27] - 2026-12-22

### JWT Builder

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.26] - 2026-12-22

### JWT Builder

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.25] - 2026-12-14

### JWT Builder

- Page title, description, and guide copy now describe this page as a JWT token generator and explain the built-in HS256 secret generator. Signing behavior is unchanged.

## [1.0.24] - 2026-12-07

### JWT Builder

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.23] - 2026-11-26

### JWT Builder

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.22] - 2026-11-26

### JWT Builder

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.21] - 2026-11-24

### JWT Builder

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.20] - 2026-11-02

### JWT Builder

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.19] - 2026-10-29

### JWT Builder

- Added a worked HS256 example, matching code snippets, claim and algorithm guidance, and FAQs for creating a JWT online.

## [1.0.18] - 2026-10-27

### JWT Builder

- Add a Learn more section with links to related codesamplez.com tutorials. A click sends the tool id and the tutorial path only.

## [1.0.17] - 2026-10-26

### JWT Builder

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.16] - 2026-10-21

### JWT Builder

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.15] - 2026-10-21

### JWT Builder

- Record a tool_used analytics event when a token is generated, with the signing algorithm only. Claims and keys are not sent.

## [1.0.14] - 2026-10-21

### JWT Builder

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.13] - 2026-10-19

### JWT Builder

- Copying the signing key no longer emits copy_output analytics (input, not tool output).

## [1.0.12] - 2026-10-17

### JWT Builder

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.11] - 2026-10-17

### JWT Builder

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.10] - 2026-10-17

### JWT Builder

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### JWT Builder

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### JWT Builder

- Footer tagline now says tool input is processed locally and is not uploaded.
- Intro now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### JWT Builder

- Shortened the browser title so it stays within 60 characters.

## [1.0.6] - 2026-10-14

### JWT Builder

- Custom claim values are now parsed as JSON on every entry, so booleans (`true`/`false`), numbers, arrays, and objects keep their native types instead of being coerced to strings. Numeric literals whose exact value cannot be represented as a JavaScript number — in any notation (e.g. `9007199254740993`, `9007199254740993.0`, `9.007199254740993e15`) — keep their exact string form to avoid silent precision loss.
- `iss` and `exp` are no longer mandatory, per RFC 7519 §4.1: every registered claim is optional. Empty claims are omitted from the payload, and leaving `exp` empty builds a non-expiring token.
- RS256 signing now accepts PKCS#1 RSA private keys (`-----BEGIN RSA PRIVATE KEY-----`, the default `openssl genrsa` output) by converting them to PKCS#8 in the browser; PKCS#8 keys remain supported as before.

## [1.0.5] - 2026-09-26

### JWT Builder

- Shared Base64Codec fix: unpadded URL-safe Base64 (RFC 4648 §5, e.g. JWT segments) is now accepted by validation and decoding instead of being rejected.

## [1.0.4] - 2026-09-24

### JWT Builder

- Time claims reject short integers such as a bare year instead of reading them as 1970 timestamps; holding Cmd/Ctrl+Enter no longer repeats.

## [1.0.3] - 2026-09-21

### JWT Builder

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### JWT Builder

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### JWT Builder

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### JWT Builder

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
