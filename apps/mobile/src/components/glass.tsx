import { useEffect } from "react";
import { View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from "react-native-reanimated";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, RadialGradient, Stop } from "react-native-svg";

function useFloat(distance = 8, duration = 2600) {
  const y = useSharedValue(0);
  useEffect(() => {
    y.value = withRepeat(withSequence(
      withTiming(-distance, { duration, easing: Easing.inOut(Easing.sin) }),
      withTiming(0, { duration, easing: Easing.inOut(Easing.sin) }),
    ), -1, false);
  }, [y, distance, duration]);
  return y;
}

function useSpin(duration = 40000) {
  const angle = useSharedValue(0);
  useEffect(() => {
    angle.value = withRepeat(withTiming(360, { duration, easing: Easing.linear }), -1, false);
  }, [angle, duration]);
  return angle;
}

const OrbitGradients = () => (
  <Defs>
    <LinearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
      <Stop offset="0" stopColor="#8FE3FF" />
      <Stop offset="0.35" stopColor="#7C8BFF" />
      <Stop offset="0.65" stopColor="#B07BFF" />
      <Stop offset="1" stopColor="#F3A8FF" />
    </LinearGradient>
    <LinearGradient id="orbitShade" x1="1" y1="0" x2="0" y2="1">
      <Stop offset="0" stopColor="#5B3FD1" stopOpacity={0.55} />
      <Stop offset="1" stopColor="#5B3FD1" stopOpacity={0} />
    </LinearGradient>
    <RadialGradient id="core" cx="40%" cy="35%" r="65%">
      <Stop offset="0" stopColor="#FFFFFF" />
      <Stop offset="0.45" stopColor="#C8B8FF" />
      <Stop offset="1" stopColor="#7C5CFA" />
    </RadialGradient>
    <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
      <Stop offset="0" stopColor="#B9A6FF" stopOpacity={0.55} />
      <Stop offset="1" stopColor="#B9A6FF" stopOpacity={0} />
    </RadialGradient>
  </Defs>
);

/** Iridescent glass atom: three glossy orbits around a glowing core, drifting and slowly turning. */
export function GlassAtom({ size = 280 }: { size?: number }) {
  const y = useFloat(10, 2800);
  const spin = useSpin(48000);
  const floatStyle = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value}deg` }] }));
  const orbit = (angle: number) => (
    <G key={angle} rotation={angle} origin="150, 150">
      <Ellipse cx={150} cy={150} rx={118} ry={44} stroke="url(#orbit)" strokeWidth={17} fill="none" opacity={0.92} />
      <Ellipse cx={150} cy={150} rx={118} ry={44} stroke="url(#orbitShade)" strokeWidth={17} fill="none" />
      <Ellipse cx={150} cy={146} rx={114} ry={40} stroke="#FFFFFF" strokeWidth={2.6} fill="none" opacity={0.75} strokeDasharray="90 60 30 120" />
      <Ellipse cx={150} cy={153} rx={121} ry={47} stroke="#FFFFFF" strokeWidth={1.2} fill="none" opacity={0.35} />
    </G>
  );
  return (
    <Animated.View style={[{ width: size, height: size }, floatStyle]}>
      <Svg width={size} height={size} viewBox="0 0 300 300" style={{ position: "absolute" }}>
        <OrbitGradients />
        <Circle cx={150} cy={150} r={150} fill="url(#halo)" />
      </Svg>
      <Animated.View style={[{ width: size, height: size }, spinStyle]}>
        <Svg width={size} height={size} viewBox="0 0 300 300">
          <OrbitGradients />
          {[0, 60, 120].map(orbit)}
          <Circle cx={150} cy={150} r={20} fill="url(#core)" />
          <Circle cx={144} cy={143} r={6} fill="#FFFFFF" opacity={0.85} />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}

/** Thick glass torus for hero cards, tilted like a lens catching light. */
export function GlassRing({ size = 170 }: { size?: number }) {
  const y = useFloat(6, 3200);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }, { rotate: "-18deg" }] }));
  return (
    <Animated.View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
          <LinearGradient id="ringBody" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#E9E2FF" />
            <Stop offset="0.3" stopColor="#9EC9FF" />
            <Stop offset="0.55" stopColor="#B48CFF" />
            <Stop offset="0.8" stopColor="#F2A9F5" />
            <Stop offset="1" stopColor="#FFFFFF" />
          </LinearGradient>
          <LinearGradient id="ringInner" x1="1" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#6A47F0" stopOpacity={0.5} />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0.1} />
          </LinearGradient>
        </Defs>
        <Ellipse cx={100} cy={104} rx={74} ry={58} stroke="#6A47F0" strokeOpacity={0.12} strokeWidth={34} fill="none" />
        <Ellipse cx={100} cy={100} rx={74} ry={58} stroke="url(#ringBody)" strokeWidth={30} fill="none" opacity={0.95} />
        <Ellipse cx={100} cy={100} rx={60} ry={45} stroke="url(#ringInner)" strokeWidth={4} fill="none" />
        <Ellipse cx={96} cy={90} rx={80} ry={62} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.8} strokeDasharray="70 200 40 300" />
        <Ellipse cx={100} cy={100} rx={88} ry={72} stroke="#FFFFFF" strokeWidth={1.2} fill="none" opacity={0.5} />
      </Svg>
    </Animated.View>
  );
}

/** Luma wordmark glyph: a small orbit around a dot. */
export function LumaMark({ size = 30 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 40 40">
        <Defs>
          <LinearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#8FE3FF" />
            <Stop offset="0.5" stopColor="#7C5CFA" />
            <Stop offset="1" stopColor="#F3A8FF" />
          </LinearGradient>
        </Defs>
        <Ellipse cx={20} cy={20} rx={17} ry={7} stroke="url(#mark)" strokeWidth={3.4} fill="none" rotation={-35} origin="20, 20" />
        <Ellipse cx={20} cy={20} rx={17} ry={7} stroke="url(#mark)" strokeWidth={3.4} fill="none" rotation={35} origin="20, 20" />
        <Circle cx={20} cy={20} r={3.6} fill="#1B0D45" />
      </Svg>
    </View>
  );
}
