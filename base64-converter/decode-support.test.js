import Base64Codec from '../common/Base64Codec';
import {
    DECODE_SAMPLE_JSON_PAYLOAD,
    DECODE_SAMPLE_JSON_TEXT,
    DECODE_SAMPLE_PRESETS,
    DECODE_SAMPLE_TOKEN_PAYLOAD,
    DECODE_SAMPLE_TOKEN_TEXT,
    DECODE_SAMPLE_UTF8_PAYLOAD,
    DECODE_SAMPLE_UTF8_TEXT,
    describeDecodeFailure,
    inspectDecodeInput,
    repairDecodeInput
} from './decode-support';

describe('base64 decode support', () => {
    const codec = new Base64Codec();

    it('locks sample presets to payloads the codec writes and reads', () => {
        expect(codec.decodeText(DECODE_SAMPLE_UTF8_PAYLOAD, 'utf8')).toBe(DECODE_SAMPLE_UTF8_TEXT);
        expect(codec.decodeText(DECODE_SAMPLE_JSON_PAYLOAD, 'utf8')).toBe(DECODE_SAMPLE_JSON_TEXT);
        expect(codec.isBase64(DECODE_SAMPLE_TOKEN_PAYLOAD)).toBe(true);
        expect(codec.decodeText(DECODE_SAMPLE_TOKEN_PAYLOAD, 'utf8')).toBe(DECODE_SAMPLE_TOKEN_TEXT);
        expect(DECODE_SAMPLE_PRESETS).toHaveLength(3);
    });

    it('documents the decode rules the converter actually uses', () => {
        expect(codec.isBase64(DECODE_SAMPLE_UTF8_PAYLOAD.replace(/=+$/, ''))).toBe(true);
        expect(codec.decodeText(DECODE_SAMPLE_UTF8_PAYLOAD.replace(/=+$/, ''), 'utf8')).toBe(DECODE_SAMPLE_UTF8_TEXT);
        expect(codec.isBase64(`  ${DECODE_SAMPLE_UTF8_PAYLOAD}  `.trim())).toBe(true);

        const withSpace = `${DECODE_SAMPLE_UTF8_PAYLOAD.slice(0, 4)} ${DECODE_SAMPLE_UTF8_PAYLOAD.slice(4)}`;
        const withNewline = `${DECODE_SAMPLE_UTF8_PAYLOAD.slice(0, 4)}\n${DECODE_SAMPLE_UTF8_PAYLOAD.slice(4)}`;
        expect(codec.isBase64(withSpace)).toBe(false);
        expect(codec.isBase64(withNewline)).toBe(false);

        const inspection = inspectDecodeInput(withNewline);
        expect(inspection.hasInnerWhitespace).toBe(true);
        expect(describeDecodeFailure(withNewline)).toContain('spaces or line breaks');
        expect(describeDecodeFailure(withNewline)).toContain('URL-safe');
        expect(repairDecodeInput(withNewline)).toBe(DECODE_SAMPLE_UTF8_PAYLOAD);
        expect(codec.decodeText(repairDecodeInput(withNewline), 'utf8')).toBe(DECODE_SAMPLE_UTF8_TEXT);
    });
});
