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
| `src/react-native.tsx` | `<Icon ... />`, `<Button ... />` and `<Input ... />` for the app. |
| `src/react.tsx` | `<Icon ... />`, `<Button ... />` and `<Input ... />` for the web. |
| `src/button.ts` | The Button spec: `buttonStyle(mode, { variant, size, shape, disabled, pressed })` — one style resolver, both wrappers. |
| `src/input.ts` | The Input spec: `inputStyle(mode, { variant, size, disabled, focused, multiline })` — one style resolver, both wrappers. |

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
platforms render the same button from the same numbers. Three axes,
plus icons and label:

| Prop | Values | From the app |
| --- | --- | --- |
| `size` | `sm` (44 high, 13/18), `md` (default, 48, 14/24), `lg` (56 min-height, 15/22) | Scan permission button / group chip; dialog row; card-form "add profile" / color-picker done |
| `color` | `primary` (default), `secondary`, `neutral`, `error`, `warning`, `success` | `surface.action` + `onAction`; `surface.info` + `onInfo`; `surface.card` + `focus`; `surface.error` + `onError`; `surface.warning` + `onWarning`; `surface.success` + `onSuccess` — all from the tokens |
| `variant` | `fill` (default), `outline`, `ghost` | Solid CTA; card-form dashed outline; text-only secondary/cancel |
| `shape` | `rounded` (default, 12px), `pill` (25px) | Dialog buttons; scan / color-picker CTAs |
| `dashed` | Outline only, default `true` | The app's outlines are dashed; pass `dashed={false}` for a solid one |
| `startIcon` / `endIcon` | An icon name, any SVG/element, or null | Leading icon, gap 8, same color as the label (raw SVGs should use `currentColor`) |
| `label` | A string, any node, or null | `null` = icon-only button |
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
<Button label="Save" color="primary" variant="fill" startIcon="Check" mode={colorScheme} onPress={save} />
<Button label="Cancel" color="neutral" variant="ghost" mode={colorScheme} onPress={close} />
<Button label="Delete" color="error" variant="outline" dashed={false} mode={colorScheme} onPress={remove} />

// On the web
import { Button } from "@karty/ui/react";
<Button label="Share card" color="primary" variant="fill" shape="pill" startIcon="Share" mode="light" />
<Button label="Add" size="sm" color="success" variant="outline" startIcon="Plus" />
```

## Input

Like the Button, the app has no shared Input component — the input
is a pattern repeated inline across screens. `src/input.ts` captures
it so both platforms render the same input from the same numbers:

| Prop | Values | From the app |
| --- | --- | --- |
| `size` | `sm` (48 high, 15/24), `md` (default, 50 min-height, 16/24), `lg` (56 min-height, 16/24) | Group-form modal input; card-form field; extrapolated from Button lg |
| `variant` | `field` (default), `filled`, `search` | Card-form/branding field (1px default border, card bg, radius 12); modal input (borderless, card bg, radius 12); home search bar (overlay bg, radius 16, always 48 high) |
| `label` | A string, any node, or nothing | Above the field, info-colored 13/18, gap 8 |
| `startIcon` / `endIcon` | An icon name, any SVG/element, or null | Search bar's filter/search/clear icons (22px, body color) |
| `error` | A message, shown under the field in error red 13/18 | Card-form error text |
| `disabled` | | Opacity 0.5, as in the app's locked inputs |
| `multiline` | | Text area: min-height 110, top-aligned text |

One addition the app does not have: a focus state. Focused, the
border turns action-colored (1.5px) on every variant. Both wrappers
take a `mode` prop (`"light"` default), and the package only sets
`fontWeight`, so pass `fontFamily` through `style` / `textStyle` if
you want the app's IBM Plex Sans Arabic face.

```tsx
// In the app
import { Input } from "@karty/ui/react-native";
<Input label="Name" placeholder="Islam Sayed" value={name} onChangeText={setName} mode={colorScheme} />
<Input variant="search" placeholder="Search contacts..." startIcon="Sliders" endIcon="Search" value={q} onChangeText={setQ} mode={colorScheme} />
<Input label="Notes" placeholder="Write something..." multiline value={notes} onChangeText={setNotes} mode={colorScheme} />

// On the web
import { Input } from "@karty/ui/react";
<Input label="Email" placeholder="you@example.com" error="Enter a valid email address" mode="light" />
```

## Storybook

Visual verification for every element and component:

```bash
npm run storybook        # dev server on http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

Stories live next to the code (`src/button.stories.tsx`,
`src/icons.stories.tsx`): a Button playground with controls for size,
color, variant, shape, icons and label, a matrix of every color ×
variant and every size, and a grid of all 68 icons. The toolbar's
Theme switch flips every story between light and dark. Storybook is
dev-only — it never ships in the built package.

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
