import { theme, type ThemeMode } from "./theme";

/**
 * The app's contact row, as a spec.
 *
 * From `contact-card.tsx` — a condensed contact row: avatar, name,
 * job title and company. Shared by the saved-cards list on home and
 * the group member lists. (The full brand-colored card with the QR
 * lives in KartyCard.)
 *
 * - Card: min-height 72, row, gap 10, padding 12, radius 25,
 *   background `surface.card`, hairline border `surface.overlaySoft`,
 *   pressed opacity 0.92.
 * - Avatar 40; a 16px flag badge overlaps its top-start corner.
 * - Name: `text.info`, semibold 18/22. Job: `text.body`, regular
 *   15/18. Company: `text.subtle`, regular 15/18, rendered as a
 *   "@company" handle.
 * - Corner badge (e.g. for a not-yet-imported phone contact): 28x28,
 *   radius 14, `rgba(255,255,255,0.14)`, PhoneContact icon 16 in
 *   `text.action`, absolute at top 10 / end 10; when one is shown the
 *   identity column gets 88px of end padding so the name never slides
 *   under it.
 * - With no job title, company or footer there's nothing under the
 *   name, so the lone name centers vertically against the avatar.
 *
 * The app takes a `BusinessCard` and resolves branding through hooks;
 * the package takes plain fields instead — pass the resolved avatar
 * image URI directly.
 */

export interface ContactCardStyle {
  card: {
    minHeight: number;
    gap: number;
    padding: number;
    borderRadius: number;
    backgroundColor: string;
    borderWidth: number;
    borderColor: string;
    pressedOpacity: number;
  };
  avatarSize: number;
  flagSize: number;
  name: { color: string; fontSize: number; lineHeight: number; fontWeight: "600" };
  job: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
  company: { color: string; fontSize: number; lineHeight: number; fontWeight: "400" };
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

export function contactCardStyle(mode: ThemeMode): ContactCardStyle {
  const t = theme(mode).color;
  return {
    card: {
      minHeight: 72,
      gap: 10,
      padding: 12,
      borderRadius: 25,
      backgroundColor: t.surface.card,
      borderWidth: 1,
      borderColor: t.surface.overlaySoft,
      pressedOpacity: 0.92,
    },
    avatarSize: 40,
    flagSize: 16,
    name: { color: t.text.info, fontSize: 18, lineHeight: 22, fontWeight: "600" },
    job: { color: t.text.body, fontSize: 15, lineHeight: 18, fontWeight: "400" },
    company: { color: t.text.subtle, fontSize: 15, lineHeight: 18, fontWeight: "400" },
    badge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: "rgba(255,255,255,0.14)",
      iconSize: 16,
      iconColor: t.text.action,
    },
    badgedPaddingEnd: 88,
  };
}

export interface ContactCardPropsBase {
  name: string;
  jobTitle?: string;
  company?: string;
  /** ISO 3166-1 alpha-2 country code for the flag badge. */
  countryCode?: string;
  /** Resolved profile image URI for the avatar. */
  avatarUri?: string | null;
  /** Small corner badge (e.g. for a not-yet-imported phone contact). */
  badgeLabel?: string;
  onPress?: () => void;
  /** Trailing action rendered at the end of the row. */
  trailing?: import("react").ReactNode;
  /** Extra content rendered under the name/meta. */
  footer?: import("react").ReactNode;
}
