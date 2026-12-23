import { processColor } from 'react-native';

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/**
 * Darkens a hex color (`#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`) by subtracting `amount`
 * (0–255) from each channel. Non-hex colors (rgba(), named colors, …) are returned as-is.
 */
export function darkenColor(color: string, amount: number): string {
  if (!HEX_COLOR.test(color)) return color;

  let hex = color.slice(1);
  if (hex.length <= 4) hex = [...hex].map(c => c + c).join('');

  const channels = [0, 2, 4].map(i =>
    Math.max(0, parseInt(hex.slice(i, i + 2), 16) - amount)
      .toString(16)
      .padStart(2, '0')
  );
  const alpha = hex.length === 8 ? hex.slice(6) : '';
  return `#${channels.join('')}${alpha}`;
}

/**
 * The color seen when a translucent `color` is painted over `base`, so a cell can look the same
 * without letting content behind it show through. Opaque colors, and colors that can't be
 * resolved in JS (e.g. `PlatformColor`), are returned as-is.
 */
export function blendColor(color: string, base: string): string {
  const top = processColor(color);
  const bottom = processColor(base);
  if (typeof top !== 'number' || typeof bottom !== 'number') return color;

  // Processed colors are 0xAARRGGBB.
  const topAlpha = (top >>> 24) / 255;
  if (topAlpha === 1) return color;
  const bottomWeight = ((bottom >>> 24) / 255) * (1 - topAlpha);
  const alpha = topAlpha + bottomWeight;
  if (alpha === 0) return color;

  const [r, g, b] = [16, 8, 0].map(shift =>
    Math.round(
      (((top >>> shift) & 0xff) * topAlpha + ((bottom >>> shift) & 0xff) * bottomWeight) / alpha
    )
  );
  return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(3))})`;
}
