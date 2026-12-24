import { INVALID_EDIT, parseEditedValue, parseNumberInput } from '../edit';

describe('parseNumberInput', () => {
  it.each([
    ['12', 12],
    [' 7.5 ', 7.5],
    ['7,5', 7.5],
    ['-3', -3],
    ['', undefined],
    ['abc', undefined],
    ['-', undefined],
    // Values as the inputs show them (`String(value)`) must survive unchanged.
    ['1.234', 1.234],
    ['0.125', 0.125],
    ['1e-7', 1e-7],
    ['1234.5678', 1234.5678],
  ])('%p → %p', (text, expected) => expect(parseNumberInput(text)).toBe(expected));

  it.each([
    ['1.234,56', 1234.56],
    ['1,234.56', 1234.56],
    ['-1,234,567', -1234567],
    ['1.234.567', 1234567],
    ['1 250', 1250],
    ['1\u00a0250,5', 1250.5],
    ["1'250.5", 1250.5],
    ['0,125', 0.125],
    ['1234,567', 1234.567],
    ['1,23,4', undefined],
    ['1.234,56,7', undefined],
  ])('reads separators the same in every locale: %p → %p', (text, expected) => {
    expect(parseNumberInput(text, 'en-US')).toBe(expected);
    expect(parseNumberInput(text, 'tr-TR')).toBe(expected);
  });

  it('reads a lone comma before three digits the way the locale does', () => {
    expect(parseNumberInput('1,234', 'en-US')).toBe(1234);
    expect(parseNumberInput('1,234', 'tr-TR')).toBe(1.234);
    expect(parseNumberInput('1,234', 'fr-FR')).toBe(1.234);
  });
});

describe('parseEditedValue', () => {
  it('keeps number columns numeric', () => {
    expect(parseEditedValue('8,25', 7.15)).toBe(8.25);
    expect(parseEditedValue('oops', 7.15)).toBe(INVALID_EDIT);
    expect(parseEditedValue('', 7.15)).toBe(INVALID_EDIT);
  });

  it('returns text for other columns', () => {
    expect(parseEditedValue('new', 'old')).toBe('new');
    expect(parseEditedValue('x', null)).toBe('x');
  });
});
