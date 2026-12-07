import { tokens } from "./tokens";

export type ThemeMode = "light" | "dark";

/**
 * The semantic tokens for a theme mode — the text / surface / border
 * values the app consumes. `tokens.semantic.dark` and `.light` are the
 * same shape; pick by the active scheme.
 */
export function theme(mode: ThemeMode) {
  return tokens.semantic[mode];
}
