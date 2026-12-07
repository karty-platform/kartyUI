import { theme, type ThemeMode } from "./theme";

/**
 * The app's color field, as a spec.
 *
 * From `color-field.tsx` — a hex input with a live swatch: the label
 * above, a row with a 28px swatch and the hex text, a hint below.
 *
 * - Label: `surface.info`, regular 13/18. Hint: `text.body`, light
 *   12/16. Field stack: gap 8.
 * - Row: min-height 50, padding horizontal 12, radius 12, border 1
 *   `border.default`, background `surface.card`.
 * - Swatch: 28x28, radius 8, border 1 `border.default`; shows the
 *   color when the value is a valid hex, transparent otherwise.
 * - Input: `text.heading`, regular 16/24; placeholder in
 *   `surface.info`; the app capitalizes it as typed.
 *
 * The app opens its color-picker sheet when the swatch is tapped;
 * the picker itself is an app flow and is not in the package — the
 * wrappers expose `onSwatchPress` so the consumer opens their own.
 */

// Accepts #RGB, #RRGGBB or #RRGGBBAA (the swatch only previews valid values).
const HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export function isValidColor(value: string) {
  return HEX_COLOR.test(value.trim());
}

export interface ColorFieldStyleOptions {
  value: string;
}

export interface ColorFieldStyle {
  label: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
  row: {
    minHeight: number;
    paddingHorizontal: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    backgroundColor: string;
  };
  swatch: {
    width: number;
    height: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    backgroundColor: string;
  };
  input: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
  placeholderColor: string;
  hint: { color: string; fontSize: number; lineHeight: number; fontWeight: "300" };
}

export function colorFieldStyle(
  mode: ThemeMode,
  options: ColorFieldStyleOptions,
): ColorFieldStyle {
  const t = theme(mode).color;
  const valid = isValidColor(options.value);
  return {
    label: { color: t.surface.info, fontSize: 13, lineHeight: 18, fontWeight: "400" },
    row: {
      minHeight: 50,
      paddingHorizontal: 12,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: t.border.default,
      backgroundColor: t.surface.card,
    },
    swatch: {
      width: 28,
      height: 28,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: t.border.default,
      backgroundColor: valid ? options.value.trim() : "transparent",
    },
    input: { color: t.text.heading, fontSize: 16, lineHeight: 24, fontWeight: "400" },
    placeholderColor: t.surface.info,
    hint: { color: t.text.body, fontSize: 12, lineHeight: 16, fontWeight: "300" },
  };
}

export interface ColorFieldPropsBase {
  label: string;
  hint: string;
  value: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  /** Called when the swatch is tapped (the app opens its color picker). */
  onSwatchPress?: () => void;
}
