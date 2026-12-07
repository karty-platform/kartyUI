import { theme, type ThemeMode } from "./theme";

/**
 * The app's bottom sheet, as a spec.
 *
 * From `bottom-sheet.tsx` — a reusable bottom sheet: springs up on
 * open, slides down on close, fades its backdrop, and can be
 * flicked/dragged down (via the grabber) to dismiss.
 *
 * - Backdrop: `rgba(0,0,0,0.52)`, fades in 180ms / out 200ms.
 * - Sheet: max-height 92%, gap 16, padding top 6, horizontal 16,
 *   bottom 24 + the safe-area inset; top corners radius 32;
 *   background `border.default` (! — the sheet is the border color,
 *   `#D6D6D6` light / `#333333` dark).
 * - Grabber: 52x5, radius 3, background `surface.info`, in a
 *   generous touch area (8px vertical padding).
 * - Open: spring (damping 24, stiffness 280, mass 0.7). Close:
 *   220ms slide. Drag dismiss past 110px down or a 1.1 fling.
 * - The sheet stays mounted through the close animation, then
 *   unmounts.
 *
 * The app reads the safe-area inset from react-native-safe-area-context;
 * the package cannot depend on that, so the wrappers take
 * `safeAreaBottom` (default 0) and the consumer passes the inset.
 */

export interface BottomSheetStyle {
  backdropColor: string;
  sheet: {
    maxHeight: `${number}%`;
    gap: number;
    paddingTop: number;
    paddingHorizontal: number;
    /** Base bottom padding, before the safe-area inset is added. */
    paddingBottomBase: number;
    borderTopLeftRadius: number;
    borderTopRightRadius: number;
    backgroundColor: string;
  };
  grabberAreaPaddingVertical: number;
  grabber: { width: number; height: number; borderRadius: number; backgroundColor: string };
  openBackdropMs: number;
  closeBackdropMs: number;
  closeSlideMs: number;
  closeDistance: number;
  closeVelocity: number;
}

export function bottomSheetStyle(mode: ThemeMode): BottomSheetStyle {
  const t = theme(mode).color;
  return {
    backdropColor: "rgba(0,0,0,0.52)",
    sheet: {
      maxHeight: "92%",
      gap: 16,
      paddingTop: 6,
      paddingHorizontal: 16,
      paddingBottomBase: 24,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      backgroundColor: t.border.default,
    },
    grabberAreaPaddingVertical: 8,
    grabber: { width: 52, height: 5, borderRadius: 3, backgroundColor: t.surface.info },
    openBackdropMs: 180,
    closeBackdropMs: 200,
    closeSlideMs: 220,
    closeDistance: 110,
    closeVelocity: 1.1,
  };
}

export interface BottomSheetPropsBase {
  visible: boolean;
  onClose: () => void;
  /** Bottom safe-area inset in px; added to the sheet's bottom padding. */
  safeAreaBottom?: number;
}
