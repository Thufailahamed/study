import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

import { Icon } from "@/components/icons";
import { Tap, Txt } from "@/components/ui";
import { colors, radius } from "@/theme";

/** Collapsible worked example: lets the student try the problem before revealing the steps. */
export function WorkedExampleCard({ title, problem, solution, tint, soft }: {
  title?: string; problem: string; solution: string; tint: string; soft: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    void Haptics.selectionAsync();
    setOpen((v) => !v);
  };
  return (
    <View style={[styles.card, { borderColor: `${tint}33`, backgroundColor: "#FFFFFF" }]}>
      <View style={styles.cardHead}>
        <View style={[styles.pill, { backgroundColor: soft }]}>
          <Icon name="sparkle" size={13} color={tint} filled />
          <Txt weight="bold" size={11.5} color={tint} style={{ letterSpacing: 0.5 }}>
            {(title || "Worked example").toUpperCase()}
          </Txt>
        </View>
      </View>
      <Txt size={15.5} color={colors.ink} style={{ lineHeight: 24 }}>{problem}</Txt>
      <Tap onPress={toggle} scaleTo={0.98} style={[styles.revealBtn, { backgroundColor: open ? soft : colors.navy }]}>
        <Icon name={open ? "chevronDown" : "arrowUpRight"} size={15} color={open ? tint : "#fff"} />
        <Txt weight="bold" size={13.5} color={open ? tint : "#fff"}>
          {open ? "Hide step-by-step solution" : "Show step-by-step solution"}
        </Txt>
      </Tap>
      {open ? (
        <Animated.View entering={FadeIn.duration(220)} style={[styles.solutionBox, { borderLeftColor: tint }]}>
          <Txt weight="bold" size={12} color={tint} style={{ letterSpacing: 0.4, marginBottom: 4 }}>SOLUTION</Txt>
          <Txt size={15} color={colors.inkSoft} style={{ lineHeight: 23 }}>{solution}</Txt>
        </Animated.View>
      ) : null}
    </View>
  );
}

/** Interactive multiple-choice checkpoint with instant feedback and explanation. */
export function CheckpointCard({ question, options, answerIndex, explanation, tint, soft }: {
  question: string; options: string[]; answerIndex: number; explanation: string; tint: string; soft: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const select = (idx: number) => {
    setPicked(idx);
    void Haptics.notificationAsync(
      idx === answerIndex ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
    );
  };

  return (
    <View style={[styles.card, { borderColor: "rgba(91,63,209,0.16)", backgroundColor: "#FAF8FF" }]}>
      <View style={styles.cardHead}>
        <View style={[styles.pill, { backgroundColor: colors.lavender }]}>
          <Icon name="check" size={13} color={colors.primaryDeep} />
          <Txt weight="bold" size={11.5} color={colors.primaryDeep} style={{ letterSpacing: 0.5 }}>QUICK CHECKPOINT</Txt>
        </View>
      </View>
      <Txt weight="semibold" size={15.5} color={colors.navy} style={{ lineHeight: 23 }}>{question}</Txt>
      <View style={{ gap: 8, marginTop: 4 }}>
        {options.map((opt, idx) => {
          const isPicked = picked === idx;
          const isRight = idx === answerIndex;
          const revealed = picked !== null;
          let bg = "#FFFFFF";
          let border = "rgba(27,13,69,0.09)";
          let textColor = colors.ink;
          if (revealed && isRight) {
            bg = "#E7F8EF";
            border = "#2FB37A";
            textColor = "#136F47";
          } else if (isPicked && !isRight) {
            bg = "#FDECEC";
            border = "#E5484D";
            textColor = "#B42318";
          }
          return (
            <Tap key={idx} onPress={() => select(idx)} scaleTo={0.985}
              style={[styles.option, { backgroundColor: bg, borderColor: border }]}>
              <View style={[styles.optBadge, isPicked && { backgroundColor: isRight ? "#2FB37A" : "#E5484D" }, revealed && isRight && { backgroundColor: "#2FB37A" }]}>
                <Txt weight="bold" size={12} color={(isPicked || (revealed && isRight)) ? "#fff" : colors.inkSoft}>
                  {String.fromCharCode(65 + idx)}
                </Txt>
              </View>
              <Txt size={14.5} color={textColor} style={{ flex: 1, lineHeight: 21 }}>{opt}</Txt>
            </Tap>
          );
        })}
      </View>
      {picked !== null ? (
        <Animated.View entering={FadeInDown.duration(220)} style={[styles.explainBox, { borderLeftColor: picked === answerIndex ? "#2FB37A" : tint, backgroundColor: picked === answerIndex ? "#F1FBF6" : soft }]}>
          <Txt weight="bold" size={12.5} color={picked === answerIndex ? "#136F47" : tint}>
            {picked === answerIndex ? "Correct!" : `Correct answer: ${String.fromCharCode(65 + answerIndex)}`}
          </Txt>
          <Txt size={14} color={colors.inkSoft} style={{ lineHeight: 21, marginTop: 3 }}>{explanation}</Txt>
        </Animated.View>
      ) : null}
    </View>
  );
}

export interface LabVar {
  symbol: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  initial: number;
}

/** Interactive formula explorer: lets students adjust variables and see live results. */
export function FormulaLabCard({ title, formula, vars, op, outLabel, outUnit, tint, soft }: {
  title: string; formula: string; vars: LabVar[]; op: string; outLabel: string; outUnit: string; tint: string; soft: string;
}) {
  const [values, setValues] = useState<number[]>(() => vars.map((v) => v.initial));
  const bump = (index: number, delta: number) => {
    void Haptics.selectionAsync();
    setValues((prev) => prev.map((val, i) => {
      if (i !== index) return val;
      const spec = vars[i];
      const next = Math.round((val + delta * spec.step) * 1000) / 1000;
      return Math.min(spec.max, Math.max(spec.min, next));
    }));
  };

  const result = useMemo(() => {
    const [a = 0, b = 0, c = 0] = values;
    switch (op) {
      case "mul": return a * b;
      case "mul3": return a * b * c;
      case "div": return b !== 0 ? a / b : 0;
      case "half_mul_sq": return 0.5 * a * b * b;
      case "suvat_v": return a + b * c;
      case "suvat_s": return a * c + 0.5 * b * c * c;
      case "proj_range": return (a * a * Math.sin(2 * b * Math.PI / 180)) / 9.81;
      case "pendulum_T": return 2 * Math.PI * Math.sqrt(a / 9.81);
      case "shm_vmax": return 2 * Math.PI * a * b;
      case "wave_v": return a * b;
      case "doppler_app": return b < 340 ? a * (340 / (340 - b)) : 0;
      case "ideal_p": return b !== 0 ? (a * 8.31 * c) / b : 0;
      case "grav_g": return b !== 0 ? (6.67e-11 * a * 1e24) / (b * b * 1e12) : 0;
      case "coulomb": return c !== 0 ? (9e9 * a * 1e-6 * b * 1e-6) / (c * c) : 0;
      case "cap_energy": return 0.5 * a * 1e-6 * b * b;
      case "lorentz": return a * b * c;
      case "ohm_i": return b !== 0 ? a / b : 0;
      case "emf_v": return a - b * c;
      case "opamp_inv": return b !== 0 ? -(a / b) * c : 0;
      case "young": return (b * c) !== 0 ? (a * 1) / (b * 1e-6 * (c * 1e-3)) : 0;
      case "photo_k": return Math.max(0, 4.14e-15 * a * 1e14 - b);
      case "decay_n": return a * Math.pow(0.5, c / Math.max(b, 0.1));
      default: return a + b;
    }
  }, [values, op]);

  const formatted = Math.abs(result) >= 10000 || (Math.abs(result) > 0 && Math.abs(result) < 0.01)
    ? result.toExponential(2)
    : Number(result.toFixed(2)).toString();

  return (
    <View style={[styles.card, { borderColor: `${tint}40`, backgroundColor: "#FFFFFF" }]}>
      <View style={styles.cardHead}>
        <View style={[styles.pill, { backgroundColor: soft }]}>
          <Icon name="calculator" size={13} color={tint} />
          <Txt weight="bold" size={11.5} color={tint} style={{ letterSpacing: 0.5 }}>INTERACTIVE LAB · {title.toUpperCase()}</Txt>
        </View>
      </View>
      <View style={[styles.formulaBox, { backgroundColor: soft }]}>
        <Txt weight="extrabold" size={16} color={colors.navy}>{formula}</Txt>
      </View>
      <View style={{ gap: 10 }}>
        {vars.map((v, idx) => (
          <View key={v.symbol} style={styles.varRow}>
            <View style={{ flex: 1 }}>
              <Txt weight="semibold" size={13.5} color={colors.ink}>{v.label} ({v.symbol})</Txt>
              <Txt size={12} color={colors.muted}>{values[idx]} {v.unit}</Txt>
            </View>
            <View style={styles.steppers}>
              <Tap onPress={() => bump(idx, -1)} scaleTo={0.9} style={styles.stepBtn} accessibilityLabel={`Decrease ${v.label}`}>
                <Txt weight="bold" size={16} color={colors.navy}>−</Txt>
              </Tap>
              <Tap onPress={() => bump(idx, 1)} scaleTo={0.9} style={[styles.stepBtn, { backgroundColor: tint }]} accessibilityLabel={`Increase ${v.label}`}>
                <Txt weight="bold" size={16} color="#fff">+</Txt>
              </Tap>
            </View>
          </View>
        ))}
      </View>
      <View style={[styles.resultRow, { borderTopColor: "rgba(27,13,69,0.08)" }]}>
        <Txt weight="semibold" size={13.5} color={colors.inkSoft}>{outLabel}</Txt>
        <Txt weight="extrabold" size={20} color={tint}>{formatted} {outUnit}</Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, padding: 16, borderWidth: 1.5, gap: 10 },
  cardHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pill: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  revealBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 42, borderRadius: 14, marginTop: 4 },
  solutionBox: { borderLeftWidth: 3, paddingLeft: 12, paddingVertical: 4, marginTop: 4 },
  option: { flexDirection: "row", alignItems: "center", gap: 10, padding: 11, borderRadius: 14, borderWidth: 1 },
  optBadge: { width: 26, height: 26, borderRadius: 13, backgroundColor: "#F2EFF9", alignItems: "center", justifyContent: "center" },
  explainBox: { borderLeftWidth: 3, padding: 11, borderRadius: 12, marginTop: 4 },
  formulaBox: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, alignItems: "center" },
  varRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  steppers: { flexDirection: "row", gap: 8 },
  stepBtn: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#F2EFF9", alignItems: "center", justifyContent: "center" },
  resultRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 12, borderTopWidth: 1 },
});
