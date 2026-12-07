# kartyUI

Shared UI elements for Karty — design tokens, brand colors, icons and
components. UI elements only: no screens, no app logic, no navigation.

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
| `src/button.ts` | The Button spec: `buttonStyle(mode, { variant, size, shape, disabled, pressed })` — one style resolver, both wrappers. |
| `src/react-native.tsx` | `<Button label="Save" variant="primary" icon="Check" />` for the app. |
| `src/react.tsx` | `<Button label="Save" variant="primary" icon="Check" />` for the web. |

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

## Button

The app has no shared Button component — the button is a pattern
repeated inline across screens. `src/button.ts` captures it so both
platforms render the same button from the same numbers:

| Prop | Values | From the app |
| --- | --- | --- |
| `variant` | `primary` (default), `secondary`, `outline`, `danger` | Dialog CTAs (solid action bg, on-action text); permission-modal secondary (filled card bg, focus text); card-form dashed outline; popup danger (error bg) |
| `size` | `md` (default, 48 high), `lg` (56 min-height) | Dialog row height 48; card-form "add profile" 56 |
| `shape` | `rounded` (default, 12px), `pill` (25px) | Dialog buttons; scan / color-picker CTAs |
| `icon` | Any icon name | Leading icon, gap 8, same color as the label |
| `disabled` | | Opacity 0.4, as in the app |
| `fullWidth` | | Stretches to the parent width |

Pressed state is opacity 0.72 everywhere in the app, and the wrappers
apply it. Both wrappers take a `mode` prop (`"light"` default) — the
package cannot read the app's or the site's color scheme, so pass the
current one. The app's font is IBM Plex Sans Arabic; the package only
sets `fontWeight`, so pass `fontFamily` through `style` / `textStyle`
if you want the exact face.

```tsx
// In the app
import { Button } from "@karty/ui/react-native";
<Button label="Save" variant="primary" icon="Check" mode={colorScheme} onPress={save} />
<Button label="Cancel" variant="secondary" mode={colorScheme} onPress={close} />

// On the web
import { Button } from "@karty/ui/react";
<Button label="Share card" variant="primary" shape="pill" icon="Share" mode="light" />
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
