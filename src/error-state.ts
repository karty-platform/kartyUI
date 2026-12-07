import { theme, type ThemeMode } from "./theme";

/**
 * The app's error state, as a spec.
 *
 * From `karty-error.tsx` — a centered error badge, title, message,
 * and an optional retry pill.
 *
 * - Badge: padding 20, radius 50, background `rgba(248,61,92,0.1)`;
 *   RssError icon 32 in `text.error`.
 * - Title: `text.info`, semibold 21/26, centered.
 * - Message: `text.body`, light 15/18, centered.
 * - Retry pill: row, gap 8, padding 16 left / 12 right / 12 vertical,
 *   radius 25, background `rgba(172,121,92,0.15)`; label `text.action`
 *   medium 15/24 plus a 24px Refresh icon in `text.action`; pressed
 *   opacity 0.72.
 * - Stack: gap 16, centered.
 *
 * The app's defaults come from its i18n strings; the package carries
 * the same English text as defaults ("No Internet Connection" /
 * "Please check your connection and try again" / "Retry").
 */

export const ERROR_STATE_DEFAULTS = {
  title: "No Internet Connection",
  message: "Please check your connection and try again",
  retryLabel: "Retry",
} as const;

export interface ErrorStateStyle {
  badge: { padding: number; borderRadius: number; backgroundColor: string };
  iconSize: number;
  iconColor: string;
  title: { color: string; fontSize: number; lineHeight: number; fontWeight: "600" };
  message: { color: string; fontSize: number; lineHeight: number; fontWeight: "300" };
  retry: {
    gap: number;
    paddingLeft: number;
    paddingRight: number;
    paddingVertical: number;
    borderRadius: number;
    backgroundColor: string;
    iconSize: number;
    iconColor: string;
    label: { color: string; fontSize: number; lineHeight: number; fontWeight: "500" };
    pressedOpacity: number;
  };
}

export function errorStateStyle(mode: ThemeMode): ErrorStateStyle {
  const t = theme(mode).color;
  return {
    badge: { padding: 20, borderRadius: 50, backgroundColor: "rgba(248,61,92,0.1)" },
    iconSize: 32,
    iconColor: t.text.error,
    title: { color: t.text.info, fontSize: 21, lineHeight: 26, fontWeight: "600" },
    message: { color: t.text.body, fontSize: 15, lineHeight: 18, fontWeight: "300" },
    retry: {
      gap: 8,
      paddingLeft: 16,
      paddingRight: 12,
      paddingVertical: 12,
      borderRadius: 25,
      backgroundColor: "rgba(172,121,92,0.15)",
      iconSize: 24,
      iconColor: t.text.action,
      label: { color: t.text.action, fontSize: 15, lineHeight: 24, fontWeight: "500" },
      pressedOpacity: 0.72,
    },
  };
}

export interface ErrorStatePropsBase {
  title?: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
}
