/** Digits in groups of three, e.g. `1,234.5`, `1.234,5`, `1 234`. Captures the group separator. */
const GROUPED_NUMBER = /^[+-]?[1-9]\d{0,2}(?:([.,\s'’])\d{3}(?:\1\d{3})*)(?:(?!\1)[.,]\d*)?$/;
/** `1,234` or `1.234`: the separator could mean thousands or decimals. */
const AMBIGUOUS_NUMBER = /^[+-]?\d{1,3}[.,]\d{3}$/;

const groupsWithComma = (locale?: string) =>
  new Intl.NumberFormat(locale).format(1234567).includes(',');

function toPlainNumber(text: string, locale?: string): string {
  const separator = GROUPED_NUMBER.exec(text)?.[1];
  // A lone dot is always a decimal point, because that is how the inputs show existing values
  // (`String(1.234)`). A lone comma follows the locale: thousands in English, decimals in Turkish.
  const isGrouped =
    separator !== undefined &&
    (!AMBIGUOUS_NUMBER.test(text) || (separator === ',' && groupsWithComma(locale)));
  return (isGrouped ? text.split(separator).join('') : text).replace(',', '.');
}

/**
 * Parses user-typed numbers. Accepts a comma as decimal separator (common on Turkish and
 * other European keyboards) and thousands separators. `locale` (default: the device's) only
 * decides what `1,234` means. Returns `undefined` for blank or invalid input.
 */
export function parseNumberInput(text: string, locale?: string): number | undefined {
  const trimmed = text.trim();
  if (trimmed === '') return undefined;
  const value = Number(toPlainNumber(trimmed, locale));
  return Number.isFinite(value) ? value : undefined;
}

/** Sentinel for an edit that should be discarded. */
export const INVALID_EDIT = Symbol('invalid-edit');

/**
 * Converts edited cell text back to the type of the original value, so a number column
 * stays numeric. Invalid numbers yield `INVALID_EDIT` and the edit is dropped.
 */
export function parseEditedValue(text: string, original: unknown): unknown {
  if (typeof original === 'number') {
    const value = parseNumberInput(text);
    return value === undefined ? INVALID_EDIT : value;
  }
  return text;
}
