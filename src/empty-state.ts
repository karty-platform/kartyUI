import { theme, type ThemeMode } from "./theme";
import type { IconName } from "./icons";

/**
 * The app's empty state, as a spec.
 *
 * From `karty-empty-state.tsx` — a centered icon in a soft circle,
 * a title, a message, and an optional action. The action is the
 * AddCardActionButton pill from `add-card-slide.tsx` (min-width 182,
 * height 48, radius 50, `surface.overlaySoft` background, 24px icon
 * in `text.action`, label in `text.info` regular 17/24, pressed
 * opacity 0.76) — not the package Button, which looks different.
 *
 * - Icon circle: padding 20, radius 50, background `surface.overlay`;
 *   icon 32 in `text.body`.
 * - Title: `text.body`, semibold 21/24, centered.
 * - Message: `text.body`, light 15/18, centered, max-width 317.
 * - Stack: gap 16, padding vertical 8.
 */

export interface EmptyStateStyle {
  iconCircle: { padding: number; borderRadius: number; backgroundColor: string };
  iconSize: number;
  iconColor: string;
  title: { color: string; fontSize: number; lineHeight: number; fontWeight: "600" };
  message: {
    color: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: "300";
    maxWidth: number;
  };
  action: {
    minWidth: number;
    height: number;
    borderRadius: number;
    backgroundColor: string;
    gap: number;
    paddingHorizontal: number;
    iconSize: number;
    iconColor: string;
    label: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
    pressedOpacity: number;
  };
}

export function emptyStateStyle(mode: ThemeMode): EmptyStateStyle {
  const t = theme(mode).color;
  return {
    iconCircle: { padding: 20, borderRadius: 50, backgroundColor: t.surface.overlay },
    iconSize: 32,
    iconColor: t.text.body,
    title: { color: t.text.body, fontSize: 21, lineHeight: 24, fontWeight: "600" },
    message: { color: t.text.body, fontSize: 15, lineHeight: 18, fontWeight: "300", maxWidth: 317 },
    action: {
      minWidth: 182,
      height: 48,
      borderRadius: 50,
      backgroundColor: t.surface.overlaySoft,
      gap: 8,
      paddingHorizontal: 16,
      iconSize: 24,
      iconColor: t.text.action,
      label: { color: t.text.info, fontSize: 17, lineHeight: 24, fontWeight: "400" },
      pressedOpacity: 0.76,
    },
  };
}

export interface EmptyStatePropsBase {
  title: string;
  message: string;
  icon: IconName;
  /** Action button label. Omit (along with `onAction`) to render no action. */
  actionLabel?: string;
  onAction?: () => void;
  actionIcon?: IconName;
  actionIconColor?: string;
}
