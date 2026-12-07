import { theme, type ThemeMode } from "./theme";

/**
 * The app's card page indicator, as a spec.
 *
 * From `card-page-indicator.tsx` — the dots under the card deck:
 * a row of 5px dots, the active one in `surface.action`, the rest in
 * `text.subtle`, each tappable with a 10px hit slop. Returns null
 * when there are no pages.
 *
 * - Row: gap 5, padding 16 horizontal / 8 vertical, centered.
 * - Dot: 5x5, radius 2.5. Hit area 25x25 (10px slop around the dot).
 */

export interface PageIndicatorStyle {
  container: { gap: number; paddingHorizontal: number; paddingVertical: number };
  dot: { width: number; height: number; borderRadius: number };
  activeColor: string;
  inactiveColor: string;
  /** Hit slop around each dot, in px. */
  hitSlop: number;
}

export function pageIndicatorStyle(mode: ThemeMode): PageIndicatorStyle {
  const t = theme(mode).color;
  return {
    container: { gap: 5, paddingHorizontal: 16, paddingVertical: 8 },
    dot: { width: 5, height: 5, borderRadius: 2.5 },
    activeColor: t.surface.action,
    inactiveColor: t.text.subtle,
    hitSlop: 10,
  };
}

export interface PageIndicatorPropsBase {
  currentIndex: number;
  total: number;
  onSelect: (index: number) => void;
}
