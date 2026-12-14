import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, {
  Easing, FadeIn, FadeInDown, FadeOut, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop } from "react-native-svg";

import { GlassAtom, LumaMark } from "@/components/glass";
import { Icon } from "@/components/icons";
import { LevelOptions } from "@/components/level-sheet";
import { Tap, Txt } from "@/components/ui";
import type { Medium } from "@/lib/api";
import type { LevelId } from "@/lib/levels";
import { usePrefs } from "@/lib/prefs";
import { colors, fonts, shadow } from "@/theme";

const media: { id: Medium; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English medium" },
  { id: "si", label: "සිංහල", native: "Sinhala medium" },
  { id: "ta", label: "தமிழ்", native: "Tamil medium" },
];

function Beam({ width, height }: { width: number; height: number }) {
  // Two soft lavender wings that frame the hero, like light falling on the atom.
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
      <Defs>
        <SvgGradient id="wing" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#B9A6FF" stopOpacity={0.85} />
          <Stop offset="0.7" stopColor="#E7DFFD" stopOpacity={0.5} />
          <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </SvgGradient>
      </Defs>
      <Path d={`M0 0 L${width * 0.12} 0 C${width * 0.2} ${height * 0.35} ${width * 0.3} ${height * 0.5} ${width * 0.5} ${height * 0.62} C${width * 0.18} ${height * 0.62} 0 ${height * 0.5} 0 ${height * 0.62} Z`} fill="url(#wing)" />
      <Path d={`M${width} 0 L${width * 0.88} 0 C${width * 0.8} ${height * 0.35} ${width * 0.7} ${height * 0.5} ${width * 0.5} ${height * 0.62} C${width * 0.82} ${height * 0.62} ${width} ${height * 0.5} ${width} ${height * 0.62} Z`} fill="url(#wing)" />
    </Svg>
  );
}

function StartButton({ label, onPress }: { label: string; onPress: () => void }) {
  const nudge = useSharedValue(0);
  useEffect(() => {
    nudge.value = withRepeat(withSequence(
      withTiming(6, { duration: 520, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: 520, easing: Easing.in(Easing.quad) }),
      withTiming(0, { duration: 900 }),
    ), -1, false);
  }, [nudge]);
  const arrow = useAnimatedStyle(() => ({ transform: [{ translateX: nudge.value }] }));
  return (
    <Tap onPress={onPress} style={styles.start} accessibilityRole="button" accessibilityLabel={label}>
      <View style={styles.knob}>
        <Animated.View style={arrow}><Icon name="chevronsRight" size={22} color={colors.navy} strokeWidth={2} /></Animated.View>
      </View>
      <Txt weight="semibold" size={17} color="#fff" style={{ flex: 1, textAlign: "center", marginRight: 52 }}>{label}</Txt>
    </Tap>
  );
}

export default function Welcome() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const [step, setStep] = useState<"hero" | "level" | "setup">("hero");
  const [medium, setMedium] = useState<Medium>(prefs.medium);
  const [level, setLevel] = useState<{ id: LevelId; grade: number } | null>(null);

  const finish = (signIn: boolean) => {
    prefs.update({ onboarded: true, medium, ...(level ? { level: level.id, grade: level.grade } : {}) });
    if (signIn) setTimeout(() => router.push("/sign-in"), 250);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <LinearGradient colors={["#FFFFFF", "#F7F4FF", "#FFFFFF"]} style={StyleSheet.absoluteFill} />
      <Beam width={width} height={height * 0.72} />
      <View style={[styles.brand, { top: insets.top + 12 }]}>
        <LumaMark size={28} />
        <Txt weight="extrabold" size={20} color={colors.navy}>Luma</Txt>
      </View>

      {step !== "level" ? (
        <View style={[styles.hero, { height: height * (step === "hero" ? 0.52 : 0.4), paddingTop: insets.top + 30 }]}>
          <Animated.View entering={FadeIn.duration(900)}>
            <GlassAtom size={Math.min(width * (step === "hero" ? 0.78 : 0.6), 320)} />
          </Animated.View>
        </View>
      ) : null}

      <View style={[styles.bottom, { paddingBottom: insets.bottom + 18 }, step === "level" && { paddingTop: insets.top + 56 }]}>
        {step === "hero" ? (
          <Animated.View key="hero" entering={FadeInDown.duration(600).delay(150)} exiting={FadeOut.duration(200)} style={{ gap: 14 }}>
            <Txt size={33} color={colors.navy} style={styles.title}>
              Your Smart Gateway to{"\n"}
              <Txt weight="extrabold" size={35} color={colors.navy}>Exam Success!</Txt>
            </Txt>
            <Txt size={15.5} color={colors.inkSoft} style={styles.subtitle}>
              Notes and question papers from Grade 1 to A/L, including the Grade 5 Scholarship and O/L, saved offline in your medium.
            </Txt>
            <View style={{ height: 14 }} />
            <StartButton label="Get Started" onPress={() => setStep("level")} />
          </Animated.View>
        ) : step === "level" ? (
          <Animated.View key="level" entering={FadeInDown.duration(500)} exiting={FadeOut.duration(200)} style={{ flex: 1, gap: 12 }}>
            <Txt weight="extrabold" size={28} color={colors.navy} style={{ textAlign: "center" }}>Which grade are you in?</Txt>
            <Txt size={15} color={colors.inkSoft} style={styles.subtitle}>Luma shows the subjects and papers for your class first.</Txt>
            <ScrollView bounces={false} overScrollMode="never" style={{ flex: 1, marginHorizontal: -22 }} contentContainerStyle={{ paddingHorizontal: 22, paddingVertical: 8 }} showsVerticalScrollIndicator={false}>
              <LevelOptions level={level?.id ?? ("" as LevelId)} grade={level?.grade ?? 0} onPick={(id, grade) => setLevel({ id, grade })} />
            </ScrollView>
            <View style={{ opacity: level ? 1 : 0.45 }} pointerEvents={level ? "auto" : "none"}>
              <StartButton label="Continue" onPress={() => setStep("setup")} />
            </View>
          </Animated.View>
        ) : (
          <Animated.View key="setup" entering={FadeInDown.duration(500)} style={{ gap: 14 }}>
            <Txt weight="extrabold" size={28} color={colors.navy} style={{ textAlign: "center" }}>Which medium do you study in?</Txt>
            <Txt size={15} color={colors.inkSoft} style={styles.subtitle}>Luma shows notes and papers in this language first. You can change it any time.</Txt>
            <View style={styles.media}>
              {media.map((item, index) => {
                const active = item.id === medium;
                return (
                  <Animated.View key={item.id} entering={FadeInDown.delay(100 + index * 70).duration(240)} style={{ flex: 1 }}>
                    <Tap onPress={() => setMedium(item.id)} accessibilityRole="radio" accessibilityState={{ selected: active }}
                      style={[styles.medium, active && styles.mediumActive]}>
                      <Txt weight="bold" size={19} color={active ? "#fff" : colors.navy} style={{ fontFamily: fonts.bold }}>{item.label}</Txt>
                      <Txt size={11.5} color={active ? "rgba(255,255,255,0.8)" : colors.muted}>{item.native}</Txt>
                      {active ? <View style={styles.tick}><Icon name="check" size={12} color={colors.primary} strokeWidth={3} /></View> : null}
                    </Tap>
                  </Animated.View>
                );
              })}
            </View>
            <View style={{ height: 4 }} />
            <StartButton label="Sign in to Luma" onPress={() => finish(true)} />
            <Tap onPress={() => finish(false)} haptic={false} style={{ alignSelf: "center", padding: 8 }}>
              <Txt weight="semibold" size={15} color={colors.primary}>Browse as a guest</Txt>
            </Tap>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { position: "absolute", left: 0, right: 0, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, zIndex: 2 },
  hero: { alignItems: "center", justifyContent: "center" },
  bottom: { flex: 1, justifyContent: "flex-end", paddingHorizontal: 22 },
  title: { textAlign: "center", lineHeight: 44 },
  subtitle: { textAlign: "center", lineHeight: 23, paddingHorizontal: 6 },
  start: { height: 66, borderRadius: 999, backgroundColor: colors.navy, flexDirection: "row", alignItems: "center", padding: 7, ...shadow, shadowOpacity: 0.25 },
  knob: { width: 52, height: 52, borderRadius: 26, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  media: { flexDirection: "row", gap: 10, marginTop: 6 },
  medium: { height: 92, borderRadius: 22, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", gap: 4, borderWidth: 1.5, borderColor: colors.hairline, ...shadow },
  mediumActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tick: { position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: 10, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
});
