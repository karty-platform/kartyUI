import type { ReactNode } from "react";

import { theme, type ThemeMode } from "./theme";
import type { IconName } from "./icons";

/**
 * The app's button, as a spec.
 *
 * The app has no shared Button component — the button is a pattern
 * repeated inline across screens. This module captures the pattern so
 * both platforms render the same button from the same numbers:
 *
 * - Dialog CTA (contacts-permission-modal, use-popup, group-form
 *   modal — the same style three times): height 48, radius 12, solid
 *   action background, on-action text, semibold 14/24.
 * - Pill CTA (scan permission/image buttons, color-picker done):
 *   min-height 44–50, radius 25, solid action background, on-action
 *   text, bold 14/20.
 * - Dashed outline (card-form "add profile" / "add new"): 1.5 dashed
 *   action border, action text, medium 14/20. The app's outlines are
 *   dashed, so `dashed` defaults to true; pass `dashed={false}` for
 *   a solid outline.
 * - Danger (popup confirm): solid error background, heading text.
 * - Secondary (permission modal): filled card background, focus text.
 * - Disabled everywhere: opacity 0.4. Pressed everywhere: 0.72.
 *
 * The app's font is IBM Plex Sans Arabic; the package is font-agnostic
 * and only sets fontWeight, so consumers pass fontFamily through
 * `style` / `textStyle` if they want the exact face.
 */

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonColor =
  | "primary"
  | "secondary"
  | "neutral"
  | "error"
  | "warning"
  | "success";
export type ButtonVariant = "fill" | "outline" | "ghost";
export type ButtonShape = "rounded" | "pill";

/**
 * A button icon: a package icon name, or any SVG/element of your own
 * (use currentColor so it takes the button's icon color), or null.
 */
export type ButtonIcon = IconName | ReactNode;

export interface ButtonStyleOptions {
  /** "sm" — 44 high; "md" — 48 (dialog row); "lg" — 56 min-height. */
  size?: ButtonSize;
  color?: ButtonColor;
  variant?: ButtonVariant;
  /** "rounded" — 12px radius (dialog buttons); "pill" — 25px (scan/done). */
  shape?: ButtonShape;
  /** Outline only. Defaults to true — the app's outlines are dashed. */
  dashed?: boolean;
  disabled?: boolean;
  pressed?: boolean;
}

export interface ButtonStyle {
  container: {
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    borderStyle: "solid" | "dashed";
    borderRadius: number;
    height?: number;
    minHeight?: number;
    paddingHorizontal: number;
    opacity: number;
    gap: number;
  };
  label: {
    color: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: "500" | "600" | "700";
  };
  /** Icon size in px, and the color it should take (== label color). */
  iconSize: number;
  iconColor: string;
}

const OPACITY_DISABLED = 0.4;
const OPACITY_PRESSED = 0.72;

const SIZES: Record<
  ButtonSize,
  {
    height?: number;
    minHeight?: number;
    fontSize: number;
    lineHeight: number;
    paddingHorizontal: number;
    iconSize: number;
    gap: number;
  }
> = {
  // 44 = scan permission button / group chip height; 13/18 = chip text.
  sm: { height: 44, fontSize: 13, lineHeight: 18, paddingHorizontal: 14, iconSize: 16, gap: 6 },
  // 48 = dialog actions row; 14/24 = dialog button text.
  md: { height: 48, fontSize: 14, lineHeight: 24, paddingHorizontal: 16, iconSize: 20, gap: 8 },
  // 56 = card-form "add profile"; 15/22 = color-picker done text.
  lg: { minHeight: 56, fontSize: 15, lineHeight: 22, paddingHorizontal: 20, iconSize: 24, gap: 8 },
};

export function buttonStyle(
  mode: ThemeMode,
  options: ButtonStyleOptions = {},
): ButtonStyle {
  const {
    size = "md",
    color = "primary",
    variant = "fill",
    shape = "rounded",
    dashed = true,
    disabled = false,
    pressed = false,
  } = options;
  const t = theme(mode).color;
  const s = SIZES[size];

  // Each color is a fill pair (background + text on it) plus the accent
  // used for outline borders/text and ghost text — all from the tokens.
  const colors: Record<
    ButtonColor,
    { fillBg: string; fillText: string; accent: string; border: string }
  > = {
    primary: { fillBg: t.surface.action, fillText: t.text.onAction, accent: t.text.action, border: t.border.action },
    secondary: { fillBg: t.surface.info, fillText: t.text.onInfo, accent: t.text.info, border: t.border.info },
    neutral: { fillBg: t.surface.card, fillText: t.text.focus, accent: t.text.focus, border: t.border.default },
    error: { fillBg: t.surface.error, fillText: t.text.onError, accent: t.text.error, border: t.border.error },
    warning: { fillBg: t.surface.warning, fillText: t.text.onWarning, accent: t.text.warning, border: t.border.warning },
    success: { fillBg: t.surface.success, fillText: t.text.onSuccess, accent: t.text.success, border: t.border.success },
  };
  const c = colors[color];

  const pill = shape === "pill";
  const container: ButtonStyle["container"] = {
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderWidth: 0,
    borderStyle: "solid",
    borderRadius: pill ? 25 : 12,
    paddingHorizontal: s.paddingHorizontal,
    opacity: disabled ? OPACITY_DISABLED : pressed ? OPACITY_PRESSED : 1,
    gap: s.gap,
  };
  if (s.height !== undefined) container.height = s.height;
  if (s.minHeight !== undefined) container.minHeight = s.minHeight;

  const label: ButtonStyle["label"] = {
    color: c.fillText,
    fontSize: s.fontSize,
    // The app's md pill (scan) and md outline (add profile) texts are
    // 14/20; the md dialog text is 14/24.
    lineHeight: size === "md" && (pill || variant === "outline") ? 20 : s.lineHeight,
    fontWeight: pill ? "700" : "600",
  };

  switch (variant) {
    case "fill":
      container.backgroundColor = c.fillBg;
      break;
    case "outline":
      container.borderColor = c.border;
      container.borderWidth = 1.5;
      container.borderStyle = dashed ? "dashed" : "solid";
      label.color = c.accent;
      label.fontWeight = "500";
      break;
    case "ghost":
      label.color = c.accent;
      break;
  }

  return { container, label, iconSize: s.iconSize, iconColor: label.color };
}

export interface ButtonPropsBase {
  /** Text label, any node, or null for an icon-only button. */
  label?: string | ReactNode;
  size?: ButtonSize;
  color?: ButtonColor;
  variant?: ButtonVariant;
  shape?: ButtonShape;
  /** Outline only — whether the border is dashed. Defaults to true. */
  dashed?: boolean;
  startIcon?: ButtonIcon;
  endIcon?: ButtonIcon;
  disabled?: boolean;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
}
