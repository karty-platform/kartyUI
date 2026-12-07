import { flagCodes, type FlagCode } from "./flags";

export type { FlagCode } from "./flags";
export { flagCodes } from "./flags";

/**
 * The app's country flag, as a spec.
 *
 * From `flag.tsx` — a flag from the flag-icons pack (MIT), clipped to
 * a small rounded frame with a hairline border so light flags stay
 * visible against light backgrounds. Falls back to the empty framed
 * placeholder when the code is missing or unsupported.
 *
 * - Frame: width `size` (default 24), height `size * 3 / 4` (the 4:3
 *   aspect), radius 3, hairline border `rgba(0,0,0,0.12)`, fill
 *   `rgba(0,0,0,0.04)`.
 * - The app supports exactly the 22 codes in `flagCodes` (the Arab
 *   countries its country picker offers); the package carries the
 *   same set, as data in `src/flags.ts`.
 */

export interface FlagStyle {
  frame: {
    width: number;
    height: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    backgroundColor: string;
  };
}

export function flagStyle(size = 24): FlagStyle {
  return {
    frame: {
      width: size,
      height: Math.round((size * 3) / 4),
      borderRadius: 3,
      borderWidth: 1,
      borderColor: "rgba(0,0,0,0.12)",
      backgroundColor: "rgba(0,0,0,0.04)",
    },
  };
}

/** Whether the code is one of the 22 flags the package carries. */
export function isSupportedFlag(code: string | undefined): code is FlagCode {
  return code != null && (flagCodes as string[]).includes(code.toUpperCase());
}

export interface FlagPropsBase {
  /** ISO 3166-1 alpha-2 code (case-insensitive), e.g. "EG". */
  code?: string;
  /** Flag width in px; height is derived from the 4:3 aspect ratio. */
  size?: number;
}
