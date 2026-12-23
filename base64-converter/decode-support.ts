import Base64Codec from '../common/Base64Codec';

const codec = new Base64Codec();

export const DECODE_SAMPLE_UTF8_TEXT = 'Hello 🌍';
export const DECODE_SAMPLE_JSON_TEXT = '{"name":"Ada","role":"decoder"}';
export const DECODE_SAMPLE_TOKEN_TEXT = '{"sub":"123","name":"Ada Lovelace"}';

export const DECODE_SAMPLE_UTF8_PAYLOAD = codec.encodeText(DECODE_SAMPLE_UTF8_TEXT, 'utf8');
export const DECODE_SAMPLE_JSON_PAYLOAD = codec.encodeText(DECODE_SAMPLE_JSON_TEXT, 'utf8');
export const DECODE_SAMPLE_TOKEN_PAYLOAD = codec.encodeBase64Url(DECODE_SAMPLE_TOKEN_TEXT);

export interface DecodeSamplePreset {
    id: string;
    label: string;
    hint: string;
    payload: string;
    decoded: string;
}

export const DECODE_SAMPLE_PRESETS: readonly DecodeSamplePreset[] = [
    {
        id: 'utf8',
        label: 'UTF-8 text',
        hint: 'Decode Unicode text',
        payload: DECODE_SAMPLE_UTF8_PAYLOAD,
        decoded: DECODE_SAMPLE_UTF8_TEXT
    },
    {
        id: 'json',
        label: 'JSON payload',
        hint: 'Decode Base64 JSON',
        payload: DECODE_SAMPLE_JSON_PAYLOAD,
        decoded: DECODE_SAMPLE_JSON_TEXT
    },
    {
        id: 'token',
        label: 'Base64URL token',
        hint: 'Decode a URL-safe payload',
        payload: DECODE_SAMPLE_TOKEN_PAYLOAD,
        decoded: DECODE_SAMPLE_TOKEN_TEXT
    }
];

export interface DecodeInputInspection {
    trimmed: string;
    compact: string;
    hasInnerWhitespace: boolean;
    hasUrlSafeChars: boolean;
    hasPadding: boolean;
    paddingLengthWrong: boolean;
    missingPadding: boolean;
}

export function inspectDecodeInput(raw: string): DecodeInputInspection {
    const trimmed = String(raw || '').trim();
    const compact = trimmed.replace(/\s+/g, '');
    const hasPadding = compact.includes('=');
    const body = compact.replace(/=+$/g, '');

    return {
        trimmed,
        compact,
        hasInnerWhitespace: /\s/.test(trimmed),
        hasUrlSafeChars: /[-_]/.test(compact),
        hasPadding,
        paddingLengthWrong: hasPadding && compact.length % 4 !== 0,
        missingPadding: !hasPadding && body.length % 4 !== 0
    };
}

/**
 * Repair the common paste problems this decoder still rejects:
 * internal whitespace, URL-safe alphabet, and padding that is present
 * but the wrong length. Omitted padding and `-`/`_` already decode.
 */
export function repairDecodeInput(raw: string): string {
    const compact = String(raw || '').replace(/\s+/g, '');
    const standard = compact.replace(/-/g, '+').replace(/_/g, '/');
    const body = standard.replace(/=+$/g, '');
    const pad = (4 - (body.length % 4)) % 4;
    return body + '='.repeat(pad);
}

export function describeDecodeFailure(raw: string): string {
    const inspection = inspectDecodeInput(raw);
    const hints: string[] = [];

    if (inspection.hasInnerWhitespace) {
        hints.push('Remove spaces or line breaks inside the payload. Only leading and trailing whitespace is trimmed.');
    }

    if (inspection.paddingLengthWrong) {
        hints.push('The `=` padding is the wrong length. Restore padding so the string length is a multiple of 4.');
    } else if (inspection.missingPadding) {
        hints.push('This page restores omitted `=` padding when the string has none. If padding is present but incomplete, fix it and decode again.');
    } else {
        hints.push('If `=` padding is missing, this page restores it. Padding that is present but the wrong length still fails.');
    }

    if (inspection.hasUrlSafeChars) {
        hints.push('URL-safe `-` and `_` are accepted and mapped back to `+` and `/`.');
    } else {
        hints.push('URL-safe `-` and `_` are accepted. Other characters outside A–Z, a–z, 0–9, `+`, `/`, and `=` are not.');
    }

    return `Could not decode this Base64. ${hints.join(' ')} Use Fix and decode to strip whitespace and restore padding.`;
}
