/** @jest-environment node */

const { generateToolDocument, joinUrl, renderToolDocument } = require('./tool-document.js');
const { generateRootDocument } = require('./root-document');
const { generateNotFoundDocument } = require('./error-document');
const { getRootPageDefinition, getToolById, getToolDefinitions } = require('./tool-manifest');
const { DOCUMENT_TITLE_MAX_LENGTH, formatToolDocumentTitle } = require('./document-helpers');

/** Google truncates meta descriptions at about 155–160 characters. */
const META_DESCRIPTION_MAX_LENGTH = 160;
const { SITE_BASE_URL, SITE_STATIC_ROOT_URI, buildSiteAssetUri, buildSiteHref } = require('../common/siteBaseUrl');

function getHeadingMatches(html, level) {
    return [...html.matchAll(new RegExp(`<h${level}\\b[^>]*>`, 'g'))];
}

function getElementMatches(html, tagName) {
    return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'g'))];
}

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function withEnv(overrides, run) {
    const originalEnv = { ...process.env };

    Object.keys(overrides).forEach((key) => {
        const value = overrides[key];
        if (typeof value === 'undefined') {
            delete process.env[key];
            return;
        }

        process.env[key] = value;
    });

    try {
        return run();
    } finally {
        process.env = originalEnv;
    }
}

describe('tool document generation', () => {
    it('joins urls without dropping nested paths', () => {
        expect(joinUrl(SITE_BASE_URL.replace(/\/$/, ''), '/json-formatter/'))
            .toBe(buildSiteHref('/json-formatter/'));
        expect(joinUrl(SITE_STATIC_ROOT_URI, 'text-analyzer/images/featured.png'))
            .toBe(buildSiteAssetUri('/text-analyzer/images/featured.png'));
    });

    it('renders a module tool document with metadata and shell placeholders', () => {
        const tool = getToolById('diff-checker-tool');
        const html = renderToolDocument(
            tool,
            '<section>SSR payload</section>',
            '<section class="c-related-tools">Related</section>',
            '<section>Before payload</section>',
            '<section>After payload</section>'
        );

        const documentTitle = 'Diff Checker – Compare Code & Text Differences | CodeSamplez';
        const description = 'Compare code and text online. See differences side by side or unified, and download a .patch. Free code difference checker in your browser.';

        expect(documentTitle.length).toBeLessThanOrEqual(60);
        expect(documentTitle).toContain('Compare Code');
        expect(documentTitle).toContain('Differences');
        expect(description.length).toBeLessThanOrEqual(160);
        expect(description.toLowerCase()).toContain('compare code');
        expect(description).toContain('code difference checker');
        expect(description.startsWith('Compare code and text online')).toBe(true);
        expect(html).toContain(`<title>${documentTitle.replace(/&/g, '&amp;')}</title>`);
        expect(html).toContain(`<meta name="description" content="${description}">`);
        expect(html).toContain('<meta property="og:title" content="Diff Checker">');
        expect(html).toContain('<meta name="twitter:title" content="Diff Checker">');
        expect(html).toContain(`<meta property="og:description" content="${description}">`);
        expect(html).toContain(`<meta name="twitter:description" content="${description}">`);
        expect(html).toContain(`"description":"${description}"`);
        expect(html).toContain(`<meta name="tool-version" content="${tool.version}">`);
        expect(html).toContain('<meta name="theme-color" content="#0b0b11">');
        expect(html).toMatch(/<html lang="en" data-theme="dark" data-build-commit="[0-9a-f]{40}">/);
        expect(html).toContain("localStorage.getItem('cst-standalone-theme-mode')");
        expect(html).toContain(`<link rel="icon" href="${buildSiteAssetUri('/favicon.ico')}" sizes="any">`);
        expect(html).toContain(`<link rel="icon" type="image/svg+xml" href="${buildSiteAssetUri('/favicon.svg')}">`);
        expect(html).toContain(`<link rel="apple-touch-icon" href="${buildSiteAssetUri('/apple-touch-icon.png')}">`);
        expect(html).toContain(`<link rel="preload" href="${buildSiteAssetUri('/fonts/Geist-Variable.woff2')}" as="font" type="font/woff2" crossorigin>`);
        expect(html).not.toContain('fonts.googleapis.com');
        expect(html).not.toContain('unpkg.com');
        expect(html).toContain(`<link rel="canonical" href="${buildSiteHref('/diff-checker/')}">`);
        expect(html).toContain(`<link rel="stylesheet" href="${buildSiteAssetUri('/diff-checker/styles.main.css')}">`);
        expect(html).toContain('<meta property="og:site_name" content="CodeSamplez Tools">');
        expect(html).toContain(`<meta property="og:image" content="${buildSiteAssetUri('/diff-checker/images/featured.png')}">`);
        expect(html).toContain('<meta property="og:image:width" content="1200">');
        expect(html).toContain('<meta property="og:image:height" content="630">');
        expect(html).toContain('<script type="application/ld+json">');
        expect(html).toContain('"@type":"Organization"');
        expect(html).toContain('"publisher":{"@id":"');
        expect(html).toContain('"@type":"WebPage"');
        expect(html).toContain('"@type":["WebApplication","SoftwareApplication"]');
        expect(html).toContain('"@type":"BreadcrumbList"');
        expect(html).toContain(`"breadcrumb":{"@id":"${buildSiteHref('/diff-checker/')}#breadcrumb"}`);
        expect(html).toContain('"position":1,"name":"Home"');
        expect(html).toContain('"position":2,"name":"Diff Checker"');
        // The JSON-LD trail must mirror the visible breadcrumb in the prerendered header.
        expect(html).toContain('<nav class="cst-shell__breadcrumb" aria-label="Breadcrumb">');
        expect(html).toContain(`<a class="cst-shell__breadcrumb-link" href="${SITE_BASE_URL}">Home</a>`);
        expect(html).toContain('<span class="cst-shell__breadcrumb-current" aria-current="page">Diff Checker</span>');
        expect(html).toContain('"operatingSystem":"Any"');
        expect(html).toContain('"price":"0"');
        expect(html).toContain('"priceCurrency":"USD"');
        expect(html).toContain(`"url":"${buildSiteHref('/diff-checker/')}"`);
        expect(html).toContain(`"image":"${buildSiteAssetUri('/diff-checker/images/featured.png')}"`);
        expect(html).toContain('<div id="app-shell-header"><header class="cst-shell__header">');
        // The shortcuts button is client-only: it needs the lazy overlay chunk
        // behind it, so it must not appear in server markup.
        expect(html).not.toContain('cst-shell__shortcut-help-button');
        expect(html).toContain('<div id="app-shell-share"><nav class="cst-share" aria-label="Share this tool">');
        expect(html).toContain(`href="https://twitter.com/intent/tweet?text=${encodeURIComponent('Diff Checker')}&amp;url=${encodeURIComponent(buildSiteHref('/diff-checker/'))}"`);
        expect(html).toContain(`href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(buildSiteHref('/diff-checker/'))}"`);
        expect(html).toContain('<button type="button" class="cst-share__btn cst-share__btn--copy" aria-label="Copy link"');
        expect(html).toContain('<div id="app-shell-footer"><footer class="cst-shell__footer">');
        expect(html).toContain('<a href="https://codesamplez.com" class="cst-shell__footer-link">CodeSamplez.com</a>');
        expect(html).toContain(`<a href="${buildSiteHref('/privacy/')}" class="cst-shell__footer-link">Privacy</a>`);
        // Footer badge: the tool's released version, from tool.meta.json.
        // Version caption sits directly under the app root, before the changelog
        // section and the after-app shell, outside Preact's hydration container.
        expect(html).toContain(`<div id="${tool.appRootId}">`);
        expect(html).toContain(`<p class="c-tool-version" data-tool-version="${tool.version}">${escapeHtml(`${tool.title} v${tool.version}`)}</p>`);
        const versionLineIndex = html.indexOf('<p class="c-tool-version"');
        const appRootIndex = html.indexOf(`<div id="${tool.appRootId}">`);
        const changelogIndex = html.indexOf('c-tool-changelog');
        const afterShellIndex = html.indexOf('c-tool-static-shell--after');
        expect(versionLineIndex).toBeGreaterThan(appRootIndex);
        expect(versionLineIndex).toBeLessThan(changelogIndex);
        expect(changelogIndex).toBeLessThan(afterShellIndex);
        expect(html).toContain('<h1 class="cst-shell__title">Diff Checker</h1>');
        expect(html).toContain(`<p class="cst-shell__description">${description}</p>`);
        expect(html).toContain('<main class="c-tool-page-main" aria-labelledby="diff-checker-app-workspace-heading">');
        expect(html).toContain('<h2 id="diff-checker-app-workspace-heading" class="u-visually-hidden">Diff Checker workspace</h2>');
        expect(html).toContain('<div class="c-tool-static-shell c-tool-static-shell--before"><section>Before payload</section></div>');
        expect(html).toContain('<div id="diff-checker-app"><section>SSR payload</section></div>');
        // Related tools lead the after-app shell, ahead of the article payload
        // (issue #497 — previously emitted last in the body and moved by script).
        expect(html).toContain('<div class="c-tool-static-shell c-tool-static-shell--after"><section class="c-related-tools">Related</section><section>After payload</section></div>');
        expect(html).toContain(`<link rel="image_src" href="${buildSiteAssetUri('/diff-checker/images/featured.png')}">`);
        expect(html).toContain(`<script src="${buildSiteAssetUri('/diff-checker/bundle.main.js')}" type="module"></script>`);
    });

    it('keeps every rendered tool and root title within 60 characters', () => {
        const { JSDOM } = require('jsdom');
        const brandSuffix = ' | CodeSamplez';
        // Keyword phrase budget once the short brand suffix is appended.
        const seoTitleBudget = DOCUMENT_TITLE_MAX_LENGTH - brandSuffix.length;

        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);
            const document = new JSDOM(html).window.document;
            const title = document.title;
            const jsonLdNames = [];

            document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
                const graph = JSON.parse(script.textContent)['@graph'] || [];

                graph.forEach((node) => {
                    const types = [].concat(node['@type'] || []);

                    if (types.includes('WebPage') || types.includes('WebApplication')) {
                        jsonLdNames.push(node.name);
                    }

                    if (types.includes('BreadcrumbList')) {
                        const current = (node.itemListElement || []).find((item) => item.position === 2);

                        if (current) {
                            jsonLdNames.push(current.name);
                        }
                    }
                });
            });

            expect({ tool: tool.id, title, length: title.length }).toEqual({
                tool: tool.id,
                title: formatToolDocumentTitle(tool.seoTitle, 'CodeSamplez'),
                length: title.length
            });
            expect(title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
            expect(tool.seoTitle.length).toBeLessThanOrEqual(seoTitleBudget);
            expect(title.startsWith(tool.seoTitle)).toBe(true);
            expect(title.endsWith(brandSuffix)).toBe(true);
            expect(document.querySelector('h1').textContent).toBe(tool.title);
            expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe(tool.title);
            expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe(tool.title);
            expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref(tool.publicPath));
            expect(jsonLdNames.length).toBeGreaterThan(0);
            jsonLdNames.forEach((name) => {
                expect(name).toBe(tool.title);
            });
        });

        const rootTitle = new JSDOM(generateRootDocument()).window.document.title;
        const notFoundTitle = new JSDOM(generateNotFoundDocument()).window.document.title;

        expect(rootTitle).toBe('Online Developer Tools | CodeSamplez');
        expect(rootTitle.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(notFoundTitle).toBe('Page Not Found | CodeSamplez');
        expect(notFoundTitle.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
    });

    it('keeps every tool and root meta description within 160 characters', () => {
        const { JSDOM } = require('jsdom');
        const rootDescription = getRootPageDefinition().description;

        expect(rootDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);

        getToolDefinitions().forEach((tool) => {
            expect(tool.description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);

            const html = generateToolDocument(tool.id);
            const metaDescription = new JSDOM(html).window.document
                .querySelector('meta[name="description"]')
                .getAttribute('content');

            expect(metaDescription).toBe(tool.description);
            expect(metaDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        });

        const rootMetaDescription = new JSDOM(generateRootDocument()).window.document
            .querySelector('meta[name="description"]')
            .getAttribute('content');

        expect(rootMetaDescription).toBe(rootDescription);
        expect(rootMetaDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
    });

    it('drops the brand suffix only when the keyword title already fills the budget', () => {
        const fittingTitle = 'x'.repeat(DOCUMENT_TITLE_MAX_LENGTH - ' | CodeSamplez'.length);
        const overflowingTitle = `${fittingTitle}y`;

        expect(formatToolDocumentTitle(fittingTitle, 'CodeSamplez')).toBe(`${fittingTitle} | CodeSamplez`);
        expect(formatToolDocumentTitle(fittingTitle, 'CodeSamplez').length).toBe(DOCUMENT_TITLE_MAX_LENGTH);
        expect(formatToolDocumentTitle(overflowingTitle, 'CodeSamplez')).toBe(overflowingTitle);
    });

    it('renders exactly one visible h1 for every generated tool document', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);

            expect(getHeadingMatches(html, 1)).toHaveLength(1);
            expect(html).toContain(`<h1 class="cst-shell__title">${escapeHtml(tool.title)}</h1>`);
            expect(html).not.toContain('c-tool-page-heading');
        });
    });

    it('renders exactly one version caption per tool, named and matching the meta tag', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);
            const expected = `<p class="c-tool-version" data-tool-version="${tool.version}">${escapeHtml(`${tool.title} v${tool.version}`)}</p>`;

            expect(html.split(expected).length - 1).toBe(1);
            expect(html).toContain(`<meta name="tool-version" content="${tool.version}">`);
        });
    });

    it('renders a changelog section with the latest versions and a GitHub link for every tool', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);
            const changelogStart = html.indexOf('<section class="c-tool-changelog"');
            const changelogEnd = html.indexOf('</section>', changelogStart) + '</section>'.length;
            const section = html.slice(changelogStart, changelogEnd);

            // Heading + per-version blocks + full-history link
            expect(section).toContain('<h3 class="c-tool-changelog__heading" id="c-tool-changelog-heading">Changelog</h3>');
            expect(section).toContain(`href="https://github.com/ranacseruet/codesamplez-tools/blob/main/${tool.sourceRoot}/CHANGELOG.md"`);
            // The latest changelog entry matches the tool's current version.
            expect(section).toContain(`<h4 class="c-tool-changelog__version">${tool.version}`);
            // Historical changelog entries render alongside the current version.
            const renderedVersions = [...section.matchAll(/<h4 class="c-tool-changelog__version">([^<]+)/g)];
            expect(renderedVersions.some(([, version]) => version !== tool.version)).toBe(true);
        });
    });

    it('renders exactly one main landmark and a workspace h2 for every generated tool document', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);

            expect(getElementMatches(html, 'main')).toHaveLength(1);
            expect(html).toContain(`<main class="c-tool-page-main" aria-labelledby="${tool.appRootId}-workspace-heading">`);
            expect(html).toContain(`<h2 id="${tool.appRootId}-workspace-heading" class="u-visually-hidden">${escapeHtml(tool.title)} workspace</h2>`);
        });
    });

    it('places related tools ahead of the article, statically, for every tool', () => {
        // The section used to be emitted last in the body and moved into place by
        // an inline script; issue #497 retired that once #327 made the after-app
        // shell a real seam. The position is the point — emitted last it sat at
        // 88% page depth, which only 14.2% of tool-page views ever scroll to.
        const { JSDOM } = require('jsdom');

        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);
            // No runtime DOM move left to depend on. `runScripts` stays off so a
            // reintroduced script cannot make this pass.
            const { document } = new JSDOM(html).window;
            const section = document.querySelector('.c-related-tools');
            const article = document.querySelector('.c-tool-article');

            expect({ tool: tool.id, leadsAfterShell: section.nextElementSibling === article })
                .toEqual({ tool: tool.id, leadsAfterShell: true });
            expect(section.parentElement.className).toContain('c-tool-static-shell--after');
            expect(section.closest(`#${tool.appRootId}`)).toBeNull();
            expect(section.querySelectorAll('.c-related-tools__card')).toHaveLength(3);
        });
    });

    it('ships no related-tools placement script', () => {
        // Guards the deletion: reintroducing a runtime move would reinstate a
        // parse-blocking inline <script> on every tool page and, worse, could
        // relocate the section into a Preact-owned container again.
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);

            expect(html).not.toContain('a.closest(');
            expect(html).not.toContain('insertBefore');
        });
    });

    it('renders FAQPage structured data for diff-checker', () => {
        const html = generateToolDocument('diff-checker-tool');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"How do I compare two code files online?"');
        expect(html).toContain('"name":"What is the difference between a diff checker and a difference checker?"');
        expect(html).toContain('"name":"Does the tool work offline?"');
        expect(html).toContain('"name":"Is the diff checker free to use?"');
        expect(html).toContain('"name":"Can I use this as a file diff checker without pasting?"');
        expect(html).toContain('"name":"Can I get a git diff or patch file online?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Yes! Once the page loads, all comparisons happen locally in your browser, so you can use it without an internet connection.');
        expect(html).toContain('Compare Two Files Online');
        expect(html).toContain('Git-Style Diffs and Patch Download');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/diff-checker/')}#webpage"}`);
        expect(html).toContain(`src="${buildSiteAssetUri('/diff-checker/images/diff-result-view-example.webp')}"`);
    });

    it('renders a classic-script document for qr-code-generator', () => {
        const html = generateToolDocument('qr-code-generator');

        expect(html).toContain('<title>QR Code Generator | CodeSamplez</title>');
        expect(html).toContain('<div id="qr-code-generator-app">');
        expect(html).toContain(`<script src="${buildSiteAssetUri('/qr-code-generator/bundle.main.js')}"></script>`);
        expect(html).not.toContain(`<script src="${buildSiteAssetUri('/qr-code-generator/bundle.main.js')}" type="module"></script>`);
    });

    it('renders FAQPage structured data for qr-code-generator', () => {
        const html = generateToolDocument('qr-code-generator');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"What is a QR code?"');
        expect(html).toContain('"name":"Can I customize my QR code with this tool?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"A QR code, short for Quick Response code, is a two-dimensional barcode');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/qr-code-generator/')}#webpage"}`);
    });

    it('renders a classic-script document for image-editor', () => {
        const html = generateToolDocument('image-editor');

        expect(html).toContain('<div id="image-editor-app">');
        expect(html).toContain(`<script src="${buildSiteAssetUri('/image-editor/bundle.main.js')}"></script>`);
        expect(html).not.toContain(`<script src="${buildSiteAssetUri('/image-editor/bundle.main.js')}" type="module"></script>`);
    });

    it('renders FAQPage structured data for image-editor', () => {
        const html = generateToolDocument('image-editor');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"What is a browser based image editor?"');
        expect(html).toContain('"name":"How do I crop an image with this tool?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"A browser based image editor is a web tool that lets you modify pictures');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/image-editor/')}#webpage"}`);
    });

    it('renders FAQPage structured data for data-format-converter', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('data-format-converter');
        const tool = getToolById('data-format-converter');
        const document = new JSDOM(html).window.document;
        const description = 'Convert JSON, XML, YAML, and Java\u00a0.properties in your browser. Choose the source and target format, then convert. Your data is not uploaded.';
        const title = 'Data Format Converter JSON XML YAML Properties | CodeSamplez';
        const formatsAnswer = 'It converts between JSON, XML, YAML, and Java .properties. Choose the input format and the output format, then convert. Nested objects and arrays written to .properties become dotted keys such as db.host and items.0. Reading .properties does not rebuild that nesting.';
        const errorAnswer = 'The converter checks the input against the format you selected and shows an inline message. It does not rewrite invalid XML or any other format. Empty input shows "Please enter some data to convert." Invalid data shows "Conversion failed:" and the parser message, such as "Invalid XML format", "Invalid YAML format", or "Invalid properties format".';

        expect(document.title).toBe(title);
        expect(title.length).toBe(60);
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('Data Format Converter');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/data-format-converter/'));
        expect(tool.title).toBe('Data Format Converter');
        expect(tool.seoTitle).toBe('Data Format Converter JSON XML YAML Properties');
        expect(tool.version).toBe('1.0.26');
        expect(tool.description).toBe(description);
        expect(description.length).toBeLessThanOrEqual(155);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('.cst-shell__description').textContent).toBe(description);
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('Data Format Converter');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('Data Format Converter');
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);
        expect(html).toContain(`"description":${JSON.stringify(description)}`);
        expect(tool.indexDescription).toBe('Convert between JSON, XML, and YAML formats with real-time conversion. Perfect for working with different API formats and configuration files.');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"Does the tool support batch conversion?"');
        expect(html).toContain('"name":"How secure is the online converter?"');
        expect(html).toContain('"name":"What file formats can your tool convert between?"');
        expect(html).toContain('"name":"How does the tool handle errors in input data?"');
        expect(html).toContain(`"acceptedAnswer":{"@type":"Answer","text":${JSON.stringify(formatsAnswer)}`);
        expect(html).toContain(`"acceptedAnswer":{"@type":"Answer","text":${JSON.stringify(errorAnswer)}`);
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Currently, our data format conversion tool focuses on single-file conversions');
        expect(html).toContain('Convert between JSON, XML, YAML, and Java .properties');
        expect(html).not.toContain('... and so on');
        expect(html).not.toContain('invalid XML fix');
        expect(html).not.toContain('XML converter');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/data-format-converter/')}#webpage"}`);
    });

    it('renders FAQPage structured data for js-minifier', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('js-minifier-tool');
        const tool = getToolById('js-minifier-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Minify JS online with this JS minifier. Handles modern ES6+ JavaScript, shows byte and percent size savings, and copies instantly. Runs in your browser.';

        expect(document.title).toBe('JavaScript Minifier – Minify JS Online | CodeSamplez');
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('JavaScript Minifier');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/js-minifier/'));
        expect(tool.publicPath).toBe('/js-minifier/');
        expect(tool.version).toBe('1.0.26');
        expect(tool.description).toBe(description);
        expect(tool.description.length).toBe(152);
        expect(tool.description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(description.length).toBeGreaterThanOrEqual(150);
        expect(description.length).toBeLessThanOrEqual(158);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('JavaScript Minification Example');
        expect(html).toContain('How to Test Your Minified JavaScript');
        expect(html).toContain('Common JS Minification Pitfalls &amp; Quick Checks');
        expect(html).toContain('ASI / missing semicolons');
        expect(html).toContain('eval / dynamic references');
        expect(html).toContain('Global name mangling');
        expect(html).toContain('Raw vs gzipped savings');
        expect(html).toContain('Minify vs. Compress (gzip/Brotli) vs. Obfuscate');
        expect(html).toContain('function calculateSum(a){let b=0;for(let c=0;c&lt;a.length;c++){b=b+a[c]}return b}const myNumbers=[1,2,3,4,5];const result=calculateSum(myNumbers);console.log(&quot;The sum is: &quot;+result);');
        expect(html).toContain('412 B');
        expect(html).toContain('179 B');
        expect(html).toContain('56.55%');
        expect(html).toContain('"name":"What is JavaScript minification and why is it important?"');
        expect(html).toContain('"name":"Is minification the same as obfuscation?"');
        expect(html).toContain('"name":"Is minifying JavaScript the same as gzip compression?"');
        expect(html).toContain('"name":"Can I use this as a general code minifier for CSS or JSON?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"JavaScript minification removes characters the program does not need to run, such as spaces, line breaks, and comments');
        expect(html).toContain('412 B (412 bytes) before and 179 B (179 bytes) after, which is 56.55% smaller');
        expect(html).toContain('For the example that is 412 B to 179 B, 56.55% smaller, not a gzip ratio.');
        expect(html).toContain('Minify stylesheets with the CSS Minifier. For JSON, open the JSON Formatter and choose the Minified indentation option.');
        expect(html).toContain(`href="${buildSiteHref('/css-minifier/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/json-formatter/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/diff-checker/')}"`);
        expect(html).not.toContain('c-tool-tutorial__link');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/js-minifier/')}#webpage"}`);
    });

    it('renders FAQPage structured data for json-formatter', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('json-formatter-tool');
        const tool = getToolById('json-formatter-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Format and beautify JSON, validate it with the exact error line and column, and minify it. Input stays in your browser.';
        const title = 'JSON Formatter, Validator & Beautifier Online | CodeSamplez';

        expect(document.title).toBe(title);
        expect(title.length).toBe(59);
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.startsWith('JSON Formatter')).toBe(true);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('JSON Formatter');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/json-formatter/'));
        expect(tool.publicPath).toBe('/json-formatter/');
        expect(tool.title).toBe('JSON Formatter');
        expect(tool.seoTitle).toBe('JSON Formatter, Validator & Beautifier Online');
        expect(tool.version).toBe('1.0.31');
        expect(tool.description).toBe(description);
        expect(description.length).toBe(119);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('JSON Formatter');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('JSON Formatter');
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('Validate JSON online');
        expect(html).toContain('Beautify, Indent &amp; Minify JSON: Worked Example');
        expect(html).toContain('Common JSON Errors &amp; How to Fix Them');
        expect(html).toContain(buildSiteHref('/json-editor/'));
        expect(html).toContain(buildSiteHref('/diff-checker/'));
        expect(html).toContain('Expected double-quoted property name in JSON at position 19 (line 3 column 1)');
        expect(html).toContain('Go to error (line 3, col 1)');
        expect(html).toContain('"name":"What is a JSON Formatter?"');
        expect(html).toContain('"name":"Can a JSON Formatter also validate JSON?"');
        expect(html).toContain('"name":"How do I check if JSON is valid?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"A JSON Formatter is an online tool that takes unformatted or minified JSON data and beautifies it by adding proper indentation and line breaks.');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Paste the JSON and click \\"Format JSON\\". Every format run checks syntax.');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/json-formatter/')}#webpage"}`);
    });

    it('renders HowTo and SoftwareApplication structured data for json-formatter', () => {
        const html = generateToolDocument('json-formatter-tool');

        expect(html).toContain('"@type":"HowTo"');
        expect(html).toContain('"name":"How to Use JSON Formatter"');
        expect(html).toContain('"@type":"HowToStep","position":1,"name":"Enter JSON Data"');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/json-formatter/')}#webpage"}`);
        expect(html).toContain('"@type":["WebApplication","SoftwareApplication"]');
        expect(html).toContain('"featureList":["Pretty-print with selectable indentation"');
    });

    it('renders visible SEO content and current structured data for json-editor', () => {
        const html = generateToolDocument('json-editor-tool');

        expect(html).toContain('<title>JSON Editor Online | CodeSamplez</title>');
        expect(html).toContain('<meta name="description" content="Free online JSON editor to build and edit JSON visually. Import existing JSON, then copy or download the result locally.">');
        expect(html).toContain(`<link rel="canonical" href="${buildSiteHref('/json-editor/')}">`);
        expect(html).toContain('Use this free online JSON editor to build and edit JSON objects and arrays.');
        expect(html).toContain('"@type":"WebPage"');
        expect(html).toContain(`"mainEntity":{"@id":"${buildSiteHref('/json-editor/')}#webapplication"}`);
        expect(html).toContain('"@type":["WebApplication","SoftwareApplication"]');
        expect(html).toContain('"@type":"BreadcrumbList"');
        expect(html).toContain('"featureList":["Visual object and array tree builder"');
        expect(html).toContain('JSON Editor FAQs');
        expect(html).toContain('How to Build JSON (Step-by-Step)');
        expect(html).not.toContain('"@type":"FAQPage"');
        expect(html).not.toContain('"@type":"HowTo"');
        expect(html).toContain('id="json-editor-import-input"');
        expect(html).toContain('id="json-editor-preview"');
    });

    it('renders FAQPage structured data for css-minifier', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('css-minifier-tool');
        const tool = getToolById('css-minifier-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Minify CSS online in your browser and see the size savings. Comments and extra whitespace come out. Your stylesheet stays on this device.';

        expect(document.title).toBe('CSS Minifier – Minify CSS Online | CodeSamplez');
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('CSS Minifier');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/css-minifier/'));
        expect(tool.description).toBe(description);
        expect(tool.description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(description.length).toBeLessThanOrEqual(160);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('CSS Minification Example (Before and After)');
        expect(html).toContain('How to Test Your Minified CSS');
        expect(html).toContain('.card{margin:0;padding:16px;color:#fff;width:calc(100% - 24px)}@media (max-width:600px){.card{padding:12px}}');
        expect(html).toContain('"name":"Does minifying CSS affect how my styles work?"');
        expect(html).toContain('"name":"Can I unminify (beautify) the CSS again later?"');
        expect(html).toContain('"name":"How much does CSS minification reduce file size?"');
        expect(html).toContain('"name":"Can minifying CSS break my site?"');
        expect(html).toContain('"name":"Should I minify CSS and JS together?"');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"No. The rendered styles stay the same. The tool removes comments, extra whitespace, the unit on a zero, a repeated hex digit, and the last semicolon in a rule.');
        expect(html).toContain('178 B (178 bytes) before and 108 B (108 bytes) after, which is 39.3% smaller.');
        expect(html).toContain('Minify scripts with the JavaScript Minifier and keep the two files separate.');
        expect(html).toContain(`href="${buildSiteHref('/js-minifier/')}"`);
        expect(html).not.toContain('c-tool-tutorial__link');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/css-minifier/')}#webpage"}`);
    });

    it('renders FAQPage structured data for uuid-generator', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('uuid-generator-tool');
        const tool = getToolById('uuid-generator-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Generate UUID v4 and v7 online, one or in bulk, and validate a pasted UUID. Version, variant, and the v7 timestamp stay in your browser.';
        const title = 'UUID Generator Online – v4 and v7 | CodeSamplez';

        expect(document.title).toBe(title);
        expect(title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('UUID Generator');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/uuid-generator/'));
        expect(tool.seoTitle).toBe('UUID Generator Online – v4 and v7');
        expect(tool.description).toBe(description);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('UUID Generator');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('UUID Generator');
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('123e4567-89ab-4cde-8f01-23456789abcd');
        expect(html).toContain('01a20e25-f3d0-7abc-9122-334455667788');
        expect(html).toContain('2026-11-24T15:21:38.000Z');
        expect(html).toContain('"name":"What is the difference between UUID v4 and v7?"');
        expect(html).toContain('"name":"How likely is a UUID collision?"');
        expect(html).toContain('Version 4 uses 122 random bits.');
        expect(html).toContain('crypto.randomUUID()');
        expect(html).toContain('uuid.uuid7()');
        expect(html).toContain('uuidv7()');
        expect(html).not.toContain('c-tool-tutorial__link');
        expect(html).toContain(`href="${buildSiteHref('/jwt-builder/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/jwt-decoder/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/base64-converter/')}"`);
        expect(html).toContain('id="uuid-generate"');
        expect(html).toContain('id="uuid-validate"');
    });

    it('renders FAQPage structured data for timestamp-converter', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('timestamp-converter-tool');
        const tool = getToolById('timestamp-converter-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Convert Unix seconds, milliseconds, microseconds, or nanoseconds to UTC, local, and a time zone, or a date back to epoch. It stays in your browser.';
        const title = 'Unix Timestamp Converter – Epoch to Date | CodeSamplez';

        expect(document.title).toBe(title);
        expect(title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('Unix Timestamp Converter');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/timestamp-converter/'));
        expect(tool.seoTitle).toBe('Unix Timestamp Converter – Epoch to Date');
        expect(tool.description).toBe(description);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('Unix Timestamp Converter');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('Unix Timestamp Converter');
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('1700000000');
        expect(html).toContain('2023-11-14T22:13:20.000Z');
        expect(html).toContain('2023-11-14T22:13:20.123456789Z');
        expect(html).toContain('"name":"How does this page choose seconds, milliseconds, microseconds, or nanoseconds?"');
        expect(html).toContain('"name":"How do JWT exp, iat, and nbf relate to Unix time?"');
        expect(html).toContain('1 to 10 digits are seconds');
        expect(html).toContain('date -u -d @1700000000');
        expect(html).toContain('to_timestamp(1700000000)');
        expect(html).not.toContain('c-tool-tutorial__link');
        expect(html).toContain(`href="${buildSiteHref('/jwt-decoder/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/jwt-builder/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/uuid-generator/')}"`);
        expect(html).toContain('id="tsc-convert"');
        expect(html).toContain('id="tsc-mode-date"');
        expect(html).toContain('id="tsc-empty-state"');
    });

    it('renders FAQPage structured data for jwt-builder', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('jwt-builder-tool');
        const tool = getToolById('jwt-builder-tool');
        const document = new JSDOM(html).window.document;
        const description = 'JWT Generator creates a signed JWT token in your browser. The secret generator fills a test secret of 32 characters for HS256. RS256 uses a private key.';
        const title = 'JWT Generator – Create JWT Tokens | CodeSamplez';

        expect(document.title).toBe(title);
        expect(title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('JWT Builder');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/jwt-builder/'));
        expect(tool.title).toBe('JWT Builder');
        expect(tool.seoTitle).toBe('JWT Generator – Create JWT Tokens');
        expect(tool.version).toBe('1.0.27');
        expect(tool.description).toBe(description);
        expect(description.length).toBeLessThanOrEqual(155);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('JWT Builder');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('JWT Builder');
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);
        expect(html).toContain(`"description":${JSON.stringify(description)}`);
        expect(html).toContain('id="jwt-builder-secret-generator"');
        expect(html).toContain('JWT Secret Generator');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"Is this JWT generator free to use?"');
        expect(html).toContain('"name":"Is using an online JWT generator safe?"');
        expect(html).toContain('"name":"Which algorithms does the JWT Generator support?"');
        expect(html).toContain('"name":"How do I create a JWT token online?"');
        expect(html).toContain('"name":"Is it safe to generate a JWT in the browser?"');
        expect(html).toContain('"name":"What shared-secret length should I use for HS256?"');
        expect(html).toContain('"name":"How does the JWT secret generator work?"');
        expect(html).toContain('The button beside Shared Secret, labeled Generate a random secret key, is the JWT secret generator on this page.');
        expect(html).toContain('It fills a cryptographically random 32-character Base64URL test secret.');
        expect(html).toContain('"name":"How do I set an expiration when I create a JWT token?"');
        expect(html).toContain('The tool supports HS256 with a shared secret and RS256 with an unencrypted PKCS#8 or PKCS#1 RSA private key that is 2048 bits or stronger.');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Yes. The CodeSamplez JWT Generator is completely free to use and runs directly in your browser.');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/jwt-builder/')}#webpage"}`);
    });

    it('renders FAQPage structured data for jwt-decoder', () => {
        const html = generateToolDocument('jwt-decoder-tool');

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"Is it safe to decode JWTs using an online tool?"');
        expect(html).toContain('"name":"Can this tool create JWTs or just decode?"');
        expect(html).toContain('"name":"Is it safe to paste my JWT here?"');
        expect(html).toContain('"name":"Why does my token decode but fail verification?"');
        expect(html).toContain('"name":"How do I decode a JWT without a library?"');
        expect(html).toContain('Worked Example: Decode an HS256 Token');
        expect(html).toContain('Decode a JWT in Code');
        expect(html).toContain('Standard Claims, Time Fields, and Base64URL');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Yes. This tool doesn’t store anything, neither sends to any server for processing.');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Decoding runs in this browser. The token and the secret are not uploaded and are not stored.');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/jwt-decoder/')}#webpage"}`);
    });

    it('renders FAQPage structured data for base64-converter', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('base64-converter-tool');
        const tool = getToolById('base64-converter-tool');
        const document = new JSDOM(html).window.document;
        const description = 'Decode Base64 instantly in your browser. UTF-8 and Unicode text plus Base64URL supported. Encode text or files too. Input is processed in the browser.';

        expect(document.title).toBe('Base64 Decode and Encode Online | CodeSamplez');
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('Base64 Decode & Encode');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/base64-converter/'));
        expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe('Base64 Decode & Encode');
        expect(document.querySelector('meta[name="twitter:title"]').getAttribute('content')).toBe('Base64 Decode & Encode');
        expect(tool.description).toBe(description);
        expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[property="og:description"]').getAttribute('content')).toBe(description);
        expect(document.querySelector('meta[name="twitter:description"]').getAttribute('content')).toBe(description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"Is Base64 encoding secure?"');
        expect(html).toContain('"name":"Does this tool send my data to a server?"');
        expect(html).toContain('"name":"How do I decode Base64 online?"');
        expect(html).toContain('"name":"Why does my decoded text look garbled?"');
        expect(html).toContain('"name":"Is Base64 encryption?"');
        expect(html).toContain('"name":"How do I convert an image to Base64?"');
        expect(html).toContain('"name":"Why did Base64 decode fail?"');
        expect(html).toContain('Worked Example: Encode and Decode');
        expect(html).toContain(`href="${buildSiteHref('/json-formatter/')}"`);
        expect(html).toContain(`href="${buildSiteHref('/text-analyzer/')}"`);
        expect(html).toContain('Decode or Encode Base64 in Code');
        expect(html).toContain('Base64 vs Base64URL');
        expect(html).toContain('Image to Base64 and Data URIs');
        expect(html).toContain('SGVsbG8g8J+MjQ==');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"No. Base64 is not encryption. It is an encoding scheme for data representation, not meant for security.');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"No. Base64 is not encryption, and decoding it does not need a password or a key.');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/base64-converter/')}#webpage"}`);
    });

    it('renders prerendered markup for a representative module tool', () => {
        const html = generateToolDocument('base64-converter-tool');

        expect(html).toContain('id="base64converter-mode"');
        expect(html).toContain('id="base64converter-convert"');
        expect(html).toContain('id="base64converter-image-preview"');
        expect(html).toContain('id="base64converter-swap"');
        expect(html).toContain('id="related-tools-compact-heading"');
        expect(html).toContain('id="related-tools-heading"');
        expect(html).toContain('Next step');
        expect(html).toContain('Common follow-ons after using the Base64 Decode &amp; Encode.');
        // Pair-specific handoff copy, not the target tool's SEO meta description.
        expect(html).toContain('Decode a JWT instead of raw Base64');
        expect(html).toContain(`href="${buildSiteHref('/jwt-decoder/')}"`);
        expect(html).toContain(buildSiteAssetUri('/base64-converter/images/featured.png'));
        expect(html).toContain('"@type":"WebSite"');
        expect(html).toContain('"name":"Base64 Decode & Encode"');
        expect(html).toContain('"keywords":"base64, encode, decode, text, files"');
    });

    it('renders FAQPage structured data for text-analyzer', () => {
        const { JSDOM } = require('jsdom');
        const html = generateToolDocument('text-analyzer-tool');
        const tool = getToolById('text-analyzer-tool');
        const document = new JSDOM(html).window.document;
        const title = formatToolDocumentTitle(tool.seoTitle, 'CodeSamplez');

        expect(document.title).toBe('Analyze Text Online – Word Count & Keywords | CodeSamplez');
        expect(document.title).toBe(title);
        expect(document.title.length).toBeLessThanOrEqual(DOCUMENT_TITLE_MAX_LENGTH);
        expect(document.title.endsWith(' | CodeSamplez')).toBe(true);
        expect(document.querySelector('h1').textContent).toBe('Text Analyzer');
        expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(buildSiteHref('/text-analyzer/'));
        expect(tool.description).toBe('Analyze text online for word and character counts, keyword density, and readability. Free text analyzer tool that runs in your browser.');
        expect(tool.description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_LENGTH);
        expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(tool.description);

        expect(html).toContain('"@type":"FAQPage"');
        expect(html).toContain('"name":"How do I analyze text online?"');
        expect(html).toContain('"name":"How do I get a word count and character count?"');
        expect(html).toContain('"name":"How does this text analyzer score readability?"');
        expect(html).toContain('"name":"How are multi-word key phrases counted?"');
        expect(html).toContain('"name":"Is the Text Analyzer tool free to use?"');
        expect(html).toContain('"name":"What\'s the difference between a text analyzer and a word counter?"');
        expect(html).toContain('"name":"How does the keyword density calculation work?"');
        expect(html).toContain('"name":"Is my text uploaded anywhere?"');
        expect(html).toContain('"name":"What counts as a word, including text without spaces?"');
        expect(html).toContain('A key phrase is counted as its separate words.');
        expect(html).toContain('A key phrase is not scored as one keyword.');
        expect(html).toContain('Analyze text online with this');
        expect(html).toContain('Key metrics for this sample:');
        expect(html).toContain('"acceptedAnswer":{"@type":"Answer","text":"Yes. The CodeSamplez Text Analyzer is completely free to use.');
        expect(html).toContain('<h1 class="cst-shell__title">Text Analyzer</h1>');
        expect(html).toContain('Keyword and Key Phrase Analysis');
        expect(html).toContain('How to Analyze Text');
        expect(html).toContain(`"isPartOf":{"@id":"${buildSiteHref('/text-analyzer/')}#webpage"}`);
    });

    function extractMainHtml(html) {
        const match = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/u);

        return match ? match[1] : '';
    }

    function countCrossToolLinksInMain(html, currentTool) {
        const mainHtml = extractMainHtml(html);
        const otherTools = getToolDefinitions().filter((tool) => tool.id !== currentTool.id);
        let count = 0;

        otherTools.forEach((tool) => {
            const href = buildSiteHref(tool.publicPath);
            const pattern = new RegExp(`href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'gu');
            count += (mainHtml.match(pattern) || []).length;
        });

        return count;
    }

    it('prerenders the compact related-tools row directly under the workspace on every tool', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);

            expect(html).toContain('id="related-tools-compact-heading"');
            expect(html.indexOf('related-tools-compact-heading')).toBeLessThan(html.indexOf('c-tool-version'));
        });
    });

    it('includes at least three links to other tool pages inside main', () => {
        getToolDefinitions().forEach((tool) => {
            const html = generateToolDocument(tool.id);

            expect(countCrossToolLinksInMain(html, tool)).toBeGreaterThanOrEqual(3);
        });
    });

    it('uses localhost metadata and root-relative internal links in development mode', () => {
        const html = withEnv({
            NODE_ENV: 'development',
            PORT: '8081',
            CST_SITE_BASE_URL: undefined
        }, () => {
            let isolatedHtml = '';
            const previousCatalog = global.__CST_APP_SHELL_CATALOG__;

            try {
                jest.isolateModules(() => {
                    const { getAppShellCatalogDefinition } = require('./app-shell-catalog');
                    global.__CST_APP_SHELL_CATALOG__ = getAppShellCatalogDefinition();
                    const { generateToolDocument: generateIsolatedToolDocument } = require('./tool-document.js');
                    isolatedHtml = generateIsolatedToolDocument('jwt-decoder-tool');
                });
            } finally {
                global.__CST_APP_SHELL_CATALOG__ = previousCatalog;
            }

            return isolatedHtml;
        });

        expect(html).toContain('<link rel="canonical" href="http://localhost:8081/jwt-decoder/">');
        expect(html).toContain('"url":"http://localhost:8081/jwt-decoder/"');
        expect(html).toContain('href="http://localhost:8081/jwt-builder/"');
        expect(html).not.toContain('href="/jwt-builder/"');
    });

    it('injects GA4 and AdSense head scripts when analytics ids are configured', () => {
        const html = withEnv({
            NODE_ENV: 'production',
            CST_GA_MEASUREMENT_ID: 'G-TOOLPAGE1',
            CST_ADSENSE_CLIENT_ID: 'ca-pub-1234567890123456'
        }, () => renderToolDocument(getToolById('diff-checker-tool'), '<section>SSR</section>'));

        expect(html).toContain('https://www.googletagmanager.com/gtag/js?id=G-TOOLPAGE1');
        expect(html).toContain("gtag('config','G-TOOLPAGE1')");
        expect(html.indexOf("gtag('consent','default'")).toBeLessThan(html.indexOf("gtag('config','G-TOOLPAGE1')"));
        expect(html.indexOf("gtag('config','G-TOOLPAGE1')")).toBeLessThan(html.indexOf('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456'));
        expect(html).toContain('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456');
        // AdSense is injected by an inline script (not a render-blocking async
        // <script src>) and the ad origins are pre-connected in the head.
        expect(html).not.toContain('<script async src="https://pagead2.googlesyndication.com');
        expect(html).toContain('<link rel="preconnect" href="https://pagead2.googlesyndication.com" crossorigin>');
        expect(html).toContain('<link rel="preconnect" href="https://googleads.g.doubleclick.net" crossorigin>');
    });

    it('emits no tracker markup when no analytics ids are configured', () => {
        const html = withEnv({
            NODE_ENV: 'production',
            CST_GA_MEASUREMENT_ID: undefined,
            CST_ADSENSE_CLIENT_ID: undefined
        }, () => renderToolDocument(getToolById('diff-checker-tool'), '<section>SSR</section>'));

        expect(html).not.toContain('googletagmanager.com');
        expect(html).not.toContain('googlesyndication.com');
        expect(html).not.toContain('doubleclick.net');
    });

    it('omits analytics head scripts in development even when ids are present', () => {
        const html = withEnv({
            NODE_ENV: 'development',
            CST_GA_MEASUREMENT_ID: 'G-TOOLPAGE1',
            CST_ADSENSE_CLIENT_ID: 'ca-pub-1234567890123456'
        }, () => renderToolDocument(getToolById('diff-checker-tool'), '<section>SSR</section>'));

        expect(html).not.toContain('googletagmanager.com');
        expect(html).not.toContain('googlesyndication.com');
    });
});
