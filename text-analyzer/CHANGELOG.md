# Changelog

All notable changes to this tool are documented in this file.

## [1.0.24] - 2026-12-22

### Text Analyzer

- Dev-only dependency security pin (domutils 4.1.2). Tool behavior is unchanged.

## [1.0.23] - 2026-12-22

### Text Analyzer

- Dev-only dependency security pin (parse5 8.1.1). Tool behavior is unchanged.

## [1.0.22] - 2026-12-21

### Text Analyzer

- Search title and description now lead with analyze text online, word and character counts, keyword density, and readability. The guide intro, worked example, and FAQs cover those metrics, including how multi-word key phrases are counted.

## [1.0.21] - 2026-12-07

### Text Analyzer

- Dev-only dependency security patches (cross-spawn 7.1.2, http-proxy-middleware 4.2.2, ws 8.23.1). Tool behavior is unchanged.

## [1.0.20] - 2026-11-26

### Text Analyzer

- Shared page generator now includes the Unix Timestamp Converter. This tool's behavior is unchanged.

## [1.0.19] - 2026-11-26

### Text Analyzer

- Shared page generator now includes the UUID Generator. This tool's behavior is unchanged.

## [1.0.18] - 2026-11-24

### Text Analyzer

- Build tooling only: replace clean-webpack-plugin with a pre-build clean. Not a user-facing behavior change.

## [1.0.17] - 2026-11-09

### Text Analyzer

- Search title and description now lead with text analysis, keyword frequency, and readability. The guide explains how single-word keywords and key phrases are counted, including stop words and Unicode word breaks, and walks through the built-in sample with the numbers the tool shows.

## [1.0.16] - 2026-11-02

### Text Analyzer

- Dev-dependency pin for follow-redirects. Not a user-facing behavior change.

## [1.0.15] - 2026-10-26

### Text Analyzer

- Dev-dependency pin for body-parser. Not a user-facing behavior change.

## [1.0.14] - 2026-10-21

### Text Analyzer

- Footer Privacy settings link reopens the Google consent message. In the EEA, the UK, and Switzerland, analytics and ads cookies stay off until that choice.

## [1.0.13] - 2026-10-21

### Text Analyzer

- Record a tool_used analytics event when text is analyzed. The text is not sent.

## [1.0.12] - 2026-10-21

### Text Analyzer

- Dev-dependency pin for follow-redirects and launch-editor. Not a user-facing behavior change.

## [1.0.11] - 2026-10-17

### Text Analyzer

- Emit shared analytics events for copy, download, share link, file load, and related-tool clicks. No file names or URLs are sent.

## [1.0.10] - 2026-10-17

### Text Analyzer

- Add contextual cross-links in the article and a compact Related tools row under the workspace.

## [1.0.9] - 2026-10-17

### Text Analyzer

- Site footer links to the privacy policy. This tool's behavior is unchanged.

## [1.0.8] - 2026-10-17

### Text Analyzer

- Analytics and ads on this page load only when it is served on the configured site host.

## [1.0.7] - 2026-10-17

### Text Analyzer

- Privacy section now says tool input is processed in the browser and is not uploaded, and that the site uses Google Analytics and Google AdSense cookies.
- Footer tagline now says tool input is processed locally and is not uploaded.

## [1.0.6] - 2026-10-17

### Text Analyzer

- Shortened the browser title so it stays within 60 characters.

## [1.0.5] - 2026-10-14

### Text Analyzer

- Sentence counting no longer breaks sentences at common abbreviations (`Dr.`, `Mr.`, `Prof.`, `e.g.`, `i.e.`, `vs.`, `etc.`, `U.S.`, `D.C.`, `p.m.`, spaced initials), so Flesch Reading Ease and Flesch-Kincaid grade levels are no longer distorted by inflated sentence counts. Punctuation-only input (`...`) now reports 0 sentences instead of 1.
- Word counting now segments Chinese, Japanese, Thai, and other space-less scripts via `Intl.Segmenter`, fixing a whole paragraph being reported as one word; average word length and keyword detection are script-aware for non-Latin text. Mixed-script input containing those scripts is segmented as a whole, so hyphenated English compounds inside it count as their parts.

## [1.0.4] - 2026-09-24

### Text Analyzer

- Flesch Reading Ease is shown unclamped, so very dense text scores below 0 instead of a flat 0.00; a multi-file drop says which file was loaded.

## [1.0.3] - 2026-09-21

### Text Analyzer

- Fixed notification toasts: overlapping shows no longer cut each other short; warning/success/default types render their proper colors; toasts now appear top-right beneath the fixed app bar.

## [1.0.2] - 2026-09-21

### Text Analyzer

- The tool's release version (v1.0.2) is now displayed directly under the tool workspace so users can report it in support tickets.

## [1.0.1] - 2026-09-20

### Text Analyzer

- Per-tool versioning rollout: every built tool page now stamps <meta name="tool-version"> and the build commit, and the site publishes versions.json for regression triage.

## [1.0.0] - 2026-09-20

### Text Analyzer

- Initial tracked release. Earlier history predates per-tool versioning; see the repository CHANGELOG.md and git history.
