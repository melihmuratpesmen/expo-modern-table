import { blendColor, darkenColor } from '../color';

describe('darkenColor', () => {
  it('darkens 6- and 3-digit hex colors', () => {
    expect(darkenColor('#ffffff', 20)).toBe('#ebebeb');
    expect(darkenColor('#fff', 20)).toBe('#ebebeb');
  });

  it('clamps at zero and keeps alpha', () => {
    expect(darkenColor('#0a0a0a', 20)).toBe('#000000');
    expect(darkenColor('#ffffff80', 20)).toBe('#ebebeb80');
  });

  it('returns non-hex colors unchanged', () => {
    expect(darkenColor('rgba(0, 0, 0, 0.5)', 20)).toBe('rgba(0, 0, 0, 0.5)');
    expect(darkenColor('red', 20)).toBe('red');
  });
});

describe('blendColor', () => {
  it('flattens a translucent color onto an opaque base', () => {
    expect(blendColor('rgba(79, 70, 229, 0.2)', '#111827')).toBe('rgba(29, 33, 77, 1)');
    expect(blendColor('#ffffff80', '#000')).toBe('rgba(128, 128, 128, 1)');
    expect(blendColor('transparent', '#111827')).toBe('rgba(17, 24, 39, 1)');
  });

  it('returns opaque colors unchanged', () => {
    expect(blendColor('#eff6ff', '#ffffff')).toBe('#eff6ff');
    expect(blendColor('red', '#ffffff')).toBe('red');
  });

  it('keeps the remaining translucency when the base is translucent too', () => {
    expect(blendColor('rgba(255, 0, 0, 0.6)', 'rgba(255, 0, 0, 0.6)')).toBe(
      'rgba(255, 0, 0, 0.84)'
    );
    expect(blendColor('transparent', 'transparent')).toBe('transparent');
  });

  it('returns colors it cannot resolve unchanged', () => {
    expect(blendColor('not-a-color', '#ffffff')).toBe('not-a-color');
    expect(blendColor('rgba(0, 0, 0, 0.5)', 'not-a-color')).toBe('rgba(0, 0, 0, 0.5)');
  });
});
