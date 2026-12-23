import { jest } from '@jest/globals';
import { fireEvent } from '@testing-library/dom';

const mockClearButtonInstances = [];
const mockCopyButtonInstances = [];

jest.mock('../common/notification-manager', () => ({
  NotificationManager: {
    show: jest.fn()
  }
}));

jest.mock('../common/app-shell/mountToolShell', () => ({
  mountToolShell: jest.fn()
}));

jest.mock('../common/DownloadManager', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => ({
    downloadFile: jest.fn()
  }))
}));

jest.mock('../common/clear-button/ClearButton', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => {
    const instance = {
      updateVisibility: jest.fn(),
      disconnect: jest.fn()
    };
    mockClearButtonInstances.push(instance);
    return instance;
  })
}));

jest.mock('../common/copy-button/CopyButton', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => {
    const instance = {
      updateVisibility: jest.fn(),
      forceUpdateVisibility: jest.fn(),
      wrapper: { hidden: false },
      disconnect: jest.fn()
    };
    mockCopyButtonInstances.push(instance);
    return instance;
  })
}));

import { mountToolShell } from '../common/app-shell/mountToolShell';
import { NotificationManager } from '../common/notification-manager';
import CopyButton from '../common/copy-button/CopyButton';
import { SITE_BASE_URL, buildSiteHref } from '../common/siteBaseUrl';
import { Base64ConverterToolUI } from './script';
import {
  DECODE_SAMPLE_JSON_TEXT,
  DECODE_SAMPLE_TOKEN_TEXT,
  DECODE_SAMPLE_UTF8_PAYLOAD,
  DECODE_SAMPLE_UTF8_TEXT
} from './decode-support';

describe('Base64 Converter Preact runtime', () => {
  const flush = () => Promise.resolve();
  const flushEffects = async () => {
    await flush();
    await flush();
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockClearButtonInstances.length = 0;
    mockCopyButtonInstances.length = 0;
    document.body.innerHTML = '<div id="base64converter-app"></div>';
  });

  it('renders app markup and initializes default controls', async () => {
    const ui = new Base64ConverterToolUI();
    await flushEffects();

    expect(ui.converter).toBeTruthy();
    expect(document.getElementById('base64converter-input')).not.toBeNull();
    expect(document.getElementById('base64converter-result')).not.toBeNull();
    expect(document.getElementById('base64converter-mode')?.value).toBe('auto');
    expect(document.getElementById('base64converter-encoding')?.value).toBe('utf8');
    expect(document.getElementById('base64converter-download-decoded')?.disabled).toBe(true);
    expect(document.getElementById('base64converter-image-preview')?.hidden).toBe(true);
    expect(document.getElementById('base64converter-swap')?.disabled).toBe(true);
    expect(document.querySelectorAll('#base64converter-tool h1')).toHaveLength(0);
    expect(document.querySelector('.c-workbench.c-workbench--two-col')).not.toBeNull();
    expect(document.getElementById('base64converter-preset-utf8')).not.toBeNull();
    expect(document.getElementById('base64converter-preset-json')).not.toBeNull();
    expect(document.getElementById('base64converter-preset-token')).not.toBeNull();
    expect(window.base64ConverterInstance).toBe(ui.converter);
  });

  it('encodes and decodes text through rendered controls', async () => {
    new Base64ConverterToolUI();
    await flushEffects();

    const input = document.getElementById('base64converter-input');
    const result = document.getElementById('base64converter-result');
    const mode = document.getElementById('base64converter-mode');
    const convert = document.getElementById('base64converter-convert');

    fireEvent.input(input, { target: { value: 'Hello World' } });
    mode.value = 'encode';
    fireEvent.click(convert);
    await flushEffects();

    expect(result.textContent).toBe('SGVsbG8gV29ybGQ=');
    expect(NotificationManager.show).toHaveBeenCalledWith('Encoded using utf8', 2000, { type: 'success' });

    fireEvent.input(input, { target: { value: 'SGVsbG8gV29ybGQ=' } });
    mode.value = 'decode';
    fireEvent.click(convert);
    await flushEffects();

    expect(result.textContent).toBe('Hello World');
    expect(document.getElementById('base64converter-download-decoded')?.disabled).toBe(false);
  });

  it('swaps rendered panel values and toggles the conversion mode', async () => {
    new Base64ConverterToolUI();
    await flushEffects();

    const input = document.getElementById('base64converter-input');
    const result = document.getElementById('base64converter-result');
    const mode = document.getElementById('base64converter-mode');
    const convert = document.getElementById('base64converter-convert');
    const swap = document.getElementById('base64converter-swap');

    fireEvent.input(input, { target: { value: 'Hello World' } });
    mode.value = 'auto';
    fireEvent.click(convert);
    await flushEffects();

    expect(swap.disabled).toBe(false);
    fireEvent.click(swap);

    expect(input.value).toBe('SGVsbG8gV29ybGQ=');
    expect(result.value).toBe('Hello World');
    expect(mode.value).toBe('decode');
  });

  it('supports rendered ucs2 encoding option values', async () => {
    new Base64ConverterToolUI();
    await flushEffects();

    const input = document.getElementById('base64converter-input');
    const mode = document.getElementById('base64converter-mode');
    const encoding = document.getElementById('base64converter-encoding');
    const convert = document.getElementById('base64converter-convert');
    const result = document.getElementById('base64converter-result');

    fireEvent.input(input, { target: { value: 'Hello' } });
    mode.value = 'encode';
    encoding.value = 'ucs2';
    fireEvent.click(convert);
    await flushEffects();

    expect(result.textContent).toBe('SABlAGwAbABvAA==');
  });

  it('decodes each sample preset and recovers from wrapped Base64', async () => {
    new Base64ConverterToolUI();
    await flushEffects();

    fireEvent.click(document.getElementById('base64converter-preset-utf8'));
    await flushEffects();
    expect(document.getElementById('base64converter-result').value).toBe(DECODE_SAMPLE_UTF8_TEXT);
    expect(document.getElementById('base64converter-mode').value).toBe('decode');

    fireEvent.click(document.getElementById('base64converter-preset-json'));
    await flushEffects();
    expect(document.getElementById('base64converter-result').value).toBe(DECODE_SAMPLE_JSON_TEXT);

    fireEvent.click(document.getElementById('base64converter-preset-token'));
    await flushEffects();
    expect(document.getElementById('base64converter-result').value).toBe(DECODE_SAMPLE_TOKEN_TEXT);

    const input = document.getElementById('base64converter-input');
    input.value = `${DECODE_SAMPLE_UTF8_PAYLOAD.slice(0, 4)}\n${DECODE_SAMPLE_UTF8_PAYLOAD.slice(4)}`;
    document.getElementById('base64converter-mode').value = 'decode';
    fireEvent.click(document.getElementById('base64converter-convert'));
    await flushEffects();

    expect(document.getElementById('base64converter-status').textContent).toContain('spaces or line breaks');
    expect(document.getElementById('base64converter-recovery').hidden).toBe(false);

    fireEvent.click(document.getElementById('base64converter-fix-decode'));
    await flushEffects();
    expect(document.getElementById('base64converter-result').value).toBe(DECODE_SAMPLE_UTF8_TEXT);
    expect(document.getElementById('base64converter-recovery').hidden).toBe(true);
  });

  it('syncs mode tabs, copies output, and hides the empty-state wrapper', async () => {
    new Base64ConverterToolUI();
    await flushEffects();

    const decodeTab = document.getElementById('base64converter-mode-decode');
    fireEvent.click(decodeTab);
    expect(document.getElementById('base64converter-mode').value).toBe('decode');
    expect(decodeTab.getAttribute('aria-selected')).toBe('true');

    decodeTab.removeAttribute('data-b64-mode');
    fireEvent.click(decodeTab);
    expect(document.getElementById('base64converter-mode').value).toBe('auto');

    const mode = document.getElementById('base64converter-mode');
    mode.value = 'encode';
    fireEvent.change(mode);
    expect(document.getElementById('base64converter-mode-encode').getAttribute('aria-selected')).toBe('true');

    const result = document.getElementById('base64converter-result');
    const wrapper = document.createElement('div');
    wrapper.className = 'copy-button-wrapper';
    result.parentNode.insertBefore(wrapper, result);
    wrapper.appendChild(result);

    const input = document.getElementById('base64converter-input');
    const convert = document.getElementById('base64converter-convert');
    fireEvent.click(convert);
    await flushEffects();
    expect(document.getElementById('base64converter-empty-state').hidden).toBe(false);
    expect(wrapper.hidden).toBe(true);

    fireEvent.input(input, { target: { value: 'Hello World' } });
    mode.value = 'encode';
    fireEvent.click(convert);
    await flushEffects();
    expect(document.getElementById('base64converter-empty-state').hidden).toBe(true);
    expect(wrapper.hidden).toBe(false);
    expect(result.value).toBe('SGVsbG8gV29ybGQ=');

    const copyButton = document.getElementById('base64converter-copy-output');
    Object.defineProperty(global.navigator, 'clipboard', {
      value: { writeText: jest.fn().mockResolvedValue(undefined) },
      writable: true,
      configurable: true
    });
    jest.useFakeTimers();
    fireEvent.click(copyButton);
    await flushEffects();
    expect(copyButton.textContent).toBe('Copied!');
    jest.advanceTimersByTime(1200);
    expect(copyButton.textContent).toBe('Copy');
    jest.useRealTimers();

    result.value = '';
    fireEvent.click(copyButton);
    await flushEffects();
    expect(copyButton.textContent).toBe('Copy');

    result.value = 'SGVsbG8gV29ybGQ=';
    navigator.clipboard.writeText.mockRejectedValue(new Error('denied'));
    document.execCommand = jest.fn(() => false);
    fireEvent.click(copyButton);
    await flushEffects();
    await flushEffects();
    expect(NotificationManager.show).toHaveBeenCalledWith(
      expect.stringContaining('Failed to copy output.'),
      3000,
      { type: 'error' }
    );
  });

  it('uses prerendered root fallback and throws if no root exists', async () => {
    document.body.innerHTML = '<div id="base64converter-tool"></div>';
    new Base64ConverterToolUI('#missing-root');
    await flushEffects();

    expect(document.getElementById('base64converter-convert')).not.toBeNull();

    document.body.innerHTML = '';
    expect(() => new Base64ConverterToolUI()).toThrow('Base64 Converter root element not found');
  });

  it('bootstraps shell and app on DOMContentLoaded', async () => {
    document.body.innerHTML = `
      <div id="app-shell-header"></div>
      <div id="base64converter-app"></div>
      <div id="app-shell-footer"></div>
    `;

    document.dispatchEvent(new Event('DOMContentLoaded'));
    await flushEffects();

    expect(mountToolShell).toHaveBeenCalledWith(expect.objectContaining({
      title: 'Base64 Decode & Encode'
    }));
    expect(document.getElementById('base64converter-convert')).not.toBeNull();
    expect(window.base64ConverterInstance).toBeTruthy();
  });

  it('logs and falls back when app bootstrap throws once', async () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    CopyButton.mockImplementationOnce(() => {
      throw new Error('copy button init failed');
    });

    document.body.innerHTML = `
      <div id="app-shell-header"></div>
      <div id="base64converter-app"></div>
      <div id="app-shell-footer"></div>
    `;

    document.dispatchEvent(new Event('DOMContentLoaded'));
    await flushEffects();

    expect(consoleErrorSpy).toHaveBeenCalledWith('Base64 converter UI bootstrap failed:', expect.any(Error));
    expect(document.getElementById('base64converter-convert')).not.toBeNull();
    expect(window.base64ConverterInstance).toBeTruthy();

    consoleErrorSpy.mockRestore();
  });
});
