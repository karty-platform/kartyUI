import type { PressableProps, StyleProp, TextStyle, ViewStyle } from "react-native";
import { Pressable, Text } from "react-native";
import { SvgXml } from "react-native-svg";

import { icons, type IconName } from "./icons";
import {
  buttonStyle,
  type ButtonPropsBase,
  type ButtonVariant,
  type ButtonSize,
  type ButtonShape,
} from "./button";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { ButtonVariant, ButtonSize, ButtonShape } from "./button";

export type ButtonProps = ButtonPropsBase &
  Omit<PressableProps, "children"> & {
    /** Light or dark — the package cannot read the app's color scheme. */
    mode?: ThemeMode;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
  };

/**
 * The app's button, rendered with react-native-svg icons. Same spec as
 * the web `<Button>` in `./react` — one button, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light.
 */
export function Button({
  label,
  variant,
  size,
  shape,
  icon,
  disabled,
  fullWidth,
  mode = "light",
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      {...rest}
      style={({ pressed }) => {
        const s = buttonStyle(mode, { variant, size, shape, disabled, pressed });
        return [
          {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: s.container.backgroundColor,
            borderColor: s.container.borderColor,
            borderWidth: s.container.borderWidth,
            borderStyle: s.container.borderStyle,
            borderRadius: s.container.borderRadius,
            height: s.container.height,
            minHeight: s.container.minHeight,
            paddingHorizontal: s.container.paddingHorizontal,
            opacity: s.container.opacity,
            gap: s.container.gap,
            ...(fullWidth ? { width: "100%" as const } : null),
          },
          style,
        ];
      }}
    >
      {(() => {
        const s = buttonStyle(mode, { variant, size, shape, disabled });
        return (
          <>
            {icon ? <Icon name={icon} size={s.iconSize} color={s.iconColor} /> : null}
            <Text
              style={[
                {
                  color: s.label.color,
                  fontSize: s.label.fontSize,
                  lineHeight: s.label.lineHeight,
                  fontWeight: s.label.fontWeight,
                },
                textStyle,
              ]}
            >
              {label}
            </Text>
          </>
        );
      })()}
    </Pressable>
  );
}

export type IconProps = {
  /** PascalCase name, as in the app (e.g. "AddCircle", "SocialX"). */
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  /** Defaults to currentColor — the icon inherits its text color. */
  color?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * A Karty icon, rendered with react-native-svg. Same data as the web
 * `<Icon>` in `./react` — one icon set, two thin wrappers.
 */
export function Icon({ name, size = 24, width, height, color, style }: IconProps) {
  const def = icons[name];
  const attrs = Object.entries(def.attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  const xml =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${def.viewBox}"` +
    (attrs ? ` ${attrs}` : "") +
    `>${def.body}</svg>`;
  return (
    <SvgXml
      xml={xml}
      width={width ?? size}
      height={height ?? size}
      color={color}
      style={style}
    />
  );
}
