/**
 * The app's company handle, as a spec.
 *
 * From `company-handle.tsx` — a company handle ("@name") rendered as
 * two flex children so the "@" stays glued to the name and lands on
 * the correct side in both LTR and RTL — a single "@name" string lets
 * the bidi algorithm misplace the leading "@" in Arabic. The row is
 * direction-aware (auto-mirrored in RTL) and centers the "@"
 * vertically against the name.
 *
 * No theme values of its own: the caller passes the text style (the
 * app uses the card's job/company style for it).
 */

export interface CompanyHandlePropsBase {
  company: string;
}
