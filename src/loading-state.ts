import { theme, type ThemeMode } from "./theme";

/**
 * The app's loading state, as a spec.
 *
 * From `karty-loading.tsx` — a spinning arc, title, and message,
 * centered.
 *
 * - Spinner: 48px, radius 20, stroke 4 in `text.info`, round cap,
 *   dash `0.7 * circumference` (a 70% arc), one full turn per 900ms.
 * - Title: `text.info`, semibold 21/26, centered.
 * - Message: `text.body`, light 15/18, centered.
 * - Stack: gap 16, centered.
 *
 * The app's defaults come from its i18n strings; the package carries
 * the same English text as defaults ("Connect instantly" /
 * "Your digital identity is getting ready.").
 */

export const LOADING_STATE_DEFAULTS = {
  title: "Connect instantly",
  message: "Your digital identity is getting ready.",
} as const;

export interface LoadingStateStyle {
  spinner: {
    size: number;
    radius: number;
    strokeWidth: number;
    stroke: string;
    /** Fraction of the circumference the arc covers. */
    dashRatio: number;
    /** One full turn, in ms. */
    durationMs: number;
  };
  title: { color: string; fontSize: number; lineHeight: number; fontWeight: "600" };
  message: { color: string; fontSize: number; lineHeight: number; fontWeight: "300" };
}

export function loadingStateStyle(mode: ThemeMode): LoadingStateStyle {
  const t = theme(mode).color;
  return {
    spinner: {
      size: 48,
      radius: 20,
      strokeWidth: 4,
      stroke: t.text.info,
      dashRatio: 0.7,
      durationMs: 900,
    },
    title: { color: t.text.info, fontSize: 21, lineHeight: 26, fontWeight: "600" },
    message: { color: t.text.body, fontSize: 15, lineHeight: 18, fontWeight: "300" },
  };
}

export interface LoadingStatePropsBase {
  title?: string;
  message?: string;
}
