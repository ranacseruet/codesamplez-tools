# Changelog

All notable changes to this tool are documented in this file.

## [1.0.28] - 2026-12-23

### Base64 Converter

- Decode-first H1, CTR meta description, one-click decode samples, clearer decode recovery, and inline guide links to JSON Formatter, JWT Decoder, and Text Analyzer. The `/base64-converter/` URL is unchanged.

## [1.0.27] - 2026-12-22

### Base64 Converter

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.26] - 2026-12-22

### Base64 Converter

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.25] - 2026-12-07

### Base64 Converter

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.24] - 2026-11-26

### Base64 Converter

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.23] - 2026-11-26

### Base64 Converter

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.22] - 2026-11-24

### Base64 Converter

- Guide adds a worked encode and decode example, including UTF-8, plus JavaScript, Python, and command-line snippets, a Base64 versus Base64URL section, an image data URI section, and four decode-intent FAQs. The browser title and meta description now lead with decode and encode.

## [1.0.21] - 2026-11-24

### Base64 Converter

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.20] - 2026-11-02

### Base64 Converter

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.19] - 2026-10-27

### Base64 Converter

- Add a Learn more section linking to the Base64 explained tutorial, and point the existing guide link at that canonical URL. A click sends the tool id and the tutorial path only.

## [1.0.18] - 2026-10-26

### Base64 Converter

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.17] - 2026-10-21

### Base64 Converter

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.16] - 2026-10-21

### Base64 Converter

- Accept converter format, JWT algorithm, and image export format names on shared tool_used events. This tool's actions are unchanged.

## [1.0.15] - 2026-10-21

### Base64 Converter

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.14] - 2026-10-19

### Base64 Converter

- Shared CopyButton update (no user-visible change for this tool).

## [1.0.13] - 2026-10-17

### Base64 Converter

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.12] - 2026-10-17

### Base64 Converter

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.11] - 2026-10-17

### Base64 Converter

- Records a tool_used analytics event for Encode and Decode, tagged with trigger and outcome. The input text is not sent.

## [1.0.10] - 2026-10-17

### Base64 Converter

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.9] - 2026-10-17

### Base64 Converter

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.8] - 2026-10-17

### Base64 Converter

- Footer tagline now says tool input is processed locally and is not uploaded.
- README privacy note now says tool input is processed locally and is not uploaded.

## [1.0.7] - 2026-10-17

### Base64 Converter

- Reworded the browser title to "Base64 Converter – Encode & Decode Online | CodeSamplez" so the primary keyword stays first, still within 60 characters.

## [1.0.6] - 2026-10-17

### Base64 Converter

- Shortened the browser title so it stays within 60 characters.

## [1.0.5] - 2026-09-26

### Base64 Converter

- Unpadded URL-safe Base64 (RFC 4648 §5 — no trailing `=`, as in JWT payloads) is now accepted: decode mode decodes it and auto mode decodes it instead of re-encoding it as if it were plain text. The codec's normalization now restores the omitted padding for every consumer (validation, decoding, preview, download).

## [1.0.4] - 2026-09-24

### Base64 Converter

- Uploads and drops are capped at 25 MB with a clear error; a multi-file drop warns that only the first file was encoded; decoded text downloads as text/plain; file sizes use the shared B/KiB/MB formatter.

## [1.0.3] - 2026-09-21

### Base64 Converter

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### Base64 Converter

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### Base64 Converter

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### Base64 Converter

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
