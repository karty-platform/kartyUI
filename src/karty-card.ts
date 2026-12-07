import { theme, type ThemeMode } from "./theme";
import { APP_DEFAULT_BRAND_COLOR, APP_DEFAULT_FOREGROUND } from "./brand";

/**
 * The app's card, as a spec.
 *
 * From `karty-card.tsx` — the full brand-colored card with name/avatar
 * over a bio and QR, used in the wallet-style deck on home. (The
 * condensed row lives in ContactCard.)
 *
 * - 204 high, full width, radius 25, padding 16, column, spaced
 *   between; background is the card's brand color; a 2px ring in
 *   `surface.background` separates stacked cards (`borderless`
 *   drops the ring). Pressed opacity 0.92.
 * - Name: the brand foreground, semibold 21/24. Job and company:
 *   foreground at 70% alpha, regular 15/18, company as a "@handle".
 * - Bio: foreground at 70%, regular 14/20, up to 3 lines.
 * - QR button: 44x44 with the 40px QrShare icon in the foreground;
 *   in the app it opens the branded-QR sheet (an app flow, not in
 *   the package — the wrappers expose `onQrPress`). Pressed 0.72.
 * - Avatar 44 (only when a profile image exists and no corner badge
 *   is shown — with no image the app drops it rather than falling
 *   back to initials).
 * - Corner badge (e.g. "From Phone"): 28x28, radius 14,
 *   `rgba(255,255,255,0.14)`, PhoneContact icon 16 in `text.action`,
 *   absolute at top 10 / end 10; when one is shown the identity
 *   column gets 80px of end padding.
 *
 * The app resolves branding through hooks (`resolveCardBranding` +
 * branding profiles); the package takes the resolved values directly
 * — `brandColor` / `foreground` / `borderColor` / `profileImage`.
 * Defaults are the app's own defaults (`#2B1E17` / `#FFFFFF`).
 *
 * Known gap: the app overlays a tileable grain texture (`noise.png`)
 * on the brand fill for subtle depth. The package cannot ship that
 * asset (its published files are `dist/` only), so the texture is
 * omitted — layout, colors and type are exact.
 */

/** A hex color with an alpha channel applied, as rgba(). */
export function withAlpha(hex: string, alpha: number): string {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m.slice(0, 6);
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export interface KartyCardStyleOptions {
  brandColor?: string;
  foreground?: string;
  borderColor?: string;
  borderless?: boolean;
  pressed?: boolean;
}

export interface KartyCardStyle {
  card: {
    height: number;
    borderRadius: number;
    padding: number;
    borderWidth: number;
    borderColor: string;
    backgroundColor: string;
    opacity: number;
  };
  name: { color: string; fontSize: number; lineHeight: number; fontWeight: "600" };
  meta: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
  bio: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
  avatarSize: number;
  qrButton: { width: number; height: number; iconSize: number; pressedOpacity: number };
  badge: {
    width: number;
    height: number;
    borderRadius: number;
    backgroundColor: string;
    iconSize: number;
    iconColor: string;
  };
  /** End padding for the identity column when a corner badge is shown. */
  badgedPaddingEnd: number;
}

export function kartyCardStyle(
  mode: ThemeMode,
  options: KartyCardStyleOptions = {},
): KartyCardStyle {
  const t = theme(mode).color;
  const {
    brandColor = APP_DEFAULT_BRAND_COLOR,
    foreground = APP_DEFAULT_FOREGROUND,
    borderless = false,
    pressed = false,
  } = options;
  const muted = withAlpha(foreground, 0.7);
  return {
    card: {
      height: 204,
      borderRadius: 25,
      padding: 16,
      borderWidth: borderless ? 0 : 2,
      borderColor: options.borderColor ?? t.surface.background,
      backgroundColor: brandColor,
      opacity: pressed ? 0.92 : 1,
    },
    name: { color: foreground, fontSize: 21, lineHeight: 24, fontWeight: "600" },
    meta: { color: muted, fontSize: 15, lineHeight: 18, fontWeight: "400" },
    bio: { color: muted, fontSize: 14, lineHeight: 20, fontWeight: "400" },
    avatarSize: 44,
    qrButton: { width: 44, height: 44, iconSize: 40, pressedOpacity: 0.72 },
    badge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: "rgba(255,255,255,0.14)",
      iconSize: 16,
      iconColor: t.text.action,
    },
    badgedPaddingEnd: 80,
  };
}

export interface KartyCardPropsBase {
  name: string;
  jobTitle?: string;
  company?: string;
  notes?: string;
  /** Resolved brand color; defaults to the app's `#2B1E17`. */
  brandColor?: string;
  /** Resolved foreground; defaults to `#FFFFFF`. */
  foreground?: string;
  /** Edge ring color; defaults to the theme's background. */
  borderColor?: string;
  /** Resolved profile image URI for the avatar. */
  profileImage?: string | null;
  /** Small corner pill (e.g. "From Phone"). */
  badgeLabel?: string;
  onPress?: () => void;
  /** Called when the QR button is tapped (the app opens its QR sheet). */
  onQrPress?: () => void;
  /** Drop the edge ring (used when the card stands alone). */
  borderless?: boolean;
}
