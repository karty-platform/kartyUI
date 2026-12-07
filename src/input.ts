import type { ReactNode } from "react";

import { theme, type ThemeMode } from "./theme";
import type { ButtonIcon } from "./button";

/**
 * The app's input, as a spec.
 *
 * Like the Button, the app has no shared Input component — the input
 * is a pattern repeated inline across screens. This module captures
 * it so both platforms render the same input from the same numbers:
 *
 * - Field (card-form + branding profile — the same style twice):
 *   label above (info, 13/18, gap 8), box min-height 50, heading
 *   text 16/24, padding 12, radius 12, 1px default border, card
 *   background, placeholder in info (#7F7F7F).
 * - Modal input (group-form modal): height 48, 15/24, padding
 *   horizontal 14, radius 12, card background, no border,
 *   placeholder in body.
 * - Search bar (home): height 48, row with gap 6, padding 12,
 *   radius 16, overlay background, 15/24 text, placeholder in body,
 *   22px body-colored icons (filter / search / clear).
 * - Text area (card-form notes): min-height 110, top-aligned text.
 * - Locked/disabled: opacity 0.5. Error: a line of error-colored
 *   text (13/18) under the field.
 *
 * One addition the app does not have: a focus state. Focused, the
 * border turns action-colored (1.5px) on every variant.
 *
 * The app's font is IBM Plex Sans Arabic; the package is font-agnostic
 * and only sets fontWeight, so consumers pass fontFamily through
 * `style` / `textStyle` if they want the exact face.
 */

export type InputSize = "sm" | "md" | "lg";
export type InputVariant = "field" | "filled" | "search";

export interface InputStyleOptions {
  /** "sm" — 48 high (modal); "md" — 50 min-height (field); "lg" — 56. */
  size?: InputSize;
  /** "field" — bordered (card-form); "filled" — borderless card (modal); "search" — overlay, radius 16 (home bar). */
  variant?: InputVariant;
  disabled?: boolean;
  focused?: boolean;
  multiline?: boolean;
}

export interface InputStyle {
  /** Wrapper: label + box + error. */
  field: { gap: number };
  label: { color: string; fontSize: number; lineHeight: number };
  box: {
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    borderRadius: number;
    height?: number;
    minHeight?: number;
    paddingHorizontal: number;
    paddingVertical: number;
    gap: number;
    opacity: number;
  };
  text: { color: string; fontSize: number; lineHeight: number };
  placeholderColor: string;
  iconSize: number;
  iconColor: string;
  error: { color: string; fontSize: number; lineHeight: number };
}

const OPACITY_DISABLED = 0.5;

const SIZES: Record<
  InputSize,
  {
    height?: number;
    minHeight?: number;
    fontSize: number;
    lineHeight: number;
    paddingHorizontal: number;
    paddingVertical: number;
    iconSize: number;
  }
> = {
  // Modal input: 48 high, 15/24, padding horizontal 14.
  sm: { height: 48, fontSize: 15, lineHeight: 24, paddingHorizontal: 14, paddingVertical: 0, iconSize: 20 },
  // Field: min-height 50, 16/24, padding 12.
  md: { minHeight: 50, fontSize: 16, lineHeight: 24, paddingHorizontal: 12, paddingVertical: 12, iconSize: 20 },
  // Extrapolated from the Button's lg (56 min-height).
  lg: { minHeight: 56, fontSize: 16, lineHeight: 24, paddingHorizontal: 14, paddingVertical: 14, iconSize: 24 },
};

export function inputStyle(
  mode: ThemeMode,
  options: InputStyleOptions = {},
): InputStyle {
  const {
    size = "md",
    variant = "field",
    disabled = false,
    focused = false,
    multiline = false,
  } = options;
  const t = theme(mode).color;
  const s = SIZES[size];

  const box: InputStyle["box"] = {
    backgroundColor: t.surface.card,
    borderColor: t.border.default,
    borderWidth: variant === "field" ? 1 : 0,
    borderRadius: variant === "search" ? 16 : 12,
    paddingHorizontal: s.paddingHorizontal,
    paddingVertical: s.paddingVertical,
    gap: variant === "search" ? 6 : 8,
    opacity: disabled ? OPACITY_DISABLED : 1,
  };
  if (s.height !== undefined) box.height = s.height;
  if (s.minHeight !== undefined) box.minHeight = s.minHeight;
  if (variant === "search") {
    // The home bar is 48 high whatever the size — the size still
    // controls its text and padding.
    box.height = 48;
    delete box.minHeight;
  }
  if (variant === "search") box.backgroundColor = t.surface.overlay;
  if (focused) {
    box.borderColor = t.border.action;
    box.borderWidth = 1.5;
  }
  if (multiline) {
    box.minHeight = 110;
    box.paddingVertical = 12;
    delete box.height;
  }

  return {
    field: { gap: 8 },
    label: { color: t.surface.info, fontSize: 13, lineHeight: 18 },
    box,
    text: { color: t.text.heading, fontSize: s.fontSize, lineHeight: s.lineHeight },
    placeholderColor: variant === "field" ? t.surface.info : t.text.body,
    iconSize: variant === "search" ? 22 : s.iconSize,
    iconColor: t.text.body,
    error: { color: t.text.error, fontSize: 13, lineHeight: 18 },
  };
}

export interface InputPropsBase {
  /** Label above the field. */
  label?: string | ReactNode;
  placeholder?: string;
  size?: InputSize;
  variant?: InputVariant;
  startIcon?: ButtonIcon;
  endIcon?: ButtonIcon;
  /** Error message under the field, in error red. */
  error?: string;
  disabled?: boolean;
  /** Text area: min-height 110, top-aligned text. */
  multiline?: boolean;
}
