import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Modal, Pressable, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from "react-native";
import { GestureDetector, GestureHandlerRootView, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  Easing, FadeIn, interpolate, LinearTransition, useAnimatedStyle, useSharedValue, withRepeat, withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { colors, fonts } from "@/theme";
import { Icon, type IconName } from "./icons";
import { Tap, Txt } from "./ui";

const morph = LinearTransition.duration(220);

/** Keeps the last defined value, so a sheet's content stays put while it slides away. */
export function useSticky<T>(value: T | undefined | null) {
  const last = useRef(value);
  if (value !== undefined && value !== null) last.current = value;
  return last.current ?? undefined;
}

interface SheetProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Change this when the sheet moves to another step: the card morphs to the new height and the content cross-fades. */
  step?: string | number;
  dismissible?: boolean;
}

/**
 * Floating card sheet: inset from the screen edges with fully rounded corners, a spring entrance,
 * swipe down to dismiss, and a height that morphs between steps.
 */
export function Sheet({ visible, onClose, children, step = 0, dismissible = true }: SheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [mounted, setMounted] = useState(visible);
  const y = useSharedValue(height);
  const shade = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      y.value = height;
      y.value = withTiming(0, { duration: 240, easing: Easing.out(Easing.cubic) });
      shade.value = withTiming(1, { duration: 260 });
    } else if (mounted) {
      shade.value = withTiming(0, { duration: 220 });
      y.value = withTiming(height, { duration: 260, easing: Easing.in(Easing.cubic) }, (done) => { if (done) scheduleOnRN(setMounted, false); });
    }
  }, [visible]);

  const close = () => { if (dismissible) onClose(); };
  const pan = usePanGesture({
    activeOffsetY: 8,
    failOffsetX: [-24, 24],
    onUpdate: (event) => {
      "worklet";
      const drag = event.translationY;
      // Rubber-band upward drags so the card never detaches from the bottom.
      y.value = drag > 0 ? drag : -Math.sqrt(-drag) * 3;
      shade.value = interpolate(Math.max(drag, 0), [0, 400], [1, 0.35]);
    },
    onDeactivate: (event) => {
      "worklet";
      if (dismissible && (event.translationY > 130 || event.velocityY > 900)) {
        scheduleOnRN(onClose);
      } else {
        y.value = withTiming(0, { duration: 200, easing: Easing.out(Easing.cubic) });
        shade.value = withTiming(1, { duration: 200 });
      }
    },
  });

  const card = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const scrim = useAnimatedStyle(() => ({ opacity: shade.value }));

  if (!mounted) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={close} statusBarTranslucent navigationBarTranslucent>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Animated.View style={[StyleSheet.absoluteFill, scrim]}>
          <Pressable style={styles.scrim} onPress={close} accessibilityLabel="Close" />
        </Animated.View>
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.wrap, { bottom: Math.max(insets.bottom - 24, 10), maxHeight: height - insets.top - 24 }, card]}>
            <Animated.View layout={morph} style={styles.card}>
              <View style={styles.grabber} />
              <Animated.View key={step} entering={FadeIn.duration(260).delay(60)}>{children}</Animated.View>
            </Animated.View>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </Modal>
  );
}

/** Round back and close buttons with an optional small centred title, as in the reference. */
export function SheetHeader({ title, onBack, onClose }: { title?: string; onBack?: () => void; onClose?: () => void }) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Tap onPress={onBack} accessibilityRole="button" accessibilityLabel="Back" style={styles.round} scaleTo={0.9}>
          <Icon name="chevronLeft" size={19} color={colors.ink} strokeWidth={2.2} />
        </Tap>
      ) : <View style={styles.roundGhost} />}
      <Txt weight="semibold" size={15} style={{ flex: 1, textAlign: "center" }} numberOfLines={1}>{title ?? ""}</Txt>
      {onClose ? (
        <Tap onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" style={styles.round} scaleTo={0.9}>
          <Icon name="close" size={17} color={colors.ink} strokeWidth={2.2} />
        </Tap>
      ) : <View style={styles.roundGhost} />}
    </View>
  );
}

export interface Coin { colors: [string, string]; icon?: IconName; label?: string; fg?: string }

function SpinningCoin({ coin, index, count, spin, size, radius }:
  { coin: Coin; index: number; count: number; spin: SharedValue<number>; size: number; radius: number }) {
  const style = useAnimatedStyle(() => {
    const angle = spin.value + (index / count) * Math.PI * 2;
    const depth = Math.cos(angle); // 1 = facing us, -1 = behind
    const near = (depth + 1) / 2;
    return {
      zIndex: Math.round(near * 100),
      opacity: interpolate(near, [0, 0.25, 1], [0, 0.85, 1]),
      transform: [
        { translateX: Math.sin(angle) * radius },
        { translateY: (1 - near) * -6 },
        { scale: 0.58 + near * 0.42 },
        // Coins turn edge-on as they swing to the sides, like the reference's rolling stack.
        { scaleX: 0.3 + 0.7 * Math.pow(near, 1.4) },
      ],
    };
  });
  return (
    <Animated.View style={[styles.coinSlot, { width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }, style]}>
      <LinearGradient colors={coin.colors} start={{ x: 0.15, y: 0 }} end={{ x: 0.85, y: 1 }}
        style={[styles.coin, { width: size, height: size, borderRadius: size / 2 }]}>
        <View style={[styles.coinShine, { borderRadius: size / 2 }]} />
        {coin.icon ? <Icon name={coin.icon} size={size * 0.42} color={coin.fg ?? "#fff"} strokeWidth={2.1} /> : null}
        {coin.label ? <Txt weight="extrabold" size={size * 0.36} color={coin.fg ?? "#fff"} style={{ fontFamily: fonts.extrabold }}>{coin.label}</Txt> : null}
      </LinearGradient>
    </Animated.View>
  );
}

/** A slowly turning ring of coins, the centrepiece illustration of every sheet. */
export function SheetHero({ coins, size = 76, height = 128, speed = 14000 }: { coins: Coin[]; size?: number; height?: number; speed?: number }) {
  const spin = useSharedValue(0);
  useEffect(() => {
    spin.value = 0;
    spin.value = withRepeat(withTiming(Math.PI * 2, { duration: speed, easing: Easing.linear }), -1, false);
  }, [spin, speed]);
  // Repeat short sets so the ring always looks full.
  const ring = coins.length >= 7 ? coins : Array.from({ length: Math.max(7, coins.length * 2) }, (_, i) => coins[i % coins.length]);
  return (
    <View style={[styles.hero, { height }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {ring.map((coin, index) => (
        <SpinningCoin key={index} coin={coin} index={index} count={ring.length} spin={spin} size={size} radius={size * 1.25} />
      ))}
    </View>
  );
}

export function SheetTitle({ title, subtitle, align = "center" }: { title: string; subtitle?: string; align?: "center" | "left" }) {
  return (
    <View style={{ gap: 6, marginTop: 6, marginBottom: 18, paddingHorizontal: align === "center" ? 8 : 0 }}>
      <Txt weight="bold" size={22} color={colors.navy} style={{ textAlign: align, lineHeight: 28 }}>{title}</Txt>
      {subtitle ? <Txt size={14.5} color={colors.muted} style={{ textAlign: align, lineHeight: 21 }}>{subtitle}</Txt> : null}
    </View>
  );
}

interface OptionProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  footer?: ReactNode;
  trailing?: "chevron" | "check" | "none" | ReactNode;
  selected?: boolean;
  disabled?: boolean;
  tint?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/** Soft grey option card: title, a quiet subtitle, an optional row of tokens and a chevron. */
export function SheetOption({ title, subtitle, leading, footer, trailing = "chevron", selected, disabled, tint = colors.primary, onPress, style }: OptionProps) {
  return (
    <Tap onPress={disabled ? undefined : onPress} scaleTo={0.975} accessibilityRole="button" accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      accessibilityState={{ selected, disabled }} style={[styles.option, selected && { borderColor: tint, backgroundColor: "#fff" }, disabled && { opacity: 0.45 }, style]}>
      {leading}
      <View style={{ flex: 1, gap: 2 }}>
        <Txt weight="semibold" size={15.5} color={colors.ink} numberOfLines={1}>{title}</Txt>
        {subtitle ? <Txt size={13} color={colors.muted} numberOfLines={1} style={{ lineHeight: 18 }}>{subtitle}</Txt> : null}
        {footer ? <View style={{ marginTop: 8 }}>{footer}</View> : null}
      </View>
      {trailing === "chevron" ? <Icon name="chevronRight" size={18} color={colors.muted} strokeWidth={2} />
        : trailing === "check" ? (
          <View style={[styles.check, selected && { backgroundColor: tint, borderColor: tint }]}>
            {selected ? <Icon name="check" size={12} color="#fff" strokeWidth={3} /> : null}
          </View>
        ) : trailing === "none" ? null : trailing}
    </Tap>
  );
}

/** Overlapping small discs, like the flag and token stacks under each option in the reference. */
export function TokenStack({ tokens, extra }: { tokens: Coin[]; extra?: number }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {tokens.map((token, index) => (
        <LinearGradient key={index} colors={token.colors} style={[styles.token, { marginLeft: index ? -7 : 0, zIndex: tokens.length - index }]}>
          {token.icon ? <Icon name={token.icon} size={11} color={token.fg ?? "#fff"} strokeWidth={2.4} /> : null}
          {token.label ? <Txt weight="bold" size={9.5} color={token.fg ?? "#fff"}>{token.label}</Txt> : null}
        </LinearGradient>
      ))}
      {extra ? <Txt weight="semibold" size={11.5} color={colors.muted} style={{ marginLeft: 6 }}>+{extra}</Txt> : null}
    </View>
  );
}

export function SheetButton({ label, onPress, disabled, loading, variant = "dark", icon }:
  { label: string; onPress?: () => void; disabled?: boolean; loading?: boolean; variant?: "dark" | "danger" | "soft"; icon?: IconName }) {
  const palette = { dark: { bg: colors.navy, fg: "#fff" }, danger: { bg: colors.danger, fg: "#fff" }, soft: { bg: "#F1EFF7", fg: colors.ink } }[variant];
  return (
    <Tap onPress={disabled || loading ? undefined : () => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined); onPress?.(); }}
      haptic={false} scaleTo={0.97} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: disabled || loading }}
      style={[styles.button, { backgroundColor: palette.bg, opacity: disabled ? 0.4 : 1 }]}>
      {loading ? <LoadingDots color={palette.fg} /> : <>
        {icon ? <Icon name={icon} size={18} color={palette.fg} strokeWidth={2} /> : null}
        <Txt weight="semibold" size={16} color={palette.fg}>{label}</Txt>
      </>}
    </Tap>
  );
}

function LoadingDots({ color }: { color: string }) {
  const t = useSharedValue(0);
  useEffect(() => { t.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.linear }), -1, false); }, [t]);
  return (
    <View style={{ flexDirection: "row", gap: 6 }}>
      {[0, 1, 2].map((index) => <Dot key={index} t={t} index={index} color={color} />)}
    </View>
  );
}

function Dot({ t, index, color }: { t: SharedValue<number>; index: number; color: string }) {
  const style = useAnimatedStyle(() => {
    const phase = (t.value + index / 3) % 1;
    return { opacity: interpolate(phase, [0, 0.5, 1], [0.3, 1, 0.3]), transform: [{ scale: interpolate(phase, [0, 0.5, 1], [0.8, 1.15, 0.8]) }] };
  });
  return <Animated.View style={[{ width: 7, height: 7, borderRadius: 4, backgroundColor: color }, style]} />;
}

export function SheetDots({ count, index }: { count: number; index: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: count }, (_, i) => (
        <Animated.View key={i} layout={morph} style={[styles.dot, i === index && styles.dotOn]} />
      ))}
    </View>
  );
}

export function SheetNote({ children }: { children: ReactNode }) {
  return <Txt size={12.5} color={colors.muted} style={{ textAlign: "center", marginTop: 14, marginBottom: 10, lineHeight: 18 }}>{children}</Txt>;
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: "rgba(16,12,34,0.42)" },
  wrap: { position: "absolute", left: 10, right: 10 },
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 40, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 18, overflow: "hidden",
    shadowColor: "#1B0D45", shadowOpacity: 0.18, shadowRadius: 30, shadowOffset: { width: 0, height: 14 }, elevation: 24,
  },
  grabber: { alignSelf: "center", width: 36, height: 5, borderRadius: 3, backgroundColor: "#E6E3EE", marginBottom: 6 },
  header: { flexDirection: "row", alignItems: "center", gap: 8, height: 44, marginBottom: 2 },
  round: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#F3F1F8", alignItems: "center", justifyContent: "center" },
  roundGhost: { width: 38, height: 38 },
  hero: { alignItems: "center", justifyContent: "center", marginTop: 2, marginBottom: 10 },
  coinSlot: { position: "absolute", left: "50%", top: "50%" },
  coin: {
    alignItems: "center", justifyContent: "center", borderWidth: 2.5, borderColor: "rgba(255,255,255,0.85)",
    shadowColor: "#1B0D45", shadowOpacity: 0.16, shadowRadius: 10, shadowOffset: { width: 0, height: 6 },
  },
  coinShine: { ...StyleSheet.absoluteFill, borderTopWidth: 6, borderColor: "rgba(255,255,255,0.28)" },
  option: {
    flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 24, backgroundColor: "#F6F5FA",
    borderWidth: 1.5, borderColor: "transparent", marginBottom: 10,
  },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: "#DCD8E6", alignItems: "center", justifyContent: "center" },
  token: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: "#fff", alignItems: "center", justifyContent: "center" },
  button: { height: 56, borderRadius: 999, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 6 },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginBottom: 16 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#DCD8E6" },
  dotOn: { width: 18, backgroundColor: colors.navy },
});

const mixWhite = (hex: string, amount: number) => {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((n >> shift) & 255) + (255 - ((n >> shift) & 255)) * amount);
  return `#${[16, 8, 0].map((shift) => channel(shift).toString(16).padStart(2, "0")).join("")}`;
};

/** A coin in one accent colour, lit from the top left. */
export const coin = (tint: string, content: { icon?: IconName; label?: string } = {}): Coin =>
  ({ colors: [mixWhite(tint, 0.35), tint], ...content });
