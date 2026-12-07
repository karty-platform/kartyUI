# kartyUI

Shared UI elements for Karty — design tokens, brand colors and icons.
UI elements only: no screens, no app logic, no navigation.

The core is framework-agnostic (plain TypeScript, zero runtime
dependencies). Two thin wrappers render the same icon data: one for
React Native (`./react-native`, via `react-native-svg`) and one for
React on the web (`./react`, inline SVG). That shape is deliberate:
the mobile app is Expo / React Native and the site is Vite + Tailwind,
and a future web app can consume the same tokens and icons without a
rewrite.

## Contents

| Path | What it is |
| --- | --- |
| `src/tokens.ts` | Design tokens, synced verbatim from `karty-app/src/constants/tokens.ts` (primitive / alias / semantic light+dark / responsive). |
| `src/theme.ts` | `theme("light" \| "dark")` — the semantic tokens for a mode. |
| `src/brand.ts` | The default card branding: `APP_DEFAULT_BRAND_COLOR` (`#2B1E17`), `APP_DEFAULT_FOREGROUND` (`#FFFFFF`). |
| `src/icons.ts` | The icon set (68 icons), generated from `karty-app/src/components/icons`. Each entry is `{ viewBox, attrs, body }`; colors use `currentColor`. |
| `src/react-native.tsx` | `<Icon name="AddCircle" size={24} color={...} />` for the app. |
| `src/react.tsx` | `<Icon name="AddCircle" size={24} color={...} />` for the web. |

Icon names are the app's PascalCase names (`AddCircle`, `SocialX`,
`QrCode`, …) — the same vocabulary as `KartyIconName` in the app, so
the app can migrate by swapping its `KartyIcon` for this `Icon`
without renaming anything. Icons inherit their text color by default;
the app's per-icon default colors are intentionally not carried over.

## Use

```bash
npm install github:karty-platform/kartyUI
```

```ts
// Tokens (works everywhere, no dependencies)
import { tokens, theme } from "@karty/ui";
const dark = theme("dark");
dark.color.surface.card; // "#1A1A1A"

// Icons in the app (Expo / React Native)
import { Icon } from "@karty/ui/react-native";
<Icon name="Scan" size={24} color={tokens.semantic.dark.color.text.heading} />;

// Icons on the web (React)
import { Icon } from "@karty/ui/react";
<Icon name="Scan" size={24} />;
```

## Developing

```bash
npm install
npm run typecheck
npm run build        # tsc -> dist/
```

### Changing the icons

Icons are generated, not hand-edited. Change the source in the app,
then re-extract:

```bash
npm run generate:icons   # python3 scripts/extract-icons.py --app-root ../karty-app
```

Tokens are synced verbatim from the app (`src/constants/tokens.ts`);
copy the file over when the app's tokens change.
