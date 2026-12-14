import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown, LinearTransition } from "react-native-reanimated";

import { levels, type LevelId } from "@/lib/levels";
import { usePrefs } from "@/lib/prefs";
import { colors, radius, shadow } from "@/theme";
import { Icon } from "./icons";
import { coin, Sheet, SheetButton, SheetHeader, SheetHero, SheetOption, SheetTitle } from "./sheet";
import { Tap, Txt } from "./ui";

interface OptionsProps { level: LevelId; grade: number; onPick: (level: LevelId, grade: number) => void; compact?: boolean }

/** Every study level as a card; the chosen one opens to show its grades. */
export function LevelOptions({ level, grade, onPick, compact }: OptionsProps) {
  return (
    <View style={{ gap: compact ? 8 : 10 }}>
      {levels.map((item, index) => {
        const active = item.id === level;
        return (
          <Animated.View key={item.id} entering={FadeInDown.delay(60 + index * 45).duration(240)} layout={LinearTransition.duration(200)}>
            <Tap onPress={() => onPick(item.id, active ? grade : item.grades[0])} scaleTo={0.985}
              accessibilityRole="radio" accessibilityState={{ selected: active }} accessibilityLabel={`${item.name}, ${item.short}`}
              style={[styles.option, compact && styles.optionCompact, active && { borderColor: item.tint, backgroundColor: item.soft }]}>
              <View style={styles.row}>
                <View style={[styles.mark, { backgroundColor: active ? item.tint : item.soft }]}>
                  <Icon name={item.icon} size={20} color={active ? "#fff" : item.tint} strokeWidth={2} />
                </View>
                <View style={{ flex: 1 }}>
                  <Txt weight="bold" size={16}>{item.short}</Txt>
                  <Txt size={12.5} color={colors.muted} numberOfLines={1}>{item.exam && item.exam !== item.short ? item.exam : item.name} · {item.tagline}</Txt>
                </View>
                <View style={[styles.radio, active && { borderColor: item.tint, backgroundColor: item.tint }]}>
                  {active ? <Icon name="check" size={12} color="#fff" strokeWidth={3} /> : null}
                </View>
              </View>
              {active && item.grades.length > 1 ? (
                <Animated.View entering={FadeIn.duration(220)} style={styles.grades}>
                  {item.grades.map((value) => {
                    const on = value === grade;
                    return (
                      <Tap key={value} onPress={() => onPick(item.id, value)} scaleTo={0.94} accessibilityRole="radio"
                        accessibilityState={{ selected: on }} accessibilityLabel={`Grade ${value}`}
                        style={[styles.grade, on && { backgroundColor: item.tint, borderColor: item.tint }]}>
                        <Txt weight="semibold" size={13.5} color={on ? "#fff" : colors.inkSoft}>Grade {value}</Txt>
                      </Tap>
                    );
                  })}
                </Animated.View>
              ) : null}
            </Tap>
          </Animated.View>
        );
      })}
    </View>
  );
}

/** Two-step sheet: pick a level, then a grade inside it. Changes the class everywhere in the app. */
export function LevelSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const prefs = usePrefs();
  const [step, setStep] = useState<LevelId | null>(null);
  const [grade, setGrade] = useState(prefs.grade);
  useEffect(() => { if (visible) { setStep(null); setGrade(prefs.grade); } }, [visible]);

  const chosen = step ? levels.find((item) => item.id === step)! : null;
  const pick = (id: LevelId) => {
    const level = levels.find((item) => item.id === id)!;
    if (level.grades.length === 1) {
      prefs.update({ level: id, grade: level.grades[0] });
      setTimeout(onClose, 160);
      return;
    }
    setGrade(id === prefs.level ? prefs.grade : level.grades[0]);
    setStep(id);
  };

  return (
    <Sheet visible={visible} onClose={onClose} step={step ?? "levels"}>
      {!chosen ? (
        <>
          <SheetHeader onClose={onClose} />
          <SheetHero coins={levels.map((item) => coin(item.tint, { icon: item.icon }))} />
          <SheetTitle title="What are you studying?" subtitle="Luma shows the subjects and papers for your class first." />
          {levels.map((item) => {
            const active = item.id === prefs.level;
            return (
              <SheetOption key={item.id} title={item.short} selected={active} tint={item.tint}
                subtitle={active ? `${item.exam && item.exam !== item.short ? item.exam : item.name} · Grade ${prefs.grade}` : item.tagline}
                leading={<View style={[styles.mark, { backgroundColor: active ? item.tint : item.soft }]}>
                  <Icon name={item.icon} size={19} color={active ? "#fff" : item.tint} strokeWidth={2} /></View>}
                trailing={item.grades.length === 1 && active ? "check" : "chevron"}
                onPress={() => pick(item.id)} style={styles.compact} />
            );
          })}
        </>
      ) : (
        <>
          <SheetHeader title={chosen.short} onBack={() => setStep(null)} onClose={onClose} />
          <SheetHero coins={chosen.subjects.slice(0, 8).map((subject, index) => {
            // Lead with the level colour, then cycle the other level colours so the ring reads as a mix of subjects.
            const palette = [chosen.tint, ...levels.filter((item) => item.id !== chosen.id).map((item) => item.tint)];
            return coin(palette[index % palette.length], { icon: subject.icon });
          })} />
          <SheetTitle title="Which grade are you in?" subtitle={`${chosen.exam ?? chosen.name}. ${chosen.tagline}.`} />
          <View style={styles.gradeRow}>
            {chosen.grades.map((value) => {
              const on = value === grade;
              return (
                <Tap key={value} onPress={() => setGrade(value)} scaleTo={0.95} accessibilityRole="radio" accessibilityState={{ selected: on }}
                  accessibilityLabel={`Grade ${value}`} style={[styles.gradeCard, on && { borderColor: chosen.tint, backgroundColor: "#fff" }]}>
                  <Txt size={12} weight="semibold" color={on ? chosen.tint : colors.muted}>GRADE</Txt>
                  <Txt weight="extrabold" size={30} color={on ? colors.navy : colors.inkSoft}>{value}</Txt>
                  <View style={[styles.gradeTick, on && { backgroundColor: chosen.tint, borderColor: chosen.tint }]}>
                    {on ? <Icon name="check" size={11} color="#fff" strokeWidth={3} /> : null}
                  </View>
                </Tap>
              );
            })}
          </View>
          <SheetButton label={`Continue with Grade ${grade}`} onPress={() => { prefs.update({ level: chosen.id, grade }); onClose(); }} />
        </>
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  compact: { paddingVertical: 12, marginBottom: 8 },
  gradeRow: { flexDirection: "row", gap: 10, marginBottom: 8 },
  gradeCard: { flex: 1, height: 104, borderRadius: 24, backgroundColor: "#F6F5FA", borderWidth: 1.5, borderColor: "transparent", alignItems: "center", justifyContent: "center", gap: 0 },
  gradeTick: { position: "absolute", top: 10, right: 10, width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#DCD8E6", alignItems: "center", justifyContent: "center" },
  option: { padding: 14, borderRadius: radius.lg, backgroundColor: "#fff", borderWidth: 1.5, borderColor: "transparent", ...shadow },
  optionCompact: { padding: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  mark: { width: 44, height: 44, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: colors.hairline, alignItems: "center", justifyContent: "center" },
  grades: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  grade: { paddingHorizontal: 14, height: 36, borderRadius: 999, borderWidth: 1, borderColor: colors.hairline, backgroundColor: "#fff", justifyContent: "center" },
});
