import { theme, type ThemeMode } from "./theme";

/**
 * The app's checkbox, as a spec.
 *
 * From `checkbox.tsx` — the square selection box in the group editor
 * and the contacts-import sheet: an empty rounded square that fills
 * with the accent color and a check when selected. Stateless — the
 * parent owns the toggle.
 *
 * - 24x24, radius 10, border 2.
 * - Off: border `border.default`, background `surface.overlaySoft`.
 * - On: border `border.action`, background `surface.action`, a 16px
 *   Check icon in `onAction`.
 * - On + disabled (a locked-in selection, e.g. an already-imported
 *   contact): border and background both `surface.info`. Disabled
 *   only changes the checked look — an unchecked box has no disabled
 *   state in the app.
 */

export interface CheckboxStyleOptions {
  checked?: boolean;
  /** A locked-in selection; only affects the checked look. */
  disabled?: boolean;
}

export interface CheckboxStyle {
  box: {
    width: number;
    height: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    backgroundColor: string;
  };
  checkSize: number;
  checkColor: string;
}

export function checkboxStyle(
  mode: ThemeMode,
  options: CheckboxStyleOptions = {},
): CheckboxStyle {
  const { checked = false, disabled = false } = options;
  const t = theme(mode).color;
  const box: CheckboxStyle["box"] = {
    width: 24,
    height: 24,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: t.border.default,
    backgroundColor: t.surface.overlaySoft,
  };
  if (checked && disabled) {
    box.borderColor = t.surface.info;
    box.backgroundColor = t.surface.info;
  } else if (checked) {
    box.borderColor = t.border.action;
    box.backgroundColor = t.surface.action;
  }
  return { box, checkSize: 16, checkColor: t.text.onAction };
}

export interface CheckboxPropsBase {
  checked: boolean;
  /** A locked-in selection; only affects the checked look. */
  disabled?: boolean;
  /** Called when the box is tapped; omit for a non-pressable box. */
  onToggle?: () => void;
}
