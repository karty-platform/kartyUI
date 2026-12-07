import { useState } from "react";
import type { PressableProps, StyleProp, TextInputProps, TextStyle, ViewStyle } from "react-native";
import { Pressable, Text, TextInput, View } from "react-native";
import { SvgXml } from "react-native-svg";

import { icons, type IconName } from "./icons";
import {
  buttonStyle,
  type ButtonPropsBase,
  type ButtonIcon,
  type ButtonSize,
  type ButtonColor,
  type ButtonVariant,
  type ButtonShape,
} from "./button";
import {
  inputStyle,
  type InputPropsBase,
  type InputSize,
  type InputVariant,
} from "./input";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { ButtonSize, ButtonColor, ButtonVariant, ButtonShape, ButtonIcon } from "./button";
export type { InputSize, InputVariant } from "./input";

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

export type ButtonProps = ButtonPropsBase &
  Omit<PressableProps, "children"> & {
    /** Light or dark — the package cannot read the app's color scheme. */
    mode?: ThemeMode;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
  };

function isIconName(value: unknown): value is IconName {
  return typeof value === "string" && value in icons;
}

function renderIcon(icon: ButtonIcon | undefined, size: number, color: string) {
  if (icon == null) return null;
  if (isIconName(icon)) {
    return <Icon name={icon} size={size} color={color} />;
  }
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {icon}
    </View>
  );
}

/**
 * The app's button, rendered with react-native-svg icons. Same spec as
 * the web `<Button>` in `./react` — one button, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light.
 */
export function Button({
  label,
  size,
  color,
  variant,
  shape,
  dashed,
  startIcon,
  endIcon,
  disabled,
  fullWidth,
  mode = "light",
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  const base = buttonStyle(mode, { size, color, variant, shape, dashed, disabled });
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={typeof label === "string" ? label : undefined}
      disabled={disabled}
      {...rest}
      style={({ pressed }) => {
        const s = buttonStyle(mode, { size, color, variant, shape, dashed, disabled, pressed });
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
      {renderIcon(startIcon, base.iconSize, base.iconColor)}
      {typeof label === "string" ? (
        <Text
          style={[
            {
              color: base.label.color,
              fontSize: base.label.fontSize,
              lineHeight: base.label.lineHeight,
              fontWeight: base.label.fontWeight,
            },
            textStyle,
          ]}
        >
          {label}
        </Text>
      ) : (
        label
      )}
      {renderIcon(endIcon, base.iconSize, base.iconColor)}
    </Pressable>
  );
}

export type InputProps = InputPropsBase &
  Omit<TextInputProps, "style" | "placeholderTextColor"> & {
    /** Light or dark — the package cannot read the app's color scheme. */
    mode?: ThemeMode;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    containerStyle?: StyleProp<ViewStyle>;
  };

/**
 * The app's input, rendered with React Native's TextInput. Same spec
 * as the web `<Input>` in `./react` — one input, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light.
 */
export function Input({
  label,
  placeholder,
  size,
  variant,
  startIcon,
  endIcon,
  error,
  disabled,
  multiline,
  mode = "light",
  style,
  textStyle,
  containerStyle,
  editable,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const s = inputStyle(mode, { size, variant, disabled, focused, multiline });
  const b = s.box;
  return (
    <View style={[{ gap: 8 }, containerStyle]}>
      {label != null &&
        (typeof label === "string" ? (
          <Text style={{ color: s.label.color, fontSize: s.label.fontSize, lineHeight: s.label.lineHeight }}>
            {label}
          </Text>
        ) : (
          label
        ))}
      <View
        style={[
          {
            flexDirection: "row",
            alignItems: multiline ? "flex-start" : "center",
            backgroundColor: b.backgroundColor,
            borderColor: b.borderColor,
            borderWidth: b.borderWidth,
            borderRadius: b.borderRadius,
            height: b.height,
            minHeight: b.minHeight,
            paddingHorizontal: b.paddingHorizontal,
            paddingVertical: b.paddingVertical,
            opacity: b.opacity,
            gap: b.gap,
          },
          style,
        ]}
      >
        {renderIcon(startIcon, s.iconSize, s.iconColor)}
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={s.placeholderColor}
          multiline={multiline}
          editable={editable ?? !disabled}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            {
              flex: 1,
              minWidth: 0,
              padding: 0,
              color: s.text.color,
              fontSize: s.text.fontSize,
              lineHeight: s.text.lineHeight,
              ...(multiline ? { textAlignVertical: "top" as const } : null),
            },
            textStyle,
          ]}
          {...rest}
        />
        {renderIcon(endIcon, s.iconSize, s.iconColor)}
      </View>
      {error ? (
        <Text style={{ color: s.error.color, fontSize: s.error.fontSize, lineHeight: s.error.lineHeight }}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}
