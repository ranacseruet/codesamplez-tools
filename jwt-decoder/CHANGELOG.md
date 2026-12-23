# Changelog

All notable changes to this tool are documented in this file.

## [1.0.25] - 2026-12-22

### JWT Decoder & Validator

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.24] - 2026-12-22

### JWT Decoder & Validator

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.23] - 2026-12-07

### JWT Decoder & Validator

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.22] - 2026-11-26

### JWT Decoder & Validator

- The claims guide links to the Unix Timestamp Converter for exp, iat, and nbf. Shared page generator now includes that tool. This decoder's behavior is unchanged.

## [1.0.21] - 2026-11-26

### JWT Decoder & Validator

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.20] - 2026-11-24

### JWT Decoder & Validator

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.19] - 2026-11-10

### JWT Decoder & Validator

- Deeper decode guide: a worked HS256 example with the header, payload, and exp, iat, and nbf dates the panel prints, plus browser, Node.js, and Python decode snippets, standard claims, and three FAQs. Title and description now say you can decode a JWT online. Signature copy matches HS256 shared-secret verification and the RS256 or ES256 warning.

## [1.0.18] - 2026-11-02

### JWT Decoder & Validator

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.17] - 2026-10-27

### JWT Decoder & Validator

- Add a Learn more section with links to related codesamplez.com tutorials. A click sends the tool id and the tutorial path only.

## [1.0.16] - 2026-10-26

### JWT Decoder & Validator

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.15] - 2026-10-21

### JWT Decoder & Validator

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.14] - 2026-10-21

### JWT Decoder & Validator

- Record tool_used analytics events for decode and verify. Tokens and secrets are not sent.

## [1.0.13] - 2026-10-21

### JWT Decoder & Validator

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.12] - 2026-10-17

### JWT Decoder

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.11] - 2026-10-17

### JWT Decoder & Validator

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.10] - 2026-10-17

### JWT Decoder & Validator

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### JWT Decoder & Validator

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### JWT Decoder & Validator

- Footer tagline now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### JWT Decoder & Validator

- Shortened the browser title so it stays within 60 characters.

## [1.0.6] - 2026-10-14

### JWT Decoder & Validator

- Fixed a false "Signature is invalid" report for RS256 and other non-HS256 tokens: the tool cannot verify asymmetric signatures, so it now shows an explanatory warning ("Signature verification is only supported for HS256 (token uses …)") instead of claiming the signature is invalid.
- Added token validity evaluation for the standard `exp`, `nbf`, and `iat` claims: the Validation Result panel now shows whether a token is expired, not yet valid, or currently valid (with human-readable UTC dates) instead of leaving the raw epoch timestamps uninterpreted.

## [1.0.5] - 2026-09-26

### JWT Decoder & Validator

- Shared Base64Codec fix: unpadded URL-safe Base64 (RFC 4648 §5, e.g. JWT segments) is now accepted by validation and decoding instead of being rejected.

## [1.0.4] - 2026-09-24

### JWT Decoder & Validator

- A signature-verification runtime failure is logged once instead of twice; holding Cmd/Ctrl+Enter no longer repeats.

## [1.0.3] - 2026-09-21

### JWT Decoder & Validator

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### JWT Decoder & Validator

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### JWT Decoder & Validator

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### JWT Decoder & Validator

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
