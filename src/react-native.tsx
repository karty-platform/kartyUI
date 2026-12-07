import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PressableProps, StyleProp, TextInputProps, TextStyle, ViewStyle } from "react-native";
import {
  Animated,
  Easing,
  Image,
  Modal,
  PanResponder,
  Pressable,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { Circle, Svg, SvgXml } from "react-native-svg";

import { icons, type IconName } from "./icons";
import { flags, type FlagCode } from "./flags";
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
import {
  checkboxStyle,
  type CheckboxPropsBase,
} from "./checkbox";
import {
  avatarStyle,
  getInitials,
  type AvatarPropsBase,
} from "./avatar";
import { flagStyle, type FlagPropsBase } from "./flag";
import {
  pageIndicatorStyle,
  type PageIndicatorPropsBase,
} from "./card-page-indicator";
import {
  emptyStateStyle,
  type EmptyStatePropsBase,
} from "./empty-state";
import {
  errorStateStyle,
  ERROR_STATE_DEFAULTS,
  type ErrorStatePropsBase,
} from "./error-state";
import {
  loadingStateStyle,
  LOADING_STATE_DEFAULTS,
  type LoadingStatePropsBase,
} from "./loading-state";
import {
  contactCardStyle,
  type ContactCardPropsBase,
} from "./contact-card";
import {
  colorFieldStyle,
  type ColorFieldPropsBase,
} from "./color-field";
import {
  bottomSheetStyle,
  type BottomSheetPropsBase,
} from "./bottom-sheet";
import {
  kartyCardStyle,
  type KartyCardPropsBase,
} from "./karty-card";
import {
  qrHealthGaugeStyle,
  type QrHealthGaugePropsBase,
} from "./qr-health";
import type { CompanyHandlePropsBase } from "./company-handle";
import type { ThemeMode } from "./theme";

export type { IconName };
export type { FlagCode };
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

// ---------------------------------------------------------------------------
// CompanyHandle
// ---------------------------------------------------------------------------

export type CompanyHandleProps = CompanyHandlePropsBase & {
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

/**
 * A company handle ("@name") as two flex children, so the "@" stays
 * glued to the name on the correct side in both LTR and RTL. Same as
 * the web `<CompanyHandle>` in `./react`.
 */
export function CompanyHandle({ company, style, textStyle }: CompanyHandleProps) {
  return (
    <View
      style={[
        { flexDirection: "row", alignItems: "center", flexShrink: 1, minWidth: 0 },
        style,
      ]}
    >
      <Text style={[textStyle, { flexShrink: 0 }]}>@</Text>
      <Text style={[textStyle, { flexShrink: 1, minWidth: 0 }]} numberOfLines={1}>
        {company}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Checkbox
// ---------------------------------------------------------------------------

export type CheckboxProps = CheckboxPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's checkbox, rendered as a Pressable when `onToggle` is
 * given, otherwise a plain box. Same spec as the web `<Checkbox>` in
 * `./react` — one checkbox, two thin wrappers. Pass the current theme
 * `mode`; it defaults to light.
 */
export function Checkbox({
  checked,
  disabled,
  onToggle,
  mode = "light",
  style,
}: CheckboxProps) {
  const s = checkboxStyle(mode, { checked, disabled });
  const box = (
    <View
      style={[
        {
          width: s.box.width,
          height: s.box.height,
          borderRadius: s.box.borderRadius,
          borderWidth: s.box.borderWidth,
          borderColor: s.box.borderColor,
          backgroundColor: s.box.backgroundColor,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      {checked ? <Icon name="Check" size={s.checkSize} color={s.checkColor} /> : null}
    </View>
  );
  if (!onToggle) return box;
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      onPress={onToggle}
    >
      {box}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Avatar
// ---------------------------------------------------------------------------

export type AvatarProps = AvatarPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's avatar, rendered as a circle with a covering image, the
 * name's initials, or the Avatar icon. Same spec as the web `<Avatar>`
 * in `./react` — one avatar, two thin wrappers. Pass the current theme
 * `mode`; it defaults to light.
 */
export function Avatar({
  size,
  name,
  uri,
  color,
  backgroundColor,
  mode = "light",
  style,
}: AvatarProps) {
  const s = avatarStyle(mode, { size, color, backgroundColor });
  const trimmed = name?.trim() ?? "";
  const initials = trimmed ? getInitials(trimmed) : "";
  return (
    <View
      style={[
        {
          width: s.container.width,
          height: s.container.height,
          borderRadius: s.container.borderRadius,
          backgroundColor: s.container.backgroundColor,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        },
        style,
      ]}
    >
      {uri ? (
        <Image source={{ uri }} resizeMode="cover" style={{ width: "100%", height: "100%" }} />
      ) : initials ? (
        <Text
          allowFontScaling={false}
          numberOfLines={1}
          style={{
            color: s.initials.color,
            fontSize: s.initials.fontSize,
            fontWeight: s.initials.fontWeight,
            textAlign: "center",
          }}
        >
          {initials}
        </Text>
      ) : (
        <Icon name="Avatar" size={s.iconSize} color={s.iconColor} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Flag
// ---------------------------------------------------------------------------

export type FlagProps = FlagPropsBase & {
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's country flag, rendered with react-native-svg from the
 * flag-icons data. Same art as the web `<Flag>` in `./react` — one
 * flag set, two thin wrappers. Falls back to the empty framed
 * placeholder for a missing or unsupported code.
 */
export function Flag({ code, size = 24, style }: FlagProps) {
  const s = flagStyle(size);
  const def = code ? flags[code.toUpperCase() as FlagCode] : undefined;
  const frameStyle = [
    {
      width: s.frame.width,
      height: s.frame.height,
      borderRadius: s.frame.borderRadius,
      borderWidth: s.frame.borderWidth,
      borderColor: s.frame.borderColor,
      backgroundColor: s.frame.backgroundColor,
      overflow: "hidden" as const,
    },
    style,
  ];
  if (!def) return <View style={frameStyle} />;
  const xml =
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${def.viewBox}">` +
    `${def.body}</svg>`;
  return (
    <View style={frameStyle}>
      <SvgXml xml={xml} width={s.frame.width} height={s.frame.height} />
    </View>
  );
}

// ---------------------------------------------------------------------------
// PageIndicator
// ---------------------------------------------------------------------------

export type PageIndicatorProps = PageIndicatorPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's card page indicator, rendered as tappable dots. Same spec
 * as the web `<PageIndicator>` in `./react` — one indicator, two thin
 * wrappers. Pass the current theme `mode`; it defaults to light.
 * Returns null when there are no pages.
 */
export function PageIndicator({
  currentIndex,
  total,
  onSelect,
  mode = "light",
  style,
}: PageIndicatorProps) {
  const s = pageIndicatorStyle(mode);
  if (total <= 0) return null;
  return (
    <View
      accessibilityRole="tablist"
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: s.container.gap,
          paddingHorizontal: s.container.paddingHorizontal,
          paddingVertical: s.container.paddingVertical,
        },
        style,
      ]}
    >
      {Array.from({ length: total }, (_, index) => {
        const isActive = index === currentIndex;
        return (
          <Pressable
            key={index}
            accessibilityRole="tab"
            accessibilityLabel={`Show card ${index + 1} of ${total}`}
            accessibilityState={{ selected: isActive }}
            hitSlop={s.hitSlop}
            onPress={() => onSelect(index)}
            style={{
              width: s.dot.width,
              height: s.dot.height,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: s.dot.width,
                height: s.dot.height,
                borderRadius: s.dot.borderRadius,
                backgroundColor: isActive ? s.activeColor : s.inactiveColor,
              }}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

// ---------------------------------------------------------------------------
// EmptyState
// ---------------------------------------------------------------------------

export type EmptyStateProps = EmptyStatePropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's empty state, rendered as a centered icon, title, message
 * and optional action pill. Same spec as the web `<EmptyState>` in
 * `./react` — one empty state, two thin wrappers. Pass the current
 * theme `mode`; it defaults to light.
 */
export function EmptyState({
  title,
  message,
  icon,
  actionLabel,
  onAction,
  actionIcon = "AddCircle",
  actionIconColor,
  mode = "light",
  style,
}: EmptyStateProps) {
  const s = emptyStateStyle(mode);
  const a = s.action;
  return (
    <View
      style={[
        {
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          paddingVertical: 8,
        },
        style,
      ]}
    >
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: s.iconCircle.padding,
          borderRadius: s.iconCircle.borderRadius,
          backgroundColor: s.iconCircle.backgroundColor,
        }}
      >
        <Icon name={icon} size={s.iconSize} color={s.iconColor} />
      </View>
      <View style={{ width: "100%", alignItems: "center", gap: 6 }}>
        <Text
          style={{
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: s.title.lineHeight,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            maxWidth: s.message.maxWidth,
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: s.message.lineHeight,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </Text>
      </View>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onAction}
          style={({ pressed }) => [
            {
              minWidth: a.minWidth,
              height: a.height,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: a.gap,
              paddingHorizontal: a.paddingHorizontal,
              borderRadius: a.borderRadius,
              backgroundColor: a.backgroundColor,
              opacity: pressed ? a.pressedOpacity : 1,
            },
          ]}
        >
          <Icon name={actionIcon} size={a.iconSize} color={actionIconColor ?? a.iconColor} />
          <Text
            style={{
              color: a.label.color,
              fontSize: a.label.fontSize,
              lineHeight: a.label.lineHeight,
              fontWeight: a.label.fontWeight,
            }}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// ErrorState
// ---------------------------------------------------------------------------

export type ErrorStateProps = ErrorStatePropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's error state, rendered as a centered badge, title, message
 * and optional retry pill. Same spec as the web `<ErrorState>` in
 * `./react` — one error state, two thin wrappers. Pass the current
 * theme `mode`; it defaults to light.
 */
export function ErrorState({
  title = ERROR_STATE_DEFAULTS.title,
  message = ERROR_STATE_DEFAULTS.message,
  retryLabel = ERROR_STATE_DEFAULTS.retryLabel,
  onRetry,
  mode = "light",
  style,
}: ErrorStateProps) {
  const s = errorStateStyle(mode);
  const r = s.retry;
  return (
    <View
      style={[
        {
          flex: 1,
          alignSelf: "stretch",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        },
        style,
      ]}
    >
      <View
        style={{
          padding: s.badge.padding,
          borderRadius: s.badge.borderRadius,
          backgroundColor: s.badge.backgroundColor,
        }}
      >
        <Icon name="RssError" size={s.iconSize} color={s.iconColor} />
      </View>
      <View style={{ width: "100%", gap: 6 }}>
        <Text
          style={{
            width: "100%",
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: s.title.lineHeight,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            width: "100%",
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: s.message.lineHeight,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </Text>
      </View>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [
            {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: r.gap,
              paddingLeft: r.paddingLeft,
              paddingRight: r.paddingRight,
              paddingVertical: r.paddingVertical,
              borderRadius: r.borderRadius,
              backgroundColor: r.backgroundColor,
              opacity: pressed ? r.pressedOpacity : 1,
            },
          ]}
        >
          <Text
            style={{
              color: r.label.color,
              fontSize: r.label.fontSize,
              lineHeight: r.label.lineHeight,
              fontWeight: r.label.fontWeight,
            }}
          >
            {retryLabel}
          </Text>
          <Icon name="Refresh" size={r.iconSize} color={r.iconColor} />
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// LoadingState
// ---------------------------------------------------------------------------

export type LoadingStateProps = LoadingStatePropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

function LoadingSpinner({ mode }: { mode: ThemeMode }) {
  const s = loadingStateStyle(mode);
  const sp = s.spinner;
  const circumference = 2 * Math.PI * sp.radius;
  const [spin] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: sp.durationMs,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [spin, sp.durationMs]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      <Svg width={sp.size} height={sp.size} viewBox={`0 0 ${sp.size} ${sp.size}`}>
        <Circle
          cx={sp.size / 2}
          cy={sp.size / 2}
          r={sp.radius}
          fill="none"
          stroke={sp.stroke}
          strokeWidth={sp.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference * sp.dashRatio} ${circumference}`}
        />
      </Svg>
    </Animated.View>
  );
}

/**
 * The app's loading state, rendered as a spinning arc, title and
 * message. Same spec as the web `<LoadingState>` in `./react` — one
 * loading state, two thin wrappers. Pass the current theme `mode`; it
 * defaults to light.
 */
export function LoadingState({
  title = LOADING_STATE_DEFAULTS.title,
  message = LOADING_STATE_DEFAULTS.message,
  mode = "light",
  style,
}: LoadingStateProps) {
  const s = loadingStateStyle(mode);
  return (
    <View
      style={[
        {
          flex: 1,
          alignSelf: "stretch",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        },
        style,
      ]}
    >
      <LoadingSpinner mode={mode} />
      <View style={{ width: "100%", gap: 6 }}>
        <Text
          style={{
            width: "100%",
            color: s.title.color,
            fontSize: s.title.fontSize,
            lineHeight: s.title.lineHeight,
            fontWeight: s.title.fontWeight,
            textAlign: "center",
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            width: "100%",
            color: s.message.color,
            fontSize: s.message.fontSize,
            lineHeight: s.message.lineHeight,
            fontWeight: s.message.fontWeight,
            textAlign: "center",
          }}
        >
          {message}
        </Text>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// QrHealthGauge
// ---------------------------------------------------------------------------

export type QrHealthGaugeProps = QrHealthGaugePropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's QR health gauge, rendered as a 40px ring with the score
 * in the middle. Same spec as the web `<QrHealthGauge>` in `./react`
 * — one gauge, two thin wrappers. Pass the current theme `mode`; it
 * defaults to light. Compute the `health` value with
 * `qrScanHealth(payload)` from the core.
 */
export function QrHealthGauge({ health, mode = "light", style }: QrHealthGaugeProps) {
  const s = qrHealthGaugeStyle(mode);
  const center = s.size / 2;
  const progress = (s.circumference * health.score) / 100;
  return (
    <View
      style={[
        {
          width: s.size,
          height: s.size,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      <Svg width={s.size} height={s.size}>
        <Circle
          cx={center}
          cy={center}
          r={s.radius}
          stroke={s.trackColor}
          strokeWidth={s.stroke}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={s.radius}
          stroke={health.color}
          strokeWidth={s.stroke}
          strokeLinecap="round"
          strokeDasharray={`${progress} ${s.circumference}`}
          fill="none"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: s.percent.color,
            fontSize: s.percent.fontSize,
            fontWeight: s.percent.fontWeight,
          }}
        >
          {health.score}
        </Text>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// ContactCard
// ---------------------------------------------------------------------------

export type ContactCardProps = ContactCardPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's contact row, rendered as an avatar, name, job title and
 * company, with an optional flag badge, corner badge, trailing action
 * and footer. Same spec as the web `<ContactCard>` in `./react` — one
 * row, two thin wrappers. Pass the current theme `mode`; it defaults
 * to light.
 */
export function ContactCard({
  name,
  jobTitle,
  company,
  countryCode,
  avatarUri,
  badgeLabel,
  onPress,
  trailing,
  footer,
  mode = "light",
  style,
}: ContactCardProps) {
  const s = contactCardStyle(mode);
  const hasMeta = Boolean(jobTitle || company || footer);
  const body = (
    <View style={{ flex: 1, gap: 10, minWidth: 0 }}>
      <View
        style={[
          { flexDirection: "row", alignItems: hasMeta ? "flex-start" : "center", gap: 10 },
          badgeLabel ? { paddingEnd: s.badgedPaddingEnd } : null,
        ]}
      >
        <View style={{ width: s.avatarSize, height: s.avatarSize }}>
          <Avatar size={s.avatarSize} name={name} uri={avatarUri} mode={mode} />
          {countryCode ? (
            <View
              style={{
                position: "absolute",
                top: 0,
                start: 0,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 4,
              }}
            >
              <Flag code={countryCode} size={s.flagSize} />
            </View>
          ) : null}
        </View>
        <View style={{ flex: 1, minWidth: 0, justifyContent: "center" }}>
          <Text
            style={{
              color: s.name.color,
              fontSize: s.name.fontSize,
              lineHeight: s.name.lineHeight,
              fontWeight: s.name.fontWeight,
            }}
            numberOfLines={1}
          >
            {name}
          </Text>
          {jobTitle || company ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                minWidth: 0,
              }}
            >
              {jobTitle ? (
                <Text
                  style={{
                    color: s.job.color,
                    fontSize: s.job.fontSize,
                    lineHeight: s.job.lineHeight,
                    fontWeight: s.job.fontWeight,
                    flexShrink: 1,
                    minWidth: 0,
                  }}
                  numberOfLines={1}
                >
                  {jobTitle}
                </Text>
              ) : null}
              {company ? (
                <CompanyHandle
                  company={company}
                  textStyle={{
                    color: s.company.color,
                    fontSize: s.company.fontSize,
                    lineHeight: s.company.lineHeight,
                    fontWeight: s.company.fontWeight,
                  }}
                />
              ) : null}
            </View>
          ) : null}
          {footer}
        </View>
      </View>
    </View>
  );
  const badge = badgeLabel ? (
    <View
      style={{
        position: "absolute",
        top: 10,
        end: 10,
        width: s.badge.width,
        height: s.badge.height,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: s.badge.borderRadius,
        backgroundColor: s.badge.backgroundColor,
      }}
      pointerEvents="none"
      accessible
      accessibilityLabel={badgeLabel}
    >
      <Icon name="PhoneContact" size={s.badge.iconSize} color={s.badge.iconColor} />
    </View>
  ) : null;
  const cardStyle: StyleProp<ViewStyle>[] = [
    {
      width: "100%",
      minHeight: s.card.minHeight,
      flexDirection: "row",
      alignItems: "center",
      gap: s.card.gap,
      padding: s.card.padding,
      borderRadius: s.card.borderRadius,
      backgroundColor: s.card.backgroundColor,
      borderWidth: s.card.borderWidth,
      borderColor: s.card.borderColor,
    },
    style,
  ];
  return onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        ...cardStyle,
        pressed && { opacity: s.card.pressedOpacity },
      ]}
    >
      {body}
      {trailing}
      {badge}
    </Pressable>
  ) : (
    <View style={cardStyle}>
      {body}
      {trailing}
      {badge}
    </View>
  );
}

// ---------------------------------------------------------------------------
// ColorField
// ---------------------------------------------------------------------------

export type ColorFieldProps = ColorFieldPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};

/**
 * The app's color field, rendered as a hex input with a live swatch.
 * Same spec as the web `<ColorField>` in `./react` — one field, two
 * thin wrappers. Pass the current theme `mode`; it defaults to light.
 * The swatch tap calls `onSwatchPress` — the app opens its
 * color-picker sheet there; the picker itself is an app flow and is
 * not in the package.
 */
export function ColorField({
  label,
  hint,
  value,
  placeholder,
  onChangeText,
  onSwatchPress,
  mode = "light",
  style,
  containerStyle,
}: ColorFieldProps) {
  const s = colorFieldStyle(mode, { value });
  return (
    <View style={[{ gap: 8 }, containerStyle]}>
      <Text
        style={{
          color: s.label.color,
          fontSize: s.label.fontSize,
          lineHeight: s.label.lineHeight,
          fontWeight: s.label.fontWeight,
        }}
      >
        {label}
      </Text>
      <View
        style={[
          {
            minHeight: s.row.minHeight,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: s.row.paddingHorizontal,
            borderRadius: s.row.borderRadius,
            borderWidth: s.row.borderWidth,
            borderColor: s.row.borderColor,
            backgroundColor: s.row.backgroundColor,
          },
          style,
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={onSwatchPress}
          style={{
            width: s.swatch.width,
            height: s.swatch.height,
            borderRadius: s.swatch.borderRadius,
            borderWidth: s.swatch.borderWidth,
            borderColor: s.swatch.borderColor,
            backgroundColor: s.swatch.backgroundColor,
          }}
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={s.placeholderColor}
          autoCapitalize="characters"
          autoCorrect={false}
          style={{
            flex: 1,
            minWidth: 0,
            color: s.input.color,
            fontSize: s.input.fontSize,
            lineHeight: s.input.lineHeight,
            fontWeight: s.input.fontWeight,
            paddingVertical: 12,
            padding: 0,
          }}
        />
      </View>
      <Text
        style={{
          color: s.hint.color,
          fontSize: s.hint.fontSize,
          lineHeight: s.hint.lineHeight,
          fontWeight: s.hint.fontWeight,
        }}
      >
        {hint}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// BottomSheet
// ---------------------------------------------------------------------------

export type BottomSheetProps = BottomSheetPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  children?: ReactNode;
  sheetStyle?: StyleProp<ViewStyle>;
};

/**
 * The app's bottom sheet, rendered with a Modal, a fading backdrop,
 * and a sheet that springs up, slides down on close, and can be
 * flicked/dragged down from the grabber to dismiss. Same spec as the
 * web `<BottomSheet>` in `./react` — one sheet, two thin wrappers.
 * Pass the current theme `mode`; it defaults to light. Pass the
 * device's bottom safe-area inset as `safeAreaBottom` (the app reads
 * it from react-native-safe-area-context, which the package cannot
 * depend on).
 */
export function BottomSheet({
  visible,
  onClose,
  safeAreaBottom = 0,
  mode = "light",
  children,
  sheetStyle,
}: BottomSheetProps) {
  const s = bottomSheetStyle(mode);
  const { height: screenH } = useWindowDimensions();
  // Keep the Modal mounted through the close animation, then unmount.
  const [mounted, setMounted] = useState(visible);
  const translateY = useRef(new Animated.Value(screenH)).current;
  const backdrop = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      translateY.setValue(screenH);
      Animated.parallel([
        Animated.timing(backdrop, {
          toValue: 1,
          duration: s.openBackdropMs,
          useNativeDriver: false,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: false,
          damping: 24,
          stiffness: 280,
          mass: 0.7,
        }),
      ]).start();
    } else if (mounted) {
      Animated.parallel([
        Animated.timing(backdrop, {
          toValue: 0,
          duration: s.closeBackdropMs,
          useNativeDriver: false,
        }),
        Animated.timing(translateY, {
          toValue: screenH,
          duration: s.closeSlideMs,
          useNativeDriver: false,
        }),
      ]).start(() => setMounted(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_e, g) => g.dy > 6 && g.dy > Math.abs(g.dx),
      onPanResponderMove: (_e, g) => {
        if (g.dy > 0) {
          translateY.setValue(g.dy);
        }
      },
      onPanResponderRelease: (_e, g) => {
        if (g.dy > s.closeDistance || g.vy > s.closeVelocity) {
          onClose();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: false,
            damping: 24,
            stiffness: 280,
            mass: 0.7,
          }).start();
        }
      },
    }),
  ).current;

  if (!mounted) {
    return null;
  }

  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Animated.View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: s.backdropColor,
            opacity: backdrop,
          }}
        >
          <Pressable style={{ flex: 1 }} onPress={onClose} />
        </Animated.View>
        <Animated.View
          style={[
            {
              maxHeight: s.sheet.maxHeight,
              gap: s.sheet.gap,
              paddingTop: s.sheet.paddingTop,
              paddingHorizontal: s.sheet.paddingHorizontal,
              paddingBottom: s.sheet.paddingBottomBase + safeAreaBottom,
              borderTopLeftRadius: s.sheet.borderTopLeftRadius,
              borderTopRightRadius: s.sheet.borderTopRightRadius,
              backgroundColor: s.sheet.backgroundColor,
              transform: [{ translateY }],
            },
            sheetStyle,
          ]}
        >
          <View
            style={{
              alignSelf: "stretch",
              alignItems: "center",
              paddingVertical: s.grabberAreaPaddingVertical,
            }}
            {...pan.panHandlers}
          >
            <View
              style={{
                width: s.grabber.width,
                height: s.grabber.height,
                borderRadius: s.grabber.borderRadius,
                backgroundColor: s.grabber.backgroundColor,
              }}
            />
          </View>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

// ---------------------------------------------------------------------------
// KartyCard
// ---------------------------------------------------------------------------

export type KartyCardProps = KartyCardPropsBase & {
  /** Light or dark — the package cannot read the app's color scheme. */
  mode?: ThemeMode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The app's card, rendered as a brand-colored panel with the name,
 * job, company, bio and QR button. Same spec as the web `<KartyCard>`
 * in `./react` — one card, two thin wrappers. Pass the current theme
 * `mode`; it defaults to light. The QR button calls `onQrPress` — the
 * app opens its branded-QR sheet there.
 */
export function KartyCard({
  name,
  jobTitle,
  company,
  notes,
  brandColor,
  foreground,
  borderColor,
  profileImage,
  badgeLabel,
  onPress,
  onQrPress,
  borderless,
  mode = "light",
  style,
}: KartyCardProps) {
  const s = kartyCardStyle(mode, { brandColor, foreground, borderColor, borderless });
  const c = s.card;
  const onBrand = s.name.color;
  const normalBody = (
    <>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <View
          style={[
            { flex: 1, minWidth: 0, gap: 4 },
            badgeLabel ? { paddingEnd: s.badgedPaddingEnd } : null,
          ]}
        >
          <Text
            style={{
              alignSelf: "stretch",
              flexShrink: 1,
              color: s.name.color,
              fontSize: s.name.fontSize,
              lineHeight: s.name.lineHeight,
              fontWeight: s.name.fontWeight,
            }}
            numberOfLines={1}
          >
            {name}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              minWidth: 0,
            }}
          >
            {jobTitle ? (
              <Text
                style={{
                  color: s.meta.color,
                  fontSize: s.meta.fontSize,
                  lineHeight: s.meta.lineHeight,
                  fontWeight: s.meta.fontWeight,
                  flexShrink: 1,
                  minWidth: 0,
                }}
                numberOfLines={1}
              >
                {jobTitle}
              </Text>
            ) : null}
            {company ? (
              <CompanyHandle
                company={company}
                textStyle={{
                  color: s.meta.color,
                  fontSize: s.meta.fontSize,
                  lineHeight: s.meta.lineHeight,
                  fontWeight: s.meta.fontWeight,
                }}
              />
            ) : null}
          </View>
        </View>
        {!badgeLabel && profileImage ? (
          <Avatar
            size={s.avatarSize}
            name={name}
            uri={profileImage}
            color={onBrand}
            backgroundColor="transparent"
            mode={mode}
          />
        ) : null}
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 16,
        }}
      >
        <Text
          style={{
            flex: 1,
            minWidth: 0,
            color: s.bio.color,
            fontSize: s.bio.fontSize,
            lineHeight: s.bio.lineHeight,
            fontWeight: s.bio.fontWeight,
          }}
          numberOfLines={3}
        >
          {notes}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share card"
          onPress={onQrPress}
          hitSlop={8}
          style={({ pressed }) => [
            {
              width: s.qrButton.width,
              height: s.qrButton.height,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? s.qrButton.pressedOpacity : 1,
            },
          ]}
        >
          <Icon name="QrShare" size={s.qrButton.iconSize} color={onBrand} />
        </Pressable>
      </View>
    </>
  );

  const badge = badgeLabel ? (
    <View
      style={{
        position: "absolute",
        top: 10,
        end: 10,
        width: s.badge.width,
        height: s.badge.height,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: s.badge.borderRadius,
        backgroundColor: s.badge.backgroundColor,
      }}
      pointerEvents="none"
      accessible
      accessibilityLabel={badgeLabel}
    >
      <Icon name="PhoneContact" size={s.badge.iconSize} color={s.badge.iconColor} />
    </View>
  ) : null;

  const containerStyle: StyleProp<ViewStyle>[] = [
    {
      width: "100%",
      height: c.height,
      flexDirection: "column",
      justifyContent: "space-between",
      padding: c.padding,
      borderRadius: c.borderRadius,
      borderWidth: c.borderWidth,
      borderColor: c.borderColor,
      backgroundColor: c.backgroundColor,
      overflow: "hidden",
    },
    style,
  ];

  const cardElement = onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        ...containerStyle,
        // The core resolves opacity 0.92 for a pressed card; the style
        // function here is where the pressed state lives on native.
        pressed && { opacity: 0.92 },
      ]}
    >
      {normalBody}
      {badge}
    </Pressable>
  ) : (
    <View style={containerStyle}>
      {normalBody}
      {badge}
    </View>
  );

  return cardElement;
}
