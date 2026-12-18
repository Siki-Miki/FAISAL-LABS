import { describe, expect, it } from 'vitest';
import ar from '@/locales/ar/translation.json';
import en from '@/locales/en/translation.json';
import ja from '@/locales/ja/translation.json';
import ru from '@/locales/ru/translation.json';

const translations: Record<string, unknown> = { en, ar, ru, ja };

const flatten = (value: unknown, prefix = ''): Record<string, string> => {
  if (typeof value === 'string') {
    return { [prefix]: value };
  }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`Unsupported translation value at "${prefix}"`);
  }

  const result: Record<string, string> = {};
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    Object.assign(result, flatten(child, nextKey));
  }
  return result;
};

const flattenedByLocale = Object.fromEntries(
  Object.entries(translations).map(([locale, tree]) => [locale, flatten(tree)])
) as Record<string, Record<string, string>>;

const baseKeys = Object.keys(flattenedByLocale.en).sort();

const extractPlaceholders = (value: string): string[] =>
  Array.from(value.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g), (match) => match[1]).sort();

describe('i18n translation parity', () => {
  it('has identical translation keys in every locale', () => {
    for (const locale of Object.keys(flattenedByLocale)) {
      expect(Object.keys(flattenedByLocale[locale]).sort(), locale).toEqual(baseKeys);
    }
  });

  it('has a non-empty string value for every translation key', () => {
    for (const [locale, messages] of Object.entries(flattenedByLocale)) {
      for (const key of baseKeys) {
        expect(messages[key]?.trim(), `${locale}:${key}`).toBeTruthy();
      }
    }
  });

  it('keeps interpolation placeholders consistent across locales', () => {
    const baseMessages = flattenedByLocale.en;
    for (const [locale, messages] of Object.entries(flattenedByLocale)) {
      for (const key of baseKeys) {
        expect(
          extractPlaceholders(messages[key] ?? ''),
          `${locale}:${key}`
        ).toEqual(extractPlaceholders(baseMessages[key] ?? ''));
      }
    }
  });
});
