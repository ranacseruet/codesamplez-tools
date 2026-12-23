/** @jest-environment node */

const {
    createArticleAfterAppNode,
    resolveContentExport,
    getPrerenderConfig,
    getPrerenderToolNames,
    renderRelatedToolsCompactPrerenderMarkup,
    renderRelatedToolsPrerenderMarkup,
    renderToolAfterAppPrerenderMarkup,
    renderToolBeforeAppPrerenderMarkup,
    renderToolPrerenderMarkup
} = require('./prerender-tool.js');
const { SITE_BASE_URL, buildSiteAssetUri, buildSiteHref } = require('../common/siteBaseUrl');
const { JWT_BEST_PRACTICES, JWT_CRASH_COURSE } = require('../common/tool-article/tutorial-links');

describe('generic tool prerender helpers', () => {
    // Registry-wide invariant. The per-tool tests below are hand-written, so a
    // newly registered tool has none — it would ship with no intro/article/FAQ
    // copy and fully green CI. This also catches a misspelled content export:
    // preact-render-to-string renders `h(undefined)` as literal
    // `<undefined></undefined>` rather than throwing.
    it.each(getPrerenderToolNames())('renders non-empty after-app article markup for %s', (toolName) => {
        const afterMarkup = renderToolAfterAppPrerenderMarkup(toolName);

        expect(afterMarkup.length).toBeGreaterThan(0);
        expect(afterMarkup).toContain('c-tool-article');
        expect(afterMarkup).not.toContain('<undefined>');
    });

    it('contains data-format-converter in prerender registry', () => {
        const toolNames = getPrerenderToolNames();
        expect(toolNames).toContain('data-format-converter');

        const config = getPrerenderConfig('data-format-converter');
        expect(config).not.toBeNull();
        expect(typeof config.createAppNode).toBe('function');
    });

    it('returns null for tools without prerender config', () => {
        expect(getPrerenderConfig('non-existent-tool')).toBeNull();
    });

    it('renders converter app markup to string for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('data-format-converter');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('data-format-converter');

        expect(appMarkup).toContain('id="inputText"');
        expect(appMarkup).toContain('id="outputText"');
        expect(appMarkup).toMatch(/class="[^"]*\btool-container\b[^"]*"/);
        // Interactive control label, not article copy — stays in the app markup.
        expect(appMarkup).toContain('Convert Data');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('The Online Data Format Converter Tool is a web-based utility that converts between JSON, XML, Properties and YAML data formats.');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('The Online Data Format Converter Tool is a web-based utility that converts between JSON, XML, Properties and YAML data formats.');
        expect(afterMarkup).toContain('Data Format Converter Usage Example');
        expect(afterMarkup).toContain('Data Format Converter FAQs');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
    });

    it('throws when attempting to render a tool without prerender config', () => {
        expect(() => renderToolPrerenderMarkup('non-existent-tool'))
            .toThrow('No prerender config found for tool: non-existent-tool');
    });

    it('renders base64-converter app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('base64-converter-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('base64-converter-tool');

        expect(appMarkup).toContain('id="base64converter-mode"');
        expect(appMarkup).toContain('id="base64converter-input"');
        expect(appMarkup).toContain('id="base64converter-convert"');
        expect(appMarkup).toContain('id="base64converter-image-preview"');
        expect(appMarkup).toContain('id="base64converter-swap"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('Decode Base64 instantly in your browser, including UTF-8 and Unicode text and Base64URL');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('Decode Base64 instantly in your browser, including UTF-8 and Unicode text and Base64URL');
        expect(appMarkup).toContain('c-workbench c-workbench--two-col');
        expect(appMarkup).toContain('base64converter-preset-utf8');
        expect(afterMarkup).toContain('What is Base64 encoding and why use it?');
        expect(afterMarkup).toContain('Worked Example: Encode and Decode');
        expect(afterMarkup).toContain('Decode or Encode Base64 in Code');
        expect(afterMarkup).toContain('Base64 vs Base64URL');
        expect(afterMarkup).toContain('Image to Base64 and Data URIs');
        expect(afterMarkup).toContain('How do I decode Base64 online?');
        expect(afterMarkup).toContain('Base64 Converter FAQs (Frequently Asked Questions)');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders json-formatter app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('json-formatter-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('json-formatter-tool');

        expect(appMarkup).toContain('id="formatJsonBtn"');
        expect(appMarkup).toContain('id="jsonErrorStatus"');
        expect(appMarkup).toContain('id="treeView"');
        expect(appMarkup).toContain('class="jsonf-schema-disclosure"');
        expect(appMarkup).toContain('id="jsonSchemaInput"');
        expect(appMarkup).toContain('id="jsonSchemaDraft"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('A JSON formatter is a tool that takes raw or minified JSON and rewrites it with indentation');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('A JSON formatter is a tool that takes raw or minified JSON and rewrites it with indentation');
        expect(afterMarkup).toContain('Why Use A JSON Formatter Tool?');
        expect(afterMarkup).toContain('Validate JSON online');
        expect(afterMarkup).toContain('Expected double-quoted property name in JSON at position 19 (line 3 column 1)');
        expect(afterMarkup).toContain('Go to error (line 3, col 1)');
        expect(afterMarkup).toContain('How do I check if JSON is valid?');
        expect(afterMarkup).toContain('JSON Formatter FAQs');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders json-editor app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('json-editor-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('json-editor-tool');

        expect(appMarkup).toContain('id="json-editor-import-input"');
        expect(appMarkup).toContain('id="json-editor-preview"');
        expect(appMarkup).toContain('Visual builder');
        // Article content is prerendered outside the app root, so the
        // hydrated bundle contains only the interactive editor surface.
        expect(afterMarkup).toContain('Use this free online JSON editor to build and edit JSON objects and arrays.');
        expect(appMarkup).not.toContain('Use this free online JSON editor to build and edit JSON objects and arrays.');
        expect(afterMarkup).toContain('How to Build JSON (Step-by-Step)');
        expect(afterMarkup).toContain('JSON Editor FAQs');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
    });

    it('renders js-minifier app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('js-minifier-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('js-minifier-tool');

        expect(appMarkup).toContain('id="js-minifier-minify-btn"');
        expect(appMarkup).toContain('id="js-minifier-input"');
        expect(appMarkup).toContain('id="js-minifier-remove-comments"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('Minify your JavaScript code online to dramatically reduce file size and improve web performance.');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('Minify your JavaScript code online to dramatically reduce file size and improve web performance.');
        expect(afterMarkup).toContain('Why Minify JavaScript?');
        expect(afterMarkup).toContain('JavaScript Minification Example');
        expect(afterMarkup).toContain('How to Test Your Minified JavaScript');
        expect(afterMarkup).toContain('Minify vs. Compress (gzip/Brotli) vs. Obfuscate');
        expect(afterMarkup).toContain('Is minifying JavaScript the same as gzip compression?');
        expect(afterMarkup).toContain('Can I use this as a general code minifier for CSS or JSON?');
        expect(afterMarkup).toContain('412 B');
        expect(afterMarkup).toContain('179 B');
        expect(afterMarkup).toContain('56.55%');
        expect(appMarkup).not.toContain('How to Test Your Minified JavaScript');
        expect(afterMarkup).toContain('JavaScript Minifier FAQs');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders jwt-decoder app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('jwt-decoder-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('jwt-decoder-tool');

        expect(appMarkup).toContain('id="jwtInputToken"');
        expect(appMarkup).toContain('id="jwt-decoder-validate-btn"');
        expect(appMarkup).toContain('id="jwtSignatureStatus"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('This free online JWT Decoder lets you paste any JSON Web Token to instantly see its header and payload');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('This free online JWT Decoder lets you paste any JSON Web Token to instantly see its header and payload');
        expect(afterMarkup).toContain('What is a JSON Web Token (JWT)?');
        expect(afterMarkup).toContain('Worked Example: Decode an HS256 Token');
        expect(afterMarkup).toContain('Decode a JWT in Code');
        expect(afterMarkup).toContain('Standard Claims, Time Fields, and Base64URL');
        expect(afterMarkup).toContain('Is it safe to paste my JWT here?');
        expect(afterMarkup).toContain('Why does my token decode but fail verification?');
        expect(afterMarkup).toContain('How do I decode a JWT without a library?');
        expect(afterMarkup).toContain('Mon, 15 Jul 2030 12:00:00 GMT');
        expect(afterMarkup).toContain('Signature verification is only supported for HS256 (token uses RS256).');
        expect(afterMarkup).toContain('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE5MTAzNDcyMDA');
        expect(afterMarkup).toContain('JWT Decoder FAQs (Frequently Asked Questions)');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain(`href="${buildSiteHref('/jwt-builder/')}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders jwt-builder app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('jwt-builder-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('jwt-builder-tool');

        expect(appMarkup).toContain('id="jwtForm"');
        expect(appMarkup).toContain('id="buildJwtBtn"');
        expect(appMarkup).toContain('id="customClaims"');
        expect(appMarkup).toContain('id="jwt-algorithm"');
        expect(appMarkup).toContain('value="HS256"');
        expect(appMarkup).toContain('value="RS256"');
        expect(appMarkup).toContain('id="jwt-builder-hs256-key-panel"');
        expect(appMarkup).toContain('id="jwt-builder-rs256-key-panel"');
        expect(appMarkup).toContain('id="rsa-private-key"');
        expect(appMarkup).toContain('aria-describedby="jwt-builder-rs256-key-help jwt-builder-error-status"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        const introCopy = 'JWT Generator is a free JWT token generator that runs in your browser.';
        expect(afterMarkup).toContain(introCopy);
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain(introCopy);
        expect(afterMarkup).toContain('What is a JWT Generator?');
        expect(afterMarkup).toContain('JWT Secret Generator');
        expect(afterMarkup).toContain('How does the JWT secret generator work?');
        expect(afterMarkup).toContain('Worked Example: A Signed JSON Web Token');
        expect(afterMarkup).toContain('Generate a JWT in Code');
        expect(afterMarkup).toContain('Choosing Claims, Expiry, and a Signing Algorithm');
        expect(afterMarkup).toContain('How do I create a JWT token online?');
        expect(afterMarkup).toContain('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.');
        expect(afterMarkup).toContain('your-jwt-secret-key');
        expect(afterMarkup).toContain(`href="${JWT_CRASH_COURSE.href}"`);
        expect(afterMarkup).toContain(`href="${JWT_BEST_PRACTICES.href}"`);
        expect(afterMarkup).toContain('JWT Generator FAQs (Frequently Asked Questions)');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain(`href="${buildSiteHref('/jwt-decoder/')}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders diff-checker app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('diff-checker-tool');
        const beforeMarkup = renderToolBeforeAppPrerenderMarkup('diff-checker-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('diff-checker-tool');

        expect(appMarkup).toContain('id="text1"');
        expect(appMarkup).toContain('id="text2"');
        expect(appMarkup).toContain('id="compare-button"');
        expect(appMarkup).toContain('id="download-patch-button"');
        expect(appMarkup).toContain('Download .patch');
        expect(appMarkup).toContain('id="diff-result"');
        // Tool-first ordering: the intro no longer renders above the tool; it now
        // renders after the tool, ahead of the guide article, within afterMarkup.
        expect(beforeMarkup).toBe('');
        const introCopy = 'The Diff Checker Tool is a lightweight, web-based utility designed to compare two blocks of text';
        expect(afterMarkup).toContain(introCopy);
        expect(afterMarkup).toContain('Compare Code Online: How to Find Differences Between Two Files');
        expect(afterMarkup).toContain('Diff Checker Tool Features:');
        expect(afterMarkup).toContain('Unified patch export');
        expect(afterMarkup.indexOf(introCopy)).toBeLessThan(afterMarkup.indexOf('Diff Checker Tool Features:'));
        expect(afterMarkup).toContain('Diff Checker FAQs');
        expect(afterMarkup).toContain('Example diff checker result output:');
        expect(afterMarkup).toContain(`src="${buildSiteAssetUri('/diff-checker/images/diff-result-view-example.webp')}"`);
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders css-minifier app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('css-minifier-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('css-minifier-tool');

        expect(appMarkup).toContain('id="css-minifier-input"');
        expect(appMarkup).toContain('id="css-minifier-output"');
        expect(appMarkup).toContain('id="minify-btn"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('CSS Minification is the process of removing unnecessary characters such as spaces, line breaks, and comments from CSS code.');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('CSS Minification is the process of removing unnecessary characters such as spaces, line breaks, and comments from CSS code.');
        expect(afterMarkup).toContain('What is a CSS Minifier?');
        expect(afterMarkup).toContain('CSS Minifier FAQs');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain(`href="${buildSiteHref('/js-minifier/')}"`);
    });

    it('renders text-analyzer app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('text-analyzer-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('text-analyzer-tool');

        expect(appMarkup).toContain('id="textInput"');
        expect(appMarkup).toContain('id="wordFrequencyChart"');
        expect(appMarkup).toContain('id="load-sample"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('Analyze text online with this <strong>free text analyzer tool</strong>');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('Analyze text online with this <strong>free text analyzer tool</strong>');
        expect(afterMarkup).toContain('What is a Text Analyzer?');
        expect(afterMarkup).toContain('Keyword and Key Phrase Analysis');
        expect(afterMarkup).toContain('How to Analyze Text');
        expect(afterMarkup).toContain('How do I analyze text online?');
        expect(afterMarkup).toContain('How are multi-word key phrases counted?');
        expect(afterMarkup).toContain('How does the keyword density calculation work?');
        expect(afterMarkup).toContain('Is my text uploaded anywhere?');
        expect(afterMarkup).toContain('sample — 5.26%');
        expect(afterMarkup).toContain('Key metrics for this sample:');
        expect(afterMarkup).toContain('Text Analyzer FAQs:');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders qr-code-generator app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('qr-code-generator');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('qr-code-generator');

        expect(appMarkup).toContain('id="qr-text"');
        expect(appMarkup).toContain('id="qr-canvas"');
        expect(appMarkup).toContain('id="download-btn"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('The CodeSamplez QR Code Generator is a <strong>free online QR code creator</strong>');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('The CodeSamplez QR Code Generator is a <strong>free online QR code creator</strong>');
        expect(afterMarkup).toContain('How To Generate QR Code With This Tool:');
        expect(afterMarkup).toContain('Frequently Asked Questions (FAQs)');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders image-editor app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('image-editor');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('image-editor');

        expect(appMarkup).toContain('id="image-editor-stage"');
        expect(appMarkup).toContain('id="image-editor-export"');
        expect(appMarkup).toContain('id="image-editor-load-sample"');
        // Article content is prerendered outside the app root (#327),
        // so the interactive bundle no longer carries the static tree.
        expect(afterMarkup).toContain('A browser based image editor is a tool that modifies pictures without desktop software or uploads.');
        // The invariant this migration exists for: the article tree must NOT
        // be in the hydrated app markup. Without this, re-adding <Intro/> to a
        // component passes every positive assertion.
        expect(appMarkup).not.toContain('A browser based image editor is a tool that modifies pictures without desktop software or uploads.');
        expect(afterMarkup).toContain('How To Edit Images With This Tool:');
        expect(afterMarkup).toContain('Frequently Asked Questions (FAQs)');
        expect(afterMarkup).toContain(`href="${SITE_BASE_URL}"`);
        expect(afterMarkup).toContain('href="https://codesamplez.com/contact"');
    });

    it('renders image-editor related-tools markup with pair-specific copy', () => {
        const markup = renderRelatedToolsPrerenderMarkup('image-editor');

        expect(markup).toContain('id="related-tools-heading"');
        expect(markup).toContain('Base64 Decode &amp; Encode');
        expect(markup).toContain('QR Code Generator');
        expect(markup).toContain('Encode the edited image as Base64');
        expect(markup).toContain(`href="${buildSiteHref('/base64-converter/')}"`);
        expect(markup).toContain(`href="${buildSiteHref('/qr-code-generator/')}"`);
    });

    it('renders compact related-tools row markup for a representative tool', () => {
        const markup = renderRelatedToolsCompactPrerenderMarkup('jwt-decoder-tool');

        expect(markup).toContain('id="related-tools-compact-heading"');
        expect(markup).toContain('Related tools');
        expect(markup).toContain('JWT Builder');
        expect(markup).toContain('Base64 Decode &amp; Encode');
        expect(markup).toContain(`href="${buildSiteHref('/jwt-builder/')}"`);
        expect(markup).toContain(`href="${buildSiteHref('/base64-converter/')}"`);
        expect(markup.match(/<a /g)).toHaveLength(3);
    });

    it('renders related-tools markup for a representative tool', () => {
        const markup = renderRelatedToolsPrerenderMarkup('jwt-decoder-tool');

        expect(markup).toContain('id="related-tools-heading"');
        expect(markup).toContain('JWT Builder');
        expect(markup).toContain('Base64 Decode &amp; Encode');
        expect(markup).toContain(`href="${buildSiteHref('/jwt-builder/')}"`);
        expect(markup).toContain(`href="${buildSiteHref('/base64-converter/')}"`);

        // Framed from the tool the visitor is on, with pair-specific copy
        // rather than each target's SEO meta description.
        expect(markup).toContain('Common follow-ons after using the JWT Decoder &amp; Validator.');
        expect(markup).toContain('Build a new token from these claims');
        expect(markup).toContain('Decode the raw segments yourself');

        // One anchor per card keeps the section a single tab stop per tool.
        expect(markup.match(/<a /g)).toHaveLength(3);
        expect(markup).toContain('c-related-tools__card--encoders');
        expect(markup).toContain('<svg class="cst-icon"');
    });

    it('renders uuid-generator app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('uuid-generator-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('uuid-generator-tool');
        const relatedMarkup = renderRelatedToolsPrerenderMarkup('uuid-generator-tool');

        expect(appMarkup).toContain('id="uuid-generate"');
        expect(appMarkup).toContain('id="uuid-version-v4"');
        expect(appMarkup).toContain('id="uuid-version-v7"');
        expect(appMarkup).toContain('id="uuid-output"');
        expect(appMarkup).toContain('id="uuid-validate-input"');
        expect(appMarkup).toContain('id="uuid-download"');
        expect(appMarkup).toContain('c-workbench c-workbench--two-col');
        expect(appMarkup).toContain('c-toolbar');
        expect(appMarkup).toContain('c-tab-list');
        expect(appMarkup).toContain('c-tab-button');
        expect(appMarkup).toContain('c-empty-state');
        expect(appMarkup).toContain('Generated UUIDs will appear here');
        expect(afterMarkup).toContain('Generate a version 4 or version 7 UUID in your browser');
        expect(appMarkup).not.toContain('Generate a version 4 or version 7 UUID in your browser');
        expect(afterMarkup).toContain('123e4567-89ab-4cde-8f01-23456789abcd');
        expect(afterMarkup).toContain('01a20e25-f3d0-7abc-9122-334455667788');
        expect(afterMarkup).toContain('UUID Generator FAQs');
        expect(afterMarkup).toContain('crypto.randomUUID()');
        expect(afterMarkup).not.toContain('c-tool-tutorial__link');
        expect(relatedMarkup).toContain('Use a UUID as the jti claim on a JWT');
        expect(relatedMarkup).toContain('Read the jti claim back out of a JWT');
        expect(relatedMarkup).toContain('Encode a UUID when a payload needs Base64');
        expect(relatedMarkup).toContain(buildSiteHref('/jwt-builder/'));
        expect(relatedMarkup).toContain(buildSiteHref('/jwt-decoder/'));
        expect(relatedMarkup).toContain(buildSiteHref('/base64-converter/'));
    });

    it('renders timestamp-converter app markup for server-side prerender', () => {
        const appMarkup = renderToolPrerenderMarkup('timestamp-converter-tool');
        const afterMarkup = renderToolAfterAppPrerenderMarkup('timestamp-converter-tool');
        const relatedMarkup = renderRelatedToolsPrerenderMarkup('timestamp-converter-tool');

        expect(appMarkup).toContain('id="tsc-convert"');
        expect(appMarkup).toContain('id="tsc-epoch"');
        expect(appMarkup).toContain('id="tsc-mode-date"');
        expect(appMarkup).toContain('id="tsc-mode-jwt"');
        expect(appMarkup).toContain('id="tsc-empty-state"');
        expect(appMarkup).toContain('c-workbench c-workbench--two-col');
        expect(appMarkup).toContain('>—<');
        expect(appMarkup).toContain('placeholder="1700000000"');
        expect(appMarkup).not.toContain('2023-11-14T22:13:20.000Z');
        expect(afterMarkup).toContain('Convert a Unix timestamp to UTC');
        expect(appMarkup).not.toContain('Convert a Unix timestamp to UTC, local time');
        expect(afterMarkup).toContain('2023-11-14T22:13:20.000Z');
        expect(afterMarkup).toContain('2023-11-14T22:13:20.123456789Z');
        expect(afterMarkup).toContain('Unix Timestamp Converter FAQs');
        expect(afterMarkup).toContain('date -u -d @1700000000');
        expect(afterMarkup).toContain('to_timestamp(1700000000)');
        expect(afterMarkup).not.toContain('c-tool-tutorial__link');
        expect(relatedMarkup).toContain('Read exp, iat, and nbf from a decoded JWT');
        expect(relatedMarkup).toContain('Put this epoch into a JWT exp or iat claim');
        expect(relatedMarkup).toContain('See the Unix time stored in a version 7 UUID');
        expect(relatedMarkup).toContain(buildSiteHref('/jwt-decoder/'));
        expect(relatedMarkup).toContain(buildSiteHref('/jwt-builder/'));
        expect(relatedMarkup).toContain(buildSiteHref('/uuid-generator/'));
    });

    it('throws for a tool that is not in the manifest', () => {
        expect(() => renderRelatedToolsPrerenderMarkup('not-a-real-tool'))
            .toThrow('Unknown tool id: not-a-real-tool');
    });

    describe('article content resolution', () => {
        // Both paths exist because preact-render-to-string renders `h(undefined)`
        // as a literal `<undefined></undefined>` instead of throwing, so a
        // renamed or removed export would otherwise ship as broken markup.
        it('throws for a tool that is not in the manifest', () => {
            expect(() => createArticleAfterAppNode('not-a-real-tool')())
                .toThrow('Unknown tool id: not-a-real-tool');
        });

        it('throws when the content module exports no matching component', () => {
            expect(() => resolveContentExport({ SomethingElse: () => null }, 'Intro', 'demo-tool'))
                .toThrow("Expected exactly one *Intro export from demo-tool's content module, found 0");
        });

        it('throws, and names them, when the content module exports several', () => {
            const content = { FirstIntro: () => null, SecondIntro: () => null };

            expect(() => resolveContentExport(content, 'Intro', 'demo-tool'))
                .toThrow("found 2: FirstIntro, SecondIntro");
        });

        it('ignores non-function exports that happen to match the suffix', () => {
            const Component = () => null;
            const content = { ARTICLE_INTRO_ID: 'intro', RealIntro: Component };

            expect(resolveContentExport(content, 'Intro', 'demo-tool')).toBe(Component);
        });
    });


});
