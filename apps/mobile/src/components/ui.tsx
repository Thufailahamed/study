import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, type ReactNode } from "react";
import {
  ActivityIndicator, Pressable, StyleSheet, Text, View,
  type PressableProps, type StyleProp, type TextProps, type TextStyle, type ViewStyle,
} from "react-native";
import Animated, {
  Easing, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withRepeat, withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";

import { colors, fonts, radius, shadow } from "@/theme";
import { Icon, type IconName } from "./icons";

type Weight = keyof typeof fonts;
interface TxtProps extends TextProps { weight?: Weight; size?: number; color?: string; style?: StyleProp<TextStyle> }

export function Txt({ weight = "regular", size = 15, color = colors.ink, style, ...rest }: TxtProps) {
  return <Text {...rest} style={[{ fontFamily: fonts[weight], fontSize: size, color, letterSpacing: size > 22 ? -0.6 : -0.1 }, style]} />;
}

/** Soft lavender wash with blurred glows, used behind every screen. */
export function Backdrop({ variant = "default" }: { variant?: "default" | "hero" }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={variant === "hero" ? ["#DCD0FB", "#F3EEFE", "#FFFFFF"] : ["#EEE8FD", "#F6F3FE", "#FBFAFF"]}
        locations={[0, 0.45, 1]} style={StyleSheet.absoluteFill} />
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="glowA" cx="85%" cy="8%" r="45%">
            <Stop offset="0" stopColor="#B9A6FF" stopOpacity={0.55} />
            <Stop offset="1" stopColor="#B9A6FF" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="glowB" cx="0%" cy="55%" r="40%">
            <Stop offset="0" stopColor="#C9E6FF" stopOpacity={0.45} />
            <Stop offset="1" stopColor="#C9E6FF" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="85%" cy="8%" r="60%" fill="url(#glowA)" />
        <Circle cx="0%" cy="55%" r="55%" fill="url(#glowB)" />
      </Svg>
    </View>
  );
}

interface ScaleProps extends PressableProps { style?: StyleProp<ViewStyle>; children?: ReactNode; haptic?: boolean; scaleTo?: number }

/** Pressable that sinks slightly under the finger with a spring, for a tactile feel. */
export function Tap({ style, children, haptic = true, scaleTo = 0.97, onPressIn, onPressOut, onPress, ...rest }: ScaleProps) {
  const pressed = useSharedValue(0);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(pressed.value, [0, 1], [1, scaleTo]) }] }));
  // Layout props belong on the pressable itself, so `flex: 1` or a margin works as it would on a View.
  const { flex, flexGrow, flexShrink, flexBasis, alignSelf, margin, marginTop, marginBottom, marginLeft, marginRight,
    marginHorizontal, marginVertical, position, top, left, right, bottom, zIndex, ...inner } = StyleSheet.flatten(style) ?? {};
  const outer = { flex, flexGrow, flexShrink, flexBasis, alignSelf, margin, marginTop, marginBottom, marginLeft, marginRight,
    marginHorizontal, marginVertical, position, top, left, right, bottom, zIndex };
  return (
    <Pressable
      {...rest}
      style={outer}
      onPressIn={(event) => { pressed.value = withTiming(1, { duration: 100, easing: Easing.out(Easing.cubic) }); onPressIn?.(event); }}
      onPressOut={(event) => { pressed.value = withTiming(0, { duration: 140, easing: Easing.out(Easing.cubic) }); onPressOut?.(event); }}
      onPress={(event) => { if (haptic) Haptics.selectionAsync().catch(() => undefined); onPress?.(event); }}>
      <Animated.View style={[inner, flex || flexGrow ? { flexGrow: 1 } : null, animated]}>{children}</Animated.View>
    </Pressable>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function IconButton({ name, onPress, dot, size = 46, tint = colors.ink, background = "rgba(255,255,255,0.75)", label }:
  { name: IconName; onPress?: () => void; dot?: boolean; size?: number; tint?: string; background?: string; label: string }) {
  return (
    <Tap onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={[styles.iconButton, { width: size, height: size, backgroundColor: background }]}>
      <Icon name={name} size={size * 0.46} color={tint} />
      {dot ? <View style={styles.dot} /> : null}
    </Tap>
  );
}

export function PillButton({ label, onPress, icon, variant = "navy", loading, disabled, style, compact }:
  { label: string; onPress?: () => void; icon?: IconName; variant?: "navy" | "purple" | "light" | "ghost"; loading?: boolean;
    disabled?: boolean; style?: StyleProp<ViewStyle>; compact?: boolean }) {
  const palette = {
    navy: { bg: colors.navy, fg: "#fff" }, purple: { bg: colors.primary, fg: "#fff" },
    light: { bg: "#fff", fg: colors.navy }, ghost: { bg: colors.lavenderSoft, fg: colors.primaryDeep },
  }[variant];
  return (
    <Tap onPress={disabled || loading ? undefined : onPress} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading }}
      style={[styles.pill, compact && styles.pillCompact, { backgroundColor: palette.bg, opacity: disabled ? 0.5 : 1 }, style]}>
      {loading ? <ActivityIndicator color={palette.fg} /> : <>
        {icon ? <Icon name={icon} size={compact ? 16 : 19} color={palette.fg} /> : null}
        <Txt weight="semibold" size={compact ? 13.5 : 16} color={palette.fg}>{label}</Txt>
      </>}
    </Tap>
  );
}

export function Chip({ label, active, onPress, count }: { label: string; active?: boolean; onPress?: () => void; count?: number }) {
  return (
    <Tap onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: active }}
      style={[styles.chip, active ? styles.chipActive : null]}>
      <Txt weight={active ? "semibold" : "medium"} size={13.5} color={active ? "#fff" : colors.inkSoft}>{label}</Txt>
      {count !== undefined ? (
        <View style={[styles.chipCount, { backgroundColor: active ? "rgba(255,255,255,0.22)" : colors.lavenderSoft }]}>
          <Txt weight="semibold" size={11} color={active ? "#fff" : colors.primaryDeep}>{count}</Txt>
        </View>
      ) : null}
    </Tap>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Txt weight="bold" size={20}>{title}</Txt>
      {action ? <Tap onPress={onAction} haptic={false}><Txt weight="semibold" size={14} color={colors.primary}>{action}</Txt></Tap> : null}
    </View>
  );
}

export function Skeleton({ height = 18, width = "100%", style, round = 10 }:
  { height?: number; width?: number | `${number}%`; style?: StyleProp<ViewStyle>; round?: number }) {
  const pulse = useSharedValue(0);
  useEffect(() => { pulse.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }), -1, true); }, [pulse]);
  const animated = useAnimatedStyle(() => ({ opacity: interpolate(pulse.value, [0, 1], [0.45, 0.95]) }));
  return <Animated.View style={[{ height, width, borderRadius: round, backgroundColor: colors.lavender }, animated, style]} />;
}

export function EmptyState({ icon, title, body, action, onAction }:
  { icon: IconName; title: string; body: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}><Icon name={icon} size={30} color={colors.primary} /></View>
      <Txt weight="bold" size={18} style={{ textAlign: "center" }}>{title}</Txt>
      <Txt size={14.5} color={colors.muted} style={{ textAlign: "center", lineHeight: 21 }}>{body}</Txt>
      {action ? <PillButton label={action} onPress={onAction} variant="navy" compact style={{ marginTop: 8 }} /> : null}
    </View>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** Circular progress used on download buttons. */
export function ProgressRing({ progress, size = 40, stroke = 3, color = colors.primary, track = colors.lavender, children }:
  { progress: number; size?: number; stroke?: number; color?: string; track?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const value = useSharedValue(progress);
  useEffect(() => { value.value = withTiming(progress, { duration: 260 }); }, [progress, value]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: circumference * (1 - value.value) }));
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <AnimatedCircle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`} animatedProps={props} rotation={-90} origin={`${size / 2}, ${size / 2}`} />
      </Svg>
      {children}
    </View>
  );
}

export function Badge({ label, tint = colors.primaryDeep, background = colors.lavenderSoft, icon }:
  { label: string; tint?: string; background?: string; icon?: IconName }) {
  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      {icon ? <Icon name={icon} size={12} color={tint} strokeWidth={2} /> : null}
      <Txt weight="semibold" size={11.5} color={tint}>{label}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 18, ...shadow },
  iconButton: { borderRadius: 999, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.9)" },
  dot: { position: "absolute", top: 11, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.coral, borderWidth: 1.5, borderColor: "#fff" },
  pill: { height: 56, borderRadius: radius.pill, paddingHorizontal: 24, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  pillCompact: { height: 42, paddingHorizontal: 18, gap: 7 },
  chip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 15, height: 38, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.85)", borderWidth: 1, borderColor: colors.hairline },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipCount: { borderRadius: 999, paddingHorizontal: 6, minWidth: 20, height: 18, alignItems: "center", justifyContent: "center" },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  empty: { alignItems: "center", paddingVertical: 48, paddingHorizontal: 28, gap: 8 },
  emptyIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", marginBottom: 8, ...shadow },
  badge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 9, height: 24, borderRadius: 999, alignSelf: "flex-start" },
});
