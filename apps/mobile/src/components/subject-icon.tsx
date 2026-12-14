import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  cancelAnimation, Easing, interpolate, type SharedValue, useAnimatedStyle, useReducedMotion, useSharedValue,
  withDelay, withRepeat, withSequence, withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { Icon, type IconName } from "@/components/icons";
import { Txt } from "@/components/ui";
import { subjectAccent } from "@/theme";

/**
 * A living tile for each subject: a lit gradient square whose glyph moves in a short, quiet loop
 * (electrons orbit, bubbles rise, a leaf sways, a wave travels, a cursor blinks). A soft light
 * sweeps across every few seconds. Motion stops when the system asks for reduced motion.
 */

type Kind = "physics" | "chemistry" | "biology" | "maths" | "ict" | "clock" | "chart" | "globe" | "pen" | "heart" | "layers"
  | "book" | "compass" | "palette" | "twinkle" | "float" | "letters";

/** The subject's name wins when it is specific; otherwise the icon picks the motion. */
const kindFor = (subject: string, icon?: IconName): Kind => {
  const name = subject.toLowerCase();
  if (name.includes("physics")) return "physics";
  if (name.includes("chemistry")) return "chemistry";
  if (name.includes("biology")) return "biology";
  if (name.includes("math")) return "maths";
  if (name === "ict" || name.includes("information") || name.includes("computer")) return "ict";
  switch (icon) {
    case "flask": return "chemistry";
    case "leaf": return "biology";
    case "calculator": return "maths";
    case "cpu": return "ict";
    case "clock": return "clock";
    case "chart": return "chart";
    case "globe": return "globe";
    case "pen": return "pen";
    case "heart": return "heart";
    case "layers": return "layers";
    case "book": return "book";
    case "compass": return "compass";
    case "palette": return "palette";
    case "sparkle": case "star": case "trophy": case "grad": return "twinkle";
    case undefined: return "letters";
    default: return "float";
  }
};

/** Colours for subjects outside the four A/L sciences, so a level's grid reads as a set of distinct tiles. */
const palette = ["#5B8DEF", "#F08A4B", "#2FB37A", "#8F5CF6", "#14A3B8", "#EF6F8E", "#F5A524", "#6366F1", "#0EA5A0", "#E0567A"];
export const tintForSubject = (subject: string) => {
  const slug = subject.toLowerCase().replace(/\s+/g, "-");
  if (subjectAccent[slug]) return subjectAccent[slug].tint;
  let hash = 7;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return palette[hash % palette.length];
};

const lighten = (hex: string, amount: number) => {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((n >> shift) & 255) + (255 - ((n >> shift) & 255)) * amount);
  return `#${[16, 8, 0].map((shift) => channel(shift).toString(16).padStart(2, "0")).join("")}`;
};

/** A 0→1 clock that loops forever on the UI thread, or holds still under reduced motion. */
function useLoop(duration: number, { delay = 0, still = false, ease = Easing.linear }: { delay?: number; still?: boolean; ease?: (t: number) => number } = {}) {
  const t = useSharedValue(0);
  useEffect(() => {
    if (still) { t.value = 0.25; return; }
    t.value = withDelay(delay, withRepeat(withTiming(1, { duration, easing: ease }), -1, false));
    return () => cancelAnimation(t);
  }, [delay, duration, ease, still, t]);
  return t;
}

const white = "#fff";

/* ───────── Physics: two tilted orbits, an electron riding each ───────── */

function Orbit({ size, tilt, clock, offset }: { size: number; tilt: number; clock: SharedValue<number>; offset: number }) {
  const ring = size * 0.74;
  const dot = size * 0.13;
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${(clock.value + offset) * 360}deg` }] }));
  return (
    <View style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center", transform: [{ rotate: `${tilt}deg` }, { scaleY: 0.42 }] }]}>
      <View style={{ width: ring, height: ring, borderRadius: ring / 2, borderWidth: 1.6, borderColor: "rgba(255,255,255,0.75)" }} />
      <Animated.View style={[{ position: "absolute", width: ring, height: ring }, spin]}>
        <View style={{ position: "absolute", top: -dot / 2 + 0.8, left: ring / 2 - dot / 2, width: dot, height: dot * 1.6, borderRadius: dot, backgroundColor: white }} />
      </Animated.View>
    </View>
  );
}

function Physics({ size, still }: { size: number; still: boolean }) {
  const clock = useLoop(2600, { still });
  const pulse = useLoop(1300, { still, ease: Easing.inOut(Easing.sin) });
  const core = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(Math.sin(pulse.value * Math.PI * 2), [-1, 1], [0.85, 1.1]) }] }));
  const nucleus = size * 0.16;
  return (
    <View style={StyleSheet.absoluteFill}>
      <Orbit size={size} tilt={35} clock={clock} offset={0} />
      <Orbit size={size} tilt={-35} clock={clock} offset={0.5} />
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Animated.View style={[{ width: nucleus, height: nucleus, borderRadius: nucleus / 2, backgroundColor: white }, core]} />
      </View>
    </View>
  );
}

/* ───────── Chemistry: a flask with bubbles drifting up ───────── */

function Bubble({ size, x, r, delay, still }: { size: number; x: number; r: number; delay: number; still: boolean }) {
  const t = useLoop(1700, { delay, still, ease: Easing.out(Easing.quad) });
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 0.15, 0.75, 1], [0, 1, 0.9, 0]),
    transform: [{ translateY: interpolate(t.value, [0, 1], [0, -size * 0.34]) }, { scale: interpolate(t.value, [0, 1], [0.6, 1.15]) }],
  }));
  const d = size * r;
  return <Animated.View style={[{ position: "absolute", left: size * x - d / 2, top: size * 0.62, width: d, height: d, borderRadius: d, borderWidth: 1.3, borderColor: white }, style]} />;
}

function Chemistry({ size, still }: { size: number; still: boolean }) {
  const slosh = useLoop(2400, { still, ease: Easing.inOut(Easing.sin) });
  const liquid = useAnimatedStyle(() => ({ transform: [{ rotate: `${Math.sin(slosh.value * Math.PI * 2) * 4}deg` }] }));
  const s = size * 0.62;
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={liquid}>
        <Svg width={s} height={s} viewBox="0 0 24 24">
          <Path d="M8.6 9.8 4.9 17.2A2 2 0 0 0 6.7 20h10.6a2 2 0 0 0 1.8-2.8l-3.7-7.4" fill="rgba(255,255,255,0.35)" />
          <Path d="M9.5 3.5h5M10.3 3.5v6.1L4.9 17.2A2 2 0 0 0 6.7 20h10.6a2 2 0 0 0 1.8-2.8l-5.4-7.6V3.5" stroke={white} strokeWidth={1.9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Animated.View>
      <Bubble size={size} x={0.44} r={0.09} delay={0} still={still} />
      <Bubble size={size} x={0.56} r={0.065} delay={600} still={still} />
      <Bubble size={size} x={0.5} r={0.05} delay={1150} still={still} />
    </View>
  );
}

/* ───────── Biology: a leaf swaying on its stem ───────── */

function Biology({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(3000, { still, ease: Easing.inOut(Easing.sin) });
  const s = size * 0.64;
  const sway = useAnimatedStyle(() => ({
    transform: [{ translateY: s / 2 }, { rotate: `${Math.sin(t.value * Math.PI * 2) * 9}deg` }, { translateY: -s / 2 }],
  }));
  const breathe = useAnimatedStyle(() => ({ opacity: interpolate(Math.sin(t.value * Math.PI * 2), [-1, 1], [0.35, 0.75]) }));
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={sway}>
        <Svg width={s} height={s} viewBox="0 0 24 24">
          <Path d="M5 19C5 10 10.5 4.5 20 4.5 20 14 14.5 19 7 19z" fill="rgba(255,255,255,0.3)" stroke={white} strokeWidth={1.9} strokeLinejoin="round" />
          <Path d="M4 20.5c3.5-4.5 7-8.2 11.5-11.5" stroke={white} strokeWidth={1.9} strokeLinecap="round" fill="none" />
        </Svg>
      </Animated.View>
      <Animated.View style={[{ position: "absolute", right: size * 0.2, top: size * 0.2, width: size * 0.08, height: size * 0.08, borderRadius: size, backgroundColor: white }, breathe]} />
    </View>
  );
}

/* ───────── Maths: a sine wave travelling across a pair of axes ───────── */

function Maths({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(1800, { still });
  const box = size * 0.6;
  const wave = box; // one period per box width; the path holds two so it can slide seamlessly.
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: -t.value * wave }] }));
  const amp = box * 0.2;
  const mid = box * 0.5;
  let d = `M0 ${mid}`;
  for (let i = 1; i <= 48; i++) {
    const x = (i / 48) * wave * 2;
    d += ` L${x.toFixed(2)} ${(mid - Math.sin((x / wave) * Math.PI * 2) * amp).toFixed(2)}`;
  }
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <View style={{ width: box, height: box }}>
        <Svg width={box} height={box} style={StyleSheet.absoluteFill}>
          <Path d={`M1 ${mid}H${box}M${box * 0.12} 1V${box - 1}`} stroke="rgba(255,255,255,0.55)" strokeWidth={1.3} strokeLinecap="round" />
        </Svg>
        <View style={{ width: box, height: box, overflow: "hidden" }}>
          <Animated.View style={[{ width: wave * 2, height: box }, slide]}>
            <Svg width={wave * 2} height={box}><Path d={d} stroke={white} strokeWidth={2.1} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Svg>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

/* ───────── ICT: a terminal prompt with a blinking cursor ───────── */

function Ict({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(1000, { still });
  const blink = useAnimatedStyle(() => ({ opacity: t.value < 0.5 ? 1 : 0 }));
  const typing = useLoop(2600, { still, ease: Easing.inOut(Easing.quad) });
  const line = useAnimatedStyle(() => ({ width: interpolate(typing.value, [0, 0.6, 1], [0, size * 0.22, size * 0.22]) }));
  const s = size * 0.66;
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Svg width={s} height={s} viewBox="0 0 24 24">
        <Rect x={3} y={4.5} width={18} height={15} rx={3.2} stroke={white} strokeWidth={1.8} fill="rgba(255,255,255,0.18)" />
        <Path d="m7.2 10 2.6 2.2-2.6 2.2" stroke={white} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Circle cx={6} cy={7} r={0.7} fill={white} />
        <Circle cx={8.2} cy={7} r={0.7} fill="rgba(255,255,255,0.7)" />
      </Svg>
      <View style={{ position: "absolute", left: size * 0.5, top: size * 0.53, flexDirection: "row", alignItems: "center", gap: 1 }}>
        <Animated.View style={[{ height: 2, borderRadius: 1, backgroundColor: "rgba(255,255,255,0.75)" }, line]} />
        <Animated.View style={[{ width: 2, height: size * 0.14, borderRadius: 1, backgroundColor: white }, blink]} />
      </View>
    </View>
  );
}

/* ───────── Anything else: its initials, gently breathing ───────── */

function Letters({ size, subject, still }: { size: number; subject: string; still: boolean }) {
  const t = useLoop(2800, { still, ease: Easing.inOut(Easing.sin) });
  const breathe = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(Math.sin(t.value * Math.PI * 2), [-1, 1], [0.94, 1.04]) }] }));
  const letters = subject.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean).map((word) => word[0]).join("").slice(0, 2).toUpperCase() || "?";
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={breathe}><Txt weight="extrabold" size={size * 0.34} color={white}>{letters}</Txt></Animated.View>
    </View>
  );
}

/* ───────── History: a clock whose hands sweep round ───────── */

function Hand({ length, width, clock, turns }: { length: number; width: number; clock: SharedValue<number>; turns: number }) {
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${clock.value * 360 * turns}deg` }] }));
  return (
    <Animated.View style={[{ position: "absolute", width: length * 2, height: length * 2, alignItems: "center" }, spin]}>
      <View style={{ width, height: length, borderRadius: width, backgroundColor: white }} />
    </Animated.View>
  );
}

function ClockFace({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(6000, { still });
  const face = size * 0.6;
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <View style={{ width: face, height: face, borderRadius: face, borderWidth: 1.9, borderColor: white, backgroundColor: "rgba(255,255,255,0.18)" }} />
      <Hand length={face * 0.3} width={2.2} clock={t} turns={1} />
      <Hand length={face * 0.38} width={1.5} clock={t} turns={12} />
      <View style={{ position: "absolute", width: 4, height: 4, borderRadius: 2, backgroundColor: white }} />
    </View>
  );
}

/* ───────── Economics and accounts: bars that rise in turn ───────── */

function Bar({ size, max, delay, still }: { size: number; max: number; delay: number; still: boolean }) {
  const t = useLoop(2400, { delay, still, ease: Easing.inOut(Easing.cubic) });
  const style = useAnimatedStyle(() => ({ height: size * interpolate(Math.sin(t.value * Math.PI * 2), [-1, 1], [max * 0.45, max]) }));
  return <Animated.View style={[{ width: size * 0.11, borderRadius: 2.5, backgroundColor: white }, style]} />;
}

function Chart({ size, still }: { size: number; still: boolean }) {
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <View style={{ height: size * 0.46, flexDirection: "row", alignItems: "flex-end", gap: size * 0.07 }}>
        <Bar size={size} max={0.24} delay={0} still={still} />
        <Bar size={size} max={0.4} delay={300} still={still} />
        <Bar size={size} max={0.32} delay={600} still={still} />
      </View>
      <View style={{ position: "absolute", bottom: size * 0.24, width: size * 0.5, height: 1.8, borderRadius: 1, backgroundColor: "rgba(255,255,255,0.7)" }} />
    </View>
  );
}

/* ───────── Languages: a globe that turns ───────── */

function Globe({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(2600, { still });
  const g = size * 0.58;
  const meridian = useAnimatedStyle(() => ({ transform: [{ scaleX: Math.cos(t.value * Math.PI * 2) }] }));
  const meridian2 = useAnimatedStyle(() => ({ transform: [{ scaleX: Math.cos(t.value * Math.PI * 2 + Math.PI / 2) }] }));
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <View style={{ width: g, height: g, borderRadius: g, borderWidth: 1.9, borderColor: white, backgroundColor: "rgba(255,255,255,0.16)", overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
        <View style={{ position: "absolute", width: g, height: 1.6, backgroundColor: "rgba(255,255,255,0.8)" }} />
        <View style={{ position: "absolute", top: g * 0.26, width: g, height: 1.2, backgroundColor: "rgba(255,255,255,0.5)" }} />
        <View style={{ position: "absolute", bottom: g * 0.26, width: g, height: 1.2, backgroundColor: "rgba(255,255,255,0.5)" }} />
        <Animated.View style={[{ position: "absolute", width: g * 0.5, height: g, borderRadius: g, borderWidth: 1.5, borderColor: white }, meridian]} />
        <Animated.View style={[{ position: "absolute", width: g * 0.5, height: g, borderRadius: g, borderWidth: 1.2, borderColor: "rgba(255,255,255,0.6)" }, meridian2]} />
      </View>
    </View>
  );
}

/* ───────── Writing: a pen drawing a line ───────── */

function Writing({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(2200, { still, ease: Easing.inOut(Easing.quad) });
  const span = size * 0.44;
  const pen = useAnimatedStyle(() => {
    const p = interpolate(t.value, [0, 0.7, 1], [0, 1, 0]);
    return { transform: [{ translateX: p * span - span / 2 }, { translateY: Math.sin(t.value * Math.PI * 8) * 1.2 }, { rotate: "-8deg" }] };
  });
  const ink = useAnimatedStyle(() => ({ width: interpolate(t.value, [0, 0.7, 0.85, 1], [0, span, span, 0]), opacity: interpolate(t.value, [0, 0.8, 1], [1, 1, 0]) }));
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={[{ marginTop: -size * 0.1 }, pen]}><Icon name="pen" size={size * 0.5} color={white} strokeWidth={2.1} /></Animated.View>
      <View style={{ position: "absolute", bottom: size * 0.2, left: size * 0.28, width: span }}>
        <Animated.View style={[{ height: 2.2, borderRadius: 1.1, backgroundColor: white }, ink]} />
      </View>
    </View>
  );
}

/* ───────── Values and health: a heartbeat ───────── */

function Heartbeat({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(1400, { still });
  const beat = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(t.value, [0, 0.1, 0.2, 0.3, 0.45, 1], [1, 1.16, 1, 1.1, 1, 1]) }] }));
  const ring = useAnimatedStyle(() => ({ opacity: interpolate(t.value, [0, 0.1, 0.7], [0, 0.6, 0]), transform: [{ scale: interpolate(t.value, [0, 0.7], [0.7, 1.5]) }] }));
  const r = size * 0.5;
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={[{ position: "absolute", width: r, height: r, borderRadius: r, borderWidth: 1.5, borderColor: white }, ring]} />
      <Animated.View style={beat}><Icon name="heart" size={size * 0.48} color={white} strokeWidth={2} /></Animated.View>
    </View>
  );
}

/* ───────── Practical skills, patterns: layers that breathe apart ───────── */

function Sheet3({ size, index, t }: { size: number; index: number; t: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: (index - 1) * interpolate(Math.sin(t.value * Math.PI * 2), [-1, 1], [size * 0.07, size * 0.12]) }] }));
  const w = size * 0.5;
  return (
    <Animated.View style={[{ position: "absolute" }, style]}>
      <Svg width={w} height={w * 0.5} viewBox="0 0 20 10">
        <Path d="M10 1 19 5 10 9 1 5Z" fill={index === 0 ? white : "rgba(255,255,255,0.3)"} stroke={white} strokeWidth={1.2} strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}

function Layers({ size, still }: { size: number; still: boolean }) {
  const t = useLoop(2400, { still, ease: Easing.inOut(Easing.sin) });
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Sheet3 size={size} index={2} t={t} />
      <Sheet3 size={size} index={1} t={t} />
      <Sheet3 size={size} index={0} t={t} />
    </View>
  );
}

/* ───────── Icons with a simple move: flip, swing, tilt, twinkle, float ───────── */

function Moving({ size, icon, motion, still }: { size: number; icon: IconName; motion: "flip" | "swing" | "tilt" | "twinkle" | "float"; still: boolean }) {
  const t = useLoop(motion === "twinkle" ? 2200 : motion === "flip" ? 3200 : 2600, { still, ease: Easing.inOut(Easing.sin) });
  const style = useAnimatedStyle(() => {
    const wave = Math.sin(t.value * Math.PI * 2);
    switch (motion) {
      case "flip": return { transform: [{ perspective: 200 }, { rotateY: `${interpolate(t.value, [0, 0.35, 0.65, 1], [0, 0, 180, 360])}deg` }] };
      case "swing": return { transform: [{ rotate: `${wave * 22}deg` }] };
      case "tilt": return { transform: [{ rotate: `${wave * 10}deg` }, { translateY: wave * 1.2 }] };
      case "twinkle": return { transform: [{ rotate: `${wave * 14}deg` }, { scale: interpolate(wave, [-1, 1], [0.88, 1.1]) }] };
      default: return { transform: [{ translateY: wave * size * 0.05 }] };
    }
  });
  const glint = useAnimatedStyle(() => ({ opacity: motion === "twinkle" ? interpolate(Math.sin(t.value * Math.PI * 4), [-1, 1], [0, 1]) : 0 }));
  return (
    <View style={[StyleSheet.absoluteFill, styles.center]}>
      <Animated.View style={style}><Icon name={icon} size={size * 0.56} color={white} strokeWidth={2} /></Animated.View>
      <Animated.View style={[{ position: "absolute", top: size * 0.2, right: size * 0.2, width: size * 0.07, height: size * 0.07, borderRadius: size, backgroundColor: white }, glint]} />
    </View>
  );
}

/* ───────── The tile ───────── */

function Sheen({ size, still, delay }: { size: number; still: boolean; delay: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    t.value = withDelay(delay, withRepeat(withSequence(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }), withTiming(1, { duration: 3200 }), withTiming(0, { duration: 0 })), -1, false));
    return () => cancelAnimation(t);
  }, [delay, still, t]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: interpolate(t.value, [0, 1], [-size * 1.2, size * 1.2]) }, { rotate: "20deg" }] }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", top: -size * 0.3, width: size * 0.35, height: size * 1.6 }, style]}>
      <LinearGradient colors={["rgba(255,255,255,0)", "rgba(255,255,255,0.38)", "rgba(255,255,255,0)"]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

export function SubjectIcon({ subject, icon, size = 44, radius, tint, delay = 0 }:
  { subject: string; icon?: IconName; size?: number; radius?: number; tint?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const color = tint ?? tintForSubject(subject);
  const kind = kindFor(subject, icon);
  const still = reduced;
  const body = (() => {
    switch (kind) {
      case "physics": return <Physics size={size} still={still} />;
      case "chemistry": return <Chemistry size={size} still={still} />;
      case "biology": return <Biology size={size} still={still} />;
      case "maths": return <Maths size={size} still={still} />;
      case "ict": return <Ict size={size} still={still} />;
      case "clock": return <ClockFace size={size} still={still} />;
      case "chart": return <Chart size={size} still={still} />;
      case "globe": return <Globe size={size} still={still} />;
      case "pen": return <Writing size={size} still={still} />;
      case "heart": return <Heartbeat size={size} still={still} />;
      case "layers": return <Layers size={size} still={still} />;
      case "book": return <Moving size={size} icon="book" motion="flip" still={still} />;
      case "compass": return <Moving size={size} icon="compass" motion="swing" still={still} />;
      case "palette": return <Moving size={size} icon="palette" motion="tilt" still={still} />;
      case "twinkle": return <Moving size={size} icon={icon ?? "sparkle"} motion="twinkle" still={still} />;
      case "float": return <Moving size={size} icon={icon ?? "book"} motion="float" still={still} />;
      default: return <Letters size={size} subject={subject} still={still} />;
    }
  })();
  return (
    <View accessible={false} style={[styles.tile, { width: size, height: size, borderRadius: radius ?? size * 0.32, shadowColor: color }]}>
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius ?? size * 0.32, overflow: "hidden" }]}>
        <LinearGradient colors={[lighten(color, 0.3), color, color]} locations={[0, 0.6, 1]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <View style={[styles.rim, { borderRadius: radius ?? size * 0.32 }]} />
        {body}
        <Sheen size={size} still={reduced} delay={delay} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center" },
  tile: { shadowOpacity: 0.28, shadowRadius: 8, shadowOffset: { width: 0, height: 5 } },
  rim: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderWidth: 1, borderColor: "rgba(255,255,255,0.28)" },
});
