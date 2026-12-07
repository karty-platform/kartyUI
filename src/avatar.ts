import { theme, type ThemeMode } from "./theme";

/**
 * The app's avatar, as a spec.
 *
 * From `avatar.tsx` — the circular contact avatar used across the app:
 * the profile image when present, otherwise the name's initials,
 * falling back to a generic Avatar icon when there's no name either.
 *
 * - Circle of `size` diameter; initials at `round(size * 0.4)` in
 *   semibold, placeholder icon at `round(size * 0.55)`.
 * - Default initials/icon color `text.info`, default fill
 *   `surface.overlaySoft`.
 * - The image covers the circle.
 *
 * The app renders the image with expo-image; the package uses the
 * platform's plain image instead (React Native `Image` /
 * web `<img>`), which covers the same way.
 */

/** Letter-avatar initials from a name: first + last word initials. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export interface AvatarStyleOptions {
  /** Diameter in px. */
  size: number;
  /** Initials / placeholder-icon color. */
  color?: string;
  /** Fill behind the initials / icon. */
  backgroundColor?: string;
}

export interface AvatarStyle {
  container: {
    width: number;
    height: number;
    borderRadius: number;
    backgroundColor: string;
  };
  initials: { color: string; fontSize: number; fontWeight: "600" };
  iconSize: number;
  iconColor: string;
}

export function avatarStyle(
  mode: ThemeMode,
  options: AvatarStyleOptions,
): AvatarStyle {
  const t = theme(mode).color;
  const { size } = options;
  const color = options.color ?? t.text.info;
  return {
    container: {
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: options.backgroundColor ?? t.surface.overlaySoft,
    },
    initials: { color, fontSize: Math.round(size * 0.4), fontWeight: "600" },
    iconSize: Math.round(size * 0.55),
    iconColor: color,
  };
}

export interface AvatarPropsBase {
  /** Diameter in px. */
  size: number;
  /** Contact name — its initials show when there's no image. */
  name?: string;
  /** Profile image URI; when set it covers the avatar. */
  uri?: string | null;
  /** Initials / placeholder-icon color. */
  color?: string;
  /** Fill behind the initials / icon. */
  backgroundColor?: string;
}
