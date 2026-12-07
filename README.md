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
| `src/flags.ts` | The flag set (22 flags), generated from the flag-icons pack (MIT). Each entry is `{ viewBox, body }`. |
| `src/react-native.tsx` | `<Icon ... />`, `<Button ... />`, `<Input ... />`, `<Checkbox ... />`, `<Avatar ... />`, `<Flag ... />`, `<PageIndicator ... />`, `<EmptyState ... />`, `<ErrorState ... />`, `<LoadingState ... />`, `<ContactCard ... />`, `<ColorField ... />`, `<BottomSheet ... />`, `<KartyCard ... />`, `<QrHealthGauge ... />` and `<CompanyHandle ... />` for the app. |
| `src/react.tsx` | The same components for the web. |
| `src/button.ts` | The Button spec: `buttonStyle(mode, { variant, size, shape, disabled, pressed })` — one style resolver, both wrappers. |
| `src/input.ts` | The Input spec: `inputStyle(mode, { variant, size, disabled, focused, multiline })` — one style resolver, both wrappers. |
| `src/checkbox.ts` · `src/avatar.ts` · `src/flag.ts` · `src/card-page-indicator.ts` · `src/empty-state.ts` · `src/error-state.ts` · `src/loading-state.ts` · `src/contact-card.ts` · `src/color-field.ts` · `src/bottom-sheet.ts` · `src/karty-card.ts` · `src/qr-health.ts` · `src/company-handle.ts` | One spec module per component, same shape as `button.ts` / `input.ts`: a style resolver from the tokens plus the prop types. |
| `src/components.stories.tsx` | Storybook stories for all of the above. |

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

## Components

Every component follows the Button/Input shape: a spec module with a
style resolver from the tokens, and thin wrappers in `./react-native`
and `./react`. All wrappers take a `mode` prop (`"light"` default) —
the package cannot read the app's or the site's color scheme.

| Component | From the app | Notes |
| --- | --- | --- |
| `Checkbox` | 24×24, radius 10, border 2; off = `border.default` on `overlaySoft`, on = `border.action` on `surface.action` with a 16px Check in `onAction`; on + disabled = `surface.info` both | Stateless; `onToggle` makes it pressable, omit it for a plain box |
| `Avatar` | Circle of `size`; initials at `round(size * 0.4)` semibold, placeholder icon at `round(size * 0.55)`; default color `text.info` on `surface.overlaySoft` | Image covers the circle; initials via `getInitials` (first + last word). The app uses expo-image; the package uses the plain platform image |
| `Flag` | 4:3 frame, radius 3, hairline border `rgba(0,0,0,0.12)` | The app's 22 codes only (`flagCodes`); anything else renders the empty framed placeholder. Flag art is from flag-icons (MIT, https://github.com/lipis/flag-icons), extracted by `npm run generate:flags` |
| `PageIndicator` | 5px dots, gap 5, active `surface.action`, inactive `text.subtle`, 10px hit slop | Returns null when `total` is 0 |
| `EmptyState` | Icon circle (padding 20, radius 50, `surface.overlay`, 32px icon in `text.body`); title body semibold 21/24; message body light 15/18, max-width 317 | The action pill is the AddCardActionButton style (min-width 182, height 48, radius 50, `overlaySoft` bg, 24px icon in `text.action`, label info 17/24), not the package Button |
| `ErrorState` | Badge (padding 20, radius 50, `rgba(248,61,92,0.1)`, RssError 32 in `text.error`); title info semibold 21/26; message body light 15/18; retry pill (`rgba(172,121,92,0.15)`, label action medium 15/24, Refresh 24) | Defaults are the app's English strings: "No Internet Connection" / "Please check your connection and try again" / "Retry" |
| `LoadingState` | 48px spinner (radius 20, stroke 4 in `text.info`, 70% arc, 900ms per turn); title info semibold 21/26; message body light 15/18 | Defaults are the app's English strings: "Connect instantly" / "Your digital identity is getting ready." |
| `ContactCard` | Min-height 72, radius 25, padding 12, `surface.card` bg, hairline `overlaySoft` border; avatar 40 with a 16px flag badge; name info semibold 18/22, job body 15/18, company subtle 15/18 as a `@handle`; corner badge 28×28 `rgba(255,255,255,0.14)`; pressed 0.92 | Takes plain fields (`name`, `jobTitle`, `company`, `countryCode`, `avatarUri`) — not the app's `BusinessCard`; pass the resolved avatar image directly |
| `ColorField` | Label info 13/18; row min-height 50, radius 12, 1px `border.default`, `surface.card` bg; swatch 28×28 radius 8 showing the color when valid; input heading 16/24, placeholder info; hint body light 12/16; `isValidColor` accepts `#RGB` / `#RRGGBB` / `#RRGGBBAA` | The swatch tap calls `onSwatchPress` — the app opens its color-picker sheet there; the picker is an app flow and is not in the package |
| `BottomSheet` | Backdrop `rgba(0,0,0,0.52)` fading 180/200ms; sheet max-height 92%, gap 16, top corners radius 32, background `border.default`; grabber 52×5 radius 3 in `surface.info`; open spring (damping 24, stiffness 280, mass 0.7), close slide 220ms; drag dismiss past 110px or a 1.1 fling | Stays mounted through the close animation. The app reads the safe-area inset from react-native-safe-area-context; the package takes `safeAreaBottom` (default 0) instead |
| `KartyCard` | 204 high, radius 25, padding 16, 2px ring in `surface.background` (`borderless` drops it); brand-color bg; name in the foreground semibold 21/24, job/company/bio in the foreground at 70% (15/18, 14/20, 3 lines); avatar 44 (only with a profile image and no badge); QR button 44×44 with the 40px QrShare icon; corner badge 28×28; pressed 0.92 | Takes the resolved branding directly (`brandColor`, `foreground`, `borderColor`, `profileImage`) — the app's hook-based `resolveCardBranding` stays in the app. The QR button calls `onQrPress` (the app opens its branded-QR sheet). Known gap: the app's tileable grain texture (`noise.png`) is omitted — the package's published files are `dist/` only, so it cannot ship the asset |
| `QrHealthGauge` | 40px ring, stroke 4, radius 18; track `surface.overlay`, progress in the health color, round cap; score in `text.heading` bold 12 | Compute the value with `qrScanHealth(payload)` — score 0–100 from the QR version the payload needs at ECC level L; good ≥ 75 (`#3DDC84`), fair ≥ 45 (`#E8B23A`), poor otherwise (`#F83D5C`) |
| `CompanyHandle` | `"@name"` as two flex children so the "@" stays glued to the name in LTR and RTL | Used by ContactCard and KartyCard; the caller passes the text style |

```tsx
// In the app
import { Checkbox, Avatar, Flag, ContactCard, KartyCard, BottomSheet } from "@karty/ui/react-native";
<Checkbox checked={selected} onToggle={() => setSelected(!selected)} mode={colorScheme} />
<Avatar size={40} name="Islam Sayed" mode={colorScheme} />
<Flag code="EG" size={24} />
<ContactCard name="Islam Ahmed" jobTitle="Product Manager" company="Dreamy" countryCode="EG" onPress={open} mode={colorScheme} />
<KartyCard name="Islam Sayed" jobTitle="UI/UX Engineer" company="Dreamy" notes="Design. Engineer. Build." onQrPress={share} mode={colorScheme} />
<BottomSheet visible={open} onClose={close} safeAreaBottom={insets.bottom} mode={colorScheme}>{children}</BottomSheet>

// On the web
import { EmptyState, ErrorState, LoadingState, QrHealthGauge, qrScanHealth } from "@karty/ui/react";
import { qrScanHealth } from "@karty/ui";
<EmptyState title="No cards yet" message="Create your first card." icon="AddCircle" actionLabel="Add a card" onAction={add} mode="light" />
<QrHealthGauge health={qrScanHealth(payload)} mode="light" />
```

## Storybook

Visual verification for every element and component:

```bash
npm run storybook        # dev server on http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

Stories live next to the code (`src/button.stories.tsx`,
`src/input.stories.tsx`, `src/icons.stories.tsx`,
`src/components.stories.tsx`): a Button playground with controls for size,
color, variant, shape, icons and label, a matrix of every color ×
variant and every size, a grid of all 68 icons, and a story per new
component (checkbox states, avatars, all 22 flags, page indicator,
feedback states, contact cards, color fields, bottom sheet, cards,
health gauges). The toolbar's
Theme switch flips every story between light and dark. Storybook is
dev-only — it never ships in the built package.

**Storybook hook rule:** a story render function cannot mix Storybook
hooks (`useGlobals`, via `useTheme`) with React hooks (`useState`,
`useEffect`, …) — the combination errors on re-render. Interactive
stories keep their state in a separate inner component (`CheckboxDemo`,
`BottomSheetDemo`, …) and the story render only calls `useTheme`.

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
npm run generate:flags   # python3 scripts/extract-flags.py (flag-icons from node_modules)
```

Tokens are synced verbatim from the app (`src/constants/tokens.ts`);
copy the file over when the app's tokens change.
