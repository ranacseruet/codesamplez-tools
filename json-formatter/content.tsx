import type { JSX } from 'preact';
import { SITE_BASE_URL, buildSiteHref } from '../common/siteBaseUrl';
import { ToolArticleSection, ToolFaqList, type ToolFaqItem } from '../common/tool-article/ToolArticle';
import { ToolTutorialLinks } from '../common/tool-article/TutorialLinks';
import { formatJson, locateJsonError } from './json-format-core';

function createPlainTextFaqItem(question: string, answer: string): ToolFaqItem {
    return {
        question,
        answer,
        structuredDataAnswer: answer
    };
}

export const FAQ_ITEMS: ToolFaqItem[] = [
    createPlainTextFaqItem(
        'What is a JSON Formatter?',
        'A JSON Formatter is an online tool that takes unformatted or minified JSON data and beautifies it by adding proper indentation and line breaks. This makes the JSON much easier for humans to read and debug.'
    ),
    createPlainTextFaqItem(
        'How do I pretty-print JSON?',
        'To pretty-print JSON, you can use an online JSON Formatter. Simply paste your JSON and click the format button. The tool will output a nicely indented JSON structure with sorted keys and highlighted syntax for easy reading.'
    ),
    createPlainTextFaqItem(
        'Is an online JSON formatter safe to use?',
        'Yes. JSON you paste into this formatter is processed locally in the browser and is not uploaded.'
    ),
    createPlainTextFaqItem(
        'Can a JSON Formatter also validate JSON?',
        'Yes. The formatter always checks JSON syntax, and its optional JSON Schema validation checks whether valid data matches a contract. Open the JSON Schema validation disclosure to use Draft 7 or Draft 2020-12; the tool reports the first schema issue with its JSON Pointer and source line/column. Auto fix can format repaired output, but schema validation waits until the original input is strict JSON.'
    ),
    createPlainTextFaqItem(
        'How do I check if JSON is valid?',
        'Paste the JSON and click "Format JSON". Every format run checks syntax. Valid JSON is formatted. Invalid JSON stays in the input: the status line starts with "Invalid JSON:" and the parser message, and "Go to error" shows the line and column when that message includes a position. Auto fix starts checked and repairs trailing commas, single quotes, and unquoted keys before formatting, so uncheck it when you want the syntax error instead of a repair. It does not fix every syntax error. Optional JSON Schema validation is separate. Add a Draft 7 or Draft 2020-12 schema and the button reads "Format & Validate". Schema validation checks the original text as strict JSON. If that text is not valid JSON, schema validation is not run until the source is valid JSON.'
    ),
    createPlainTextFaqItem(
        'How do I fix "Unexpected token" errors in JSON?',
        'An "Unexpected token" error means the parser hit a character it did not expect at that position - usually a stray comma, an unquoted key, single quotes instead of double quotes, or a missing bracket. Paste the JSON into this tool and click "Format JSON"; the validator reports the exact line and column, and "Go to error" jumps straight to the offending character so you can fix it.'
    ),
    createPlainTextFaqItem(
        'What is the difference between JSON, JSON5, and JSONC?',
        'JSON is the strict standard: double-quoted keys and strings only, no comments, and no trailing commas. JSON5 extends it with comments, trailing commas, unquoted keys, and single-quoted strings for easier hand-editing. JSONC ("JSON with Comments") is plain JSON plus // and /* */ comments, commonly used in editor config files like tsconfig.json. This tool parses strict JSON, so JSON5 or JSONC input should be converted to JSON first.'
    ),
    createPlainTextFaqItem(
        'Is it safe to paste API keys or secrets into an online JSON formatter?',
        'With this tool, yes - all formatting and validation happens entirely in your browser via JavaScript, and no JSON you paste is ever sent to a server. That said, avoid pasting secrets into formatters you have not verified are client-side, since some tools upload input for server-side processing.'
    ),
    createPlainTextFaqItem(
        'How do I format JSON in VS Code or the terminal vs. online?',
        'In VS Code, select the JSON and press Shift+Alt+F (Shift+Option+F on macOS), or right-click and choose "Format Document". In a terminal, pipe it through a tool like "python -m json.tool" or "jq .". An online formatter like this one needs no install, works on any device, and adds features like tree view, key sorting, and error highlighting that most editors and CLI tools do not.'
    ),
    createPlainTextFaqItem(
        'How do I minify JSON, and why minify it?',
        'To minify JSON with this tool, choose the "Minified" indentation option and click "Format JSON" - the output collapses to a single line with no extra whitespace. Minifying reduces payload size for network transfer and storage, which matters for API responses and config files where every byte counts; pretty-printed JSON is for humans, minified JSON is for machines.'
    ),
    createPlainTextFaqItem(
        'What does a "trailing comma" or "expected property name" JSON error mean?',
        'Browsers word this error differently (for example "Expected property name or \'}\'" in Firefox, or "Expected double-quoted property name" in Chrome), but the cause is the same: the parser expected a quoted property name or a closing brace at that position and found something else instead - commonly a trailing comma before a closing brace (e.g. {"a":1,}) or a missing key. Enable "Auto fix" before formatting to have the tool correct common cases like trailing commas automatically, or use "Go to error" to jump to the exact spot and fix it manually.'
    ),
    createPlainTextFaqItem(
        'Is sharing a JSON Formatter link private?',
        'Yes. Clicking "Share" compresses your JSON and formatter settings and puts them in the URL\'s hash fragment (the part after #), which browsers never send to a server. JSON Schema text and the selected draft are intentionally not persisted or included in shared URLs.'
    )
];

export interface ToolHowToStep {
    name: string;
    text: string;
}

export const HOWTO_STEPS: ToolHowToStep[] = [
    {
        name: 'Enter JSON Data',
        text: 'Paste your JSON string into the input area, click "Upload File" to choose a local text file, or use the "Load Sample" button if you are just trying out the tool.'
    },
    {
        name: '(Optional) Update Configuration',
        text: 'Toggle the "Auto fix" checkbox to enable or disable automatic error correction, toggle "Sort keys" to enable or disable key sorting, pick an "Indent" option (2 spaces, 4 spaces, Tab, or Minified), and optionally expand JSON Schema validation to paste or upload a schema and choose a draft.'
    },
    {
        name: 'Validate and Format',
        text: 'Click "Format JSON" when no schema is present, or "Format & Validate" after adding a schema. Syntax validation always runs; schema validation then checks strict raw JSON against the selected or auto-detected Draft 7 or Draft 2020-12 schema.'
    },
    {
        name: 'Pick your preferred result view',
        text: 'Switch between tree view and plain text to inspect the formatted JSON the way you prefer.'
    },
    {
        name: 'Copy formatted JSON',
        text: 'Click "Copy Output" to copy the result after the tool confirms the operation succeeded.'
    },
    {
        name: 'Handle errors',
        text: 'If the JSON is invalid, the input is preserved and the error message indicates the issue so you can fix it quickly.'
    }
];

export const FEATURE_LIST: string[] = [
    'Pretty-print with selectable indentation',
    'Minify to a single line',
    'Alphabetical key sorting',
    'Syntax validation with line/column error detail',
    'Optional JSON Schema validation for Draft 7 and Draft 2020-12',
    'Auto fix for common JSON errors',
    'Copy to clipboard and download as .json',
    'Syntax highlighting',
    'Tree node expand/collapse',
    'Real-time size comparison',
    'Shareable URLs (compressed, client-side only)',
    'Upload or drop text files locally'
];

/**
 * Trailing-comma snippet for the Validate JSON online section.
 * No outer whitespace, so Format JSON (which trims the textarea) and
 * locateJsonError see the same characters. The status line and Go to error
 * label are whatever those functions return for this string today.
 */
export const VALIDATE_JSON_EXAMPLE_INPUT = '{\n  "name": "Ada",\n}';

const validateJsonExampleError = locateJsonError(VALIDATE_JSON_EXAMPLE_INPUT, false)!;

export const VALIDATE_JSON_EXAMPLE_ERROR_MESSAGE = validateJsonExampleError.message;
export const VALIDATE_JSON_EXAMPLE_LINE = validateJsonExampleError.line;
export const VALIDATE_JSON_EXAMPLE_COLUMN = validateJsonExampleError.column;
export const VALIDATE_JSON_EXAMPLE_STATUS = `Invalid JSON: ${validateJsonExampleError.message}`;
export const VALIDATE_JSON_EXAMPLE_GO_TO_ERROR = `Go to error (line ${validateJsonExampleError.line}, col ${validateJsonExampleError.column})`;

/** Pretty-printed repair with the page defaults: Auto fix on, Sort keys on, 2-space indent. */
export const VALIDATE_JSON_EXAMPLE_OUTPUT = formatJson({
    input: VALIDATE_JSON_EXAMPLE_INPUT,
    autoFix: true,
    sortKeys: true,
    indent: 2
}).formattedString;

/**
 * Compact API payload for the Beautify / Indent / Minify worked example.
 * Outputs below are whatever formatJson writes for the page defaults.
 */
export const BEAUTIFY_EXAMPLE_INPUT =
    '{"id":"ord_1842","status":"paid","total":49.5,"currency":"USD","customer":{"name":"Ada Lovelace","email":"ada@example.com"},"items":[{"sku":"NOTE-01","qty":2},{"sku":"PEN-03","qty":1}]}';

export const BEAUTIFY_EXAMPLE_PRETTY = formatJson({
    input: BEAUTIFY_EXAMPLE_INPUT,
    autoFix: true,
    sortKeys: true,
    indent: 2
}).formattedString;

export const BEAUTIFY_EXAMPLE_MINIFIED = formatJson({
    input: BEAUTIFY_EXAMPLE_INPUT,
    autoFix: true,
    sortKeys: true,
    indent: 'minify'
}).formattedString;

export interface CommonJsonErrorRow {
    id: string;
    error: string;
    broken: string;
    valid: string;
    autoFixRepairs: boolean;
    autoFixNote: string;
}

function autoFixProducesValidJson(broken: string, valid: string): boolean {
    try {
        const repaired = formatJson({
            input: broken,
            autoFix: true,
            sortKeys: false,
            indent: 2
        }).formattedString;
        const expected = formatJson({
            input: valid,
            autoFix: false,
            sortKeys: false,
            indent: 2
        }).formattedString;
        return repaired === expected;
    } catch {
        return false;
    }
}

function commonJsonErrorRow(
    row: Omit<CommonJsonErrorRow, 'autoFixRepairs'>
): CommonJsonErrorRow {
    return {
        ...row,
        autoFixRepairs: autoFixProducesValidJson(row.broken, row.valid)
    };
}

/** Frequent paste errors, with Auto Fix notes locked to formatJson today. */
export const COMMON_JSON_ERROR_ROWS: CommonJsonErrorRow[] = [
    commonJsonErrorRow({
        id: 'trailing-comma',
        error: 'Trailing comma',
        broken: '{"name":"Ada",}',
        valid: '{"name":"Ada"}',
        autoFixNote: 'Removes the extra comma before } or ].'
    }),
    commonJsonErrorRow({
        id: 'single-quotes',
        error: 'Single-quoted strings',
        broken: "{'name':'Ada'}",
        valid: '{"name":"Ada"}',
        autoFixNote: 'Rewrites single-quoted strings as double-quoted JSON strings.'
    }),
    commonJsonErrorRow({
        id: 'unquoted-keys',
        error: 'Unquoted property names',
        broken: '{name:"Ada"}',
        valid: '{"name":"Ada"}',
        autoFixNote: 'Adds double quotes around unquoted keys.'
    }),
    commonJsonErrorRow({
        id: 'line-comment',
        error: '// comments (JSONC / JSON5)',
        broken: '{"name":"Ada"} // user',
        valid: '{"name":"Ada"}',
        autoFixNote: 'Does not strip comments. Remove // and /* */ yourself.'
    }),
    commonJsonErrorRow({
        id: 'unescaped-newline',
        error: 'Unescaped newline in a string',
        broken: '{"note":"line1\nline2"}',
        valid: '{"note":"line1\\nline2"}',
        autoFixNote: 'Does not escape line breaks. Replace the newline with \\n.'
    }),
    commonJsonErrorRow({
        id: 'missing-comma-bracket',
        error: 'Missing comma or bracket',
        broken: '{"name":"Ada" "id":1}',
        valid: '{"name":"Ada","id":1}',
        autoFixNote: 'Does not insert a missing comma, }, or ]. Add the punctuation yourself.'
    })
];

export function JsonFormatterIntro(): JSX.Element {
    return (
        <section className="c-tool-article c-tool-article--intro c-surface-card" aria-labelledby="json-formatter-intro-heading">
            <div className="c-tool-article__content">
                <h2 id="json-formatter-intro-heading" className="c-tool-article__eyebrow">About This Tool</h2>
                <p className="c-tool-article__lead">
                    A JSON formatter is a tool that takes raw or minified JSON and rewrites it with indentation,
                    line breaks, and syntax highlighting so it is readable and easy to debug. Use one whenever you
                    need to inspect an API response, validate a config file, or track down a syntax error in JSON
                    that arrived as a single unreadable line. Syntax validation checks whether the text is JSON;
                    optional JSON Schema validation checks whether valid JSON matches a documented shape.
                </p>
                <p className="c-tool-article__lead">
                    Our free Online JSON Formatter beautifies raw JSON instantly, adding indentation and color
                    highlights so you can actually read it. Paste your JSON and get a clear, error-checked output
                    in seconds. Expand JSON Schema validation when you also want a first contract violation with
                    a JSON Pointer and source position. Bonus: it even sorts object keys alphabetically for consistency.
                </p>
            </div>
        </section>
    );
}

export function JsonFormatterArticle(): JSX.Element {
    return (
        <section className="c-tool-article c-surface-card" aria-labelledby="json-formatter-article-heading">
            <div className="c-tool-article__content">
                <h2 id="json-formatter-article-heading" className="c-tool-article__sr-only">JSON Formatter Guide</h2>

                <ToolArticleSection id="json-formatter-why" title="Why Use A JSON Formatter Tool?">
                    <ul>
                        <li>Human-readability: indentation and line breaks make JSON easier to understand.</li>
                        <li>Easier debugging: errors stand out when JSON is properly formatted.</li>
                        <li>Save time instead of trying to format with manually written code.</li>
                        <li>Can work offline once loaded. Tool input is processed locally and is not uploaded.</li>
                        <li>
                            Turn formatted JSON into YAML or XML with the{' '}
                            <a href={buildSiteHref('/data-format-converter/')}>Data Format Converter</a>, inspect JWT
                            payloads with the <a href={buildSiteHref('/jwt-decoder/')}>JWT Decoder</a>, or{' '}
                            <a href={buildSiteHref('/js-minifier/')}>minify the JavaScript</a> that consumes the file.
                            After you format, edit the tree in the{' '}
                            <a href={buildSiteHref('/json-editor/')}>JSON Editor</a> or compare two payloads with the{' '}
                            <a href={buildSiteHref('/diff-checker/')}>Diff Checker</a>.
                        </li>
                    </ul>

                    <div className="c-tool-article__cta-row">
                        <a className="c-button" href={SITE_BASE_URL}>
                            Explore More Dev Tools
                        </a>
                    </div>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-features" title="JSON Formatter Features">
                    <ul>
                        <li><strong>Pretty-print:</strong> Beautifies and formats JSON data with selectable indentation (2 spaces, 4 spaces, or Tab).</li>
                        <li><strong>Minify:</strong> Compacts JSON to a single line with no whitespace via the "Minified" indentation option.</li>
                        <li><strong>Key Sorting:</strong> Optionally sorts object keys alphabetically for consistent output.</li>
                        <li><strong>Syntax validation:</strong> Validates strict JSON syntax with detailed error messages, the exact line and column, and a &ldquo;Go to error&rdquo; jump that highlights the offending character in your input.</li>
                        <li><strong>JSON Schema validation:</strong> Optionally validates strict raw JSON against Draft 7 or Draft 2020-12. The schema draft is auto-detected from <code>$schema</code> (Draft 7 is the fallback), local fragment references are supported, and the first violation includes its JSON Pointer, rule, message, and source line/column.</li>
                        <li><strong>Auto Fix:</strong> Auto-fixes common JSON errors and is enabled by default.</li>
                        <li><strong>Copy to clipboard / Download:</strong> Copy formatted output with confirmation or download it as a <code>.json</code> file.</li>
                        <li><strong>Syntax highlighting:</strong> Color-coded keys and values improve readability in tree view.</li>
                        <li><strong>Tree Node Expand/Collapse:</strong> Expand or collapse nested objects and arrays while preserving structure, with Expand All / Collapse All controls.</li>
                        <li><strong>Size Comparison:</strong> Real-time size updates support bytes, KB, MB, and GB with accurate formatting.</li>
                        <li><strong>Shareable URLs:</strong> Click &ldquo;Share&rdquo; to copy a link with your JSON and settings compressed into the URL&rsquo;s hash fragment, so it never leaves your browser.</li>
                        <li><strong>Local file input:</strong> Click Upload File or drag a text file into the input; files are read in the browser and never uploaded.</li>
                    </ul>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-beautify" title="Beautify, Indent & Minify JSON: Worked Example">
                    <p>
                        Beautify, indent, and pretty-print all mean the same thing here: rewrite compact JSON
                        with line breaks and indentation so a person can read it. Paste a one-line API payload,
                        leave Auto fix and Sort keys checked, keep Indent on 2 spaces, and click Format JSON.
                        Those are the defaults. Sort keys starts on, so object keys come out alphabetically.
                    </p>
                    <p><strong>Compact input:</strong></p>
                    <pre><code>{BEAUTIFY_EXAMPLE_INPUT}</code></pre>
                    <p><strong>Beautified with 2-space indent:</strong></p>
                    <pre><code>{BEAUTIFY_EXAMPLE_PRETTY}</code></pre>
                    <p>
                        Choose 2 spaces for everyday reading, 4 spaces when nested objects need more room, or
                        Tab when the rest of the project already indents with tabs. Choose Minified when a
                        machine will send or store the payload and extra whitespace only adds bytes. With
                        Indent set to Minified, the same input becomes one line:
                    </p>
                    <p><strong>Minified output:</strong></p>
                    <pre><code>{BEAUTIFY_EXAMPLE_MINIFIED}</code></pre>
                    <p>
                        After the JSON is formatted, open it in the{' '}
                        <a href={buildSiteHref('/json-editor/')}>JSON Editor</a> to edit the tree, or paste two
                        formatted payloads into the{' '}
                        <a href={buildSiteHref('/diff-checker/')}>Diff Checker</a> to compare them.
                    </p>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-validate" title="Validate JSON online">
                    <p>
                        Every format run checks JSON syntax. Auto fix starts checked, so uncheck it when you
                        want the error instead of a repair. Paste this snippet and click Format JSON. The input
                        stays in the box. The status line is &ldquo;Invalid JSON:&rdquo; plus the JSON.parse
                        message. When that message includes a position, Go to error shows the line and column
                        taken from it. Here that position is the closing brace on line {VALIDATE_JSON_EXAMPLE_LINE},
                        column {VALIDATE_JSON_EXAMPLE_COLUMN}: a trailing comma on the previous line left the
                        parser expecting a quoted property name. The message text follows the browser&apos;s
                        JSON.parse. Go to error stays hidden when the message has no position.
                    </p>
                    <p><strong>Invalid JSON:</strong></p>
                    <pre><code>{VALIDATE_JSON_EXAMPLE_INPUT}</code></pre>
                    <p><strong>Status line:</strong></p>
                    <pre><code>{VALIDATE_JSON_EXAMPLE_STATUS}</code></pre>
                    <p><strong>Go to error:</strong></p>
                    <pre><code>{VALIDATE_JSON_EXAMPLE_GO_TO_ERROR}</code></pre>
                    <p>
                        Check Auto fix and click Format JSON again. Auto fix removes that trailing comma, then
                        the formatter pretty-prints with the selected indent. Sort keys starts on and does not
                        reorder this one-key object. With the default 2-space indent the plain-text output is:
                    </p>
                    <pre><code>{VALIDATE_JSON_EXAMPLE_OUTPUT}</code></pre>
                    <p>
                        Auto fix also turns single-quoted strings into double quotes and quotes unquoted keys.
                        It does not repair every syntax error. Optional JSON Schema validation is separate:
                        paste a Draft 7 or Draft 2020-12 schema and the button reads Format &amp; Validate.
                        The schema check uses the original text as strict JSON. If Auto fix was required, the
                        schema status says validation was not run until the source is valid JSON.
                    </p>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-common-errors" title="Common JSON Errors & How to Fix Them">
                    <p>
                        These are the syntax errors people paste most often. Auto fix starts checked and
                        repairs trailing commas, single-quoted strings, and unquoted keys before formatting.
                        It does not repair comments, unescaped newlines, or missing commas and brackets.
                        Uncheck Auto fix when you want the parser message instead of a repair. After a
                        successful format, the{' '}
                        <a href={buildSiteHref('/diff-checker/')}>Diff Checker</a> can compare the repaired
                        JSON with the original paste.
                    </p>
                    <div
                        className="jsonf-error-table-wrap"
                        role="region"
                        aria-label="Common JSON errors and how to fix them"
                        tabIndex={0}
                    >
                        <table className="jsonf-error-table">
                            <caption className="jsonf-error-table__caption">
                                Broken snippet, valid JSON, and whether Auto fix repairs the error
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Error</th>
                                    <th scope="col">Broken snippet</th>
                                    <th scope="col">Valid JSON</th>
                                    <th scope="col">Auto fix</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMMON_JSON_ERROR_ROWS.map((row) => (
                                    <tr key={row.id}>
                                        <th scope="row" data-label="Error">{row.error}</th>
                                        <td data-label="Broken snippet">
                                            <pre><code>{row.broken}</code></pre>
                                        </td>
                                        <td data-label="Valid JSON">
                                            <pre><code>{row.valid}</code></pre>
                                        </td>
                                        <td data-label="Auto fix">
                                            <strong>{row.autoFixRepairs ? 'Yes' : 'No'}</strong>
                                            {' '}
                                            {row.autoFixNote}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-how-to-use" title="How to Format JSON (Step-by-Step)">
                    <ol>
                        {HOWTO_STEPS.map((step) => (
                            <li key={step.name}>
                                <strong>{step.name}</strong>
                                <p>{step.text}</p>
                            </li>
                        ))}
                    </ol>

                    <p><strong>Example Input:</strong></p>
                    <pre><code>{`{"z":1,"a":{"d":2,"c":3},"b":[4,3,2]}`}</code></pre>

                    <p><strong>Example Output:</strong></p>
                    <pre><code>{`{
  "a": {
    "c": 3,
    "d": 2
  },
  "b": [
    4,
    3,
    2
  ],
  "z": 1
}`}</code></pre>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-limitations" title="JSON Formatter Current Limitations">
                    <ul>
                        <li>Large JSON files may impact performance.</li>
                        <li>Schema validation accepts Draft 7 and Draft 2020-12 only, with a 256 KiB schema limit, maximum schema depth of 100, and a five-second worker deadline.</li>
                        <li>Schema validation uses strict raw JSON. If Auto fix was needed to format the source, validation reports that it was not run until the source is valid JSON.</li>
                        <li>Only fragment-local <code>$ref</code>, <code>$defs</code>, and <code>definitions</code> are supported. External references are rejected without network requests.</li>
                        <li>The JSON Schema <code>format</code> keyword is treated as annotation only; it is not asserted.</li>
                        <li>The tool currently does not sort array elements and only sorts object keys.</li>
                        <li>Clipboard operations require a secure context such as HTTPS or localhost.</li>
                        <li>Does not preserve trailing commas.</li>
                        <li>Unicode characters in strings are not escaped or unescaped.</li>
                        <li>No support for JSON5 or JSON with comments (JSONC).</li>
                        <li>The auto-fix feature is not a full JSON5 parser and may not fix all syntax errors.</li>
                    </ul>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-error-handling" title="Error Handling">
                    <p>This JSON Formatter Tool provides specific error messages for common JSON syntax errors and, when a schema is supplied, the first actionable schema violation:</p>
                    <ul>
                        <li>Missing or extra commas</li>
                        <li>Unclosed brackets or braces</li>
                        <li>Invalid property names</li>
                        <li>Missing colons</li>
                        <li>Invalid values</li>
                    </ul>
                    <p>You will see syntax errors below the input area, including the line and column where the tool detected the issue. Schema diagnostics show the JSON Pointer, rule, message, and source line/column; use the jump action to select that location. Invalid schemas, unsupported drafts, external references, limits, and unavailable workers are reported without removing formatted output.</p>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-privacy" title="Privacy & Security">
                    <ul>
                        <li>100% client-side processing: JSON formatting and JSON Schema validation happen in your browser.</li>
                        <li>No tool-side storage or upload: JSON and schema text are not saved or transmitted by this formatter.</li>
                        <li>Offline support: formatting works without an internet connection once loaded; schema validation works after its lazy validator chunk has loaded.</li>
                        <li>Schema privacy: schema text and draft selection are not persisted and never appear in Share links.</li>
                        <li>Private sharing: the &ldquo;Share&rdquo; link stores only JSON and formatter settings in the URL&rsquo;s hash fragment, which browsers never send to a server.</li>
                    </ul>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-browser-support" title="Browser Support">
                    <ul>
                        <li><strong>Modern Browsers:</strong> Chrome, Firefox, Safari, Edge</li>
                        <li><strong>Requirements:</strong> JavaScript enabled</li>
                        <li><strong>Copy functionality:</strong> Primary support comes from the modern Clipboard API on HTTPS or localhost, with <code>execCommand</code> fallback for older browsers or HTTP contexts.</li>
                        <li><strong>Mobile Support:</strong> Fully responsive design with touch-friendly controls.</li>
                    </ul>
                </ToolArticleSection>

                <ToolArticleSection id="json-formatter-feedback" title="Feedback">
                    <p>
                        Please <a href="https://codesamplez.com/contact">contact us</a> for any bug report, feature
                        request, or feedback.
                    </p>
                </ToolArticleSection>

                <ToolTutorialLinks toolId="json-formatter" />

                <ToolArticleSection id="json-formatter-faqs" title="JSON Formatter FAQs">
                    <ToolFaqList items={FAQ_ITEMS} />
                </ToolArticleSection>
            </div>
        </section>
    );
}
