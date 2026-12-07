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
 *   action border, action text, medium 14/20.
 * - Danger (popup confirm): solid error background, heading text.
 * - Secondary (permission modal): filled card background, focus text.
 * - Disabled everywhere: opacity 0.4. Pressed everywhere: 0.72.
 *
 * The app's font is IBM Plex Sans Arabic; the package is font-agnostic
 * and only sets fontWeight, so consumers pass fontFamily through
 * `style` / `textStyle` if they want the exact face.
 */

export type ButtonVariant = "primary" | "secondary" | "outline" | "danger";
export type ButtonSize = "md" | "lg";
export type ButtonShape = "rounded" | "pill";

export interface ButtonStyleOptions {
  /** "primary" — solid action, the app's default CTA. */
  variant?: ButtonVariant;
  /** "md" — 48 high (dialog row); "lg" — 56 min-height (add profile). */
  size?: ButtonSize;
  /** "rounded" — 12px radius (dialog buttons); "pill" — 25px (scan/done). */
  shape?: ButtonShape;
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

export function buttonStyle(
  mode: ThemeMode,
  options: ButtonStyleOptions = {},
): ButtonStyle {
  const {
    variant = "primary",
    size = "md",
    shape = "rounded",
    disabled = false,
    pressed = false,
  } = options;
  const t = theme(mode);

  const pill = shape === "pill";
  const container: ButtonStyle["container"] = {
    backgroundColor: "transparent",
    borderColor: "transparent",
    borderWidth: 0,
    borderStyle: "solid",
    borderRadius: pill ? 25 : 12,
    paddingHorizontal: pill ? 20 : 16,
    opacity: disabled ? OPACITY_DISABLED : pressed ? OPACITY_PRESSED : 1,
    gap: 8,
  };
  if (size === "md") container.height = 48;
  else container.minHeight = 56;

  const label: ButtonStyle["label"] = {
    color: t.color.text.onAction,
    fontSize: 14,
    lineHeight: pill ? 20 : 24,
    fontWeight: pill ? "700" : "600",
  };

  switch (variant) {
    case "primary":
      container.backgroundColor = t.color.surface.action;
      break;
    case "secondary":
      container.backgroundColor = t.color.surface.card;
      label.color = t.color.text.focus;
      break;
    case "outline":
      container.borderColor = t.color.surface.action;
      container.borderWidth = 1.5;
      container.borderStyle = "dashed";
      label.color = t.color.text.action;
      label.fontWeight = "500";
      label.lineHeight = 20;
      break;
    case "danger":
      container.backgroundColor = t.color.surface.error;
      label.color = t.color.text.heading;
      break;
  }

  return { container, label, iconSize: 20, iconColor: label.color };
}

export interface ButtonPropsBase {
  /** Text label. */
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  /** Leading icon, by the app's PascalCase icon name. */
  icon?: IconName;
  disabled?: boolean;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
}
