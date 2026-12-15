import { Platform, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { Icon, type IconName } from "@/components/icons";
import { CheckpointCard, FormulaLabCard, WorkedExampleCard } from "@/components/lesson-interactive";
import { Txt } from "@/components/ui";
import { inline as inlineOf, subscripts, type Formula, type Inline, type Section, type Tone } from "@/lib/note";
import { colors, fonts, radius, shadow } from "@/theme";

/** Serif face for maths, like a printed textbook. Both platforms ship one with full Greek and sub/superscripts. */
export const mathFont = Platform.select({ ios: "Times New Roman", default: "serif" });
const mathInk = "#2B1C70";

export const toneStyle = (tone: Tone, accent: { tint: string; soft: string }) => {
  const map: Record<Tone, { icon: IconName; tint: string; soft: string; kicker: string }> = {
    core: { icon: "book", tint: accent.tint, soft: accent.soft, kicker: "Core idea" },
    formula: { icon: "calculator", tint: colors.primaryDeep, soft: colors.lavenderSoft, kicker: "Formulas" },
    example: { icon: "pen", tint: "#2A86C9", soft: colors.skySoft, kicker: "Example" },
    exam: { icon: "star", tint: "#B7790A", soft: colors.amberSoft, kicker: "Exam tip" },
    practical: { icon: "flask", tint: "#1E9467", soft: colors.mintSoft, kicker: "Practical" },
    apply: { icon: "globe", tint: "#2A86C9", soft: colors.skySoft, kicker: "Real world" },
    caution: { icon: "info", tint: "#D2504C", soft: colors.coralSoft, kicker: "Watch out" },
    topic: { icon: "layers", tint: colors.primaryDeep, soft: colors.lavenderSoft, kicker: "Concept" },
  };
  return map[tone];
};

/** Maths text with `_sub` subscripts drawn smaller. */
function MathRun({ text, size, color = mathInk }: { text: string; size: number; color?: string }) {
  return (
    <Text style={{ fontFamily: mathFont, fontSize: size, color }}>
      {subscripts(text).map((part, index) => part.sub
        ? <Text key={index} style={{ fontSize: size * 0.66 }}>{part.text}</Text>
        : part.text)}
    </Text>
  );
}

/** Prose with maths spans set in the serif face. */
export function Rich({ parts, size = 16, color = colors.ink, lineHeight = 27, weight = "regular" as const, lead }:
  { parts: Inline[]; size?: number; color?: string; lineHeight?: number; weight?: "regular" | "medium"; lead?: string }) {
  return (
    <Text style={{ fontFamily: fonts[weight], fontSize: size, color, lineHeight, letterSpacing: -0.1 }}>
      {lead ? <Text style={{ fontFamily: fonts.bold, color: colors.navy }}>{lead}: </Text> : null}
      {parts.map((part, index) => part.kind === "math"
        ? <MathRun key={index} text={part.text} size={size + 1.5} />
        : part.text)}
    </Text>
  );
}

/** Display formula laid out word by word so subscripts can sit below the baseline like printed maths. */
function FormulaExpr({ expr }: { expr: string }) {
  // Keep bracketed groups such as "cos(ωt + φ)" on one line.
  const words: string[] = [];
  let depth = 0;
  for (const token of expr.split(/\s+/).filter(Boolean)) {
    if (depth > 0) words[words.length - 1] += ` ${token}`;
    else words.push(token);
    depth += (token.match(/[([{]/g)?.length ?? 0) - (token.match(/[)\]}]/g)?.length ?? 0);
    depth = Math.max(0, depth);
  }
  return (
    <View style={styles.formulaLine} accessible accessibilityLabel={expr.replace(/_/g, " ")}>
      {words.map((word, index) => (
        <View key={index} style={styles.formulaWord}>
          {subscripts(word, true).map((part, key) => (
            <Text key={key} style={part.sub ? styles.formulaSub : styles.formulaExpr}>{part.text}</Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function FormulaCard({ items, tint }: { items: Formula[]; tint: string }) {
  return (
    <View style={styles.formulaCard}>
      <View style={[styles.formulaRail, { backgroundColor: tint }]} />
      {items.map((item, index) => (
        <View key={index} style={[styles.formulaRow, index > 0 && styles.formulaDivider]}>
          {item.label ? (
            <Txt weight="semibold" size={12} color={colors.muted} style={{ letterSpacing: 0.2 }}>{item.label}</Txt>
          ) : null}
          <FormulaExpr expr={item.expr} />
          {item.note ? (
            <View style={styles.formulaNote}>
              <Rich parts={inlineOf(item.note)} size={13} color={colors.inkSoft} lineHeight={19} />
            </View>
          ) : null}
        </View>
      ))}
    </View>
  );
}

function SectionCard({ section, index, accent, onLayout }:
  { section: Section; index: number; accent: { tint: string; soft: string }; onLayout?: (event: LayoutChangeEvent) => void }) {
  const tone = toneStyle(section.tone, accent);
  const exam = section.tone === "exam";
  return (
    <Animated.View onLayout={onLayout} entering={FadeInDown.delay(60 + index * 60).duration(420)}
      style={[styles.card, exam && { backgroundColor: "#FFFBF1", borderColor: "#F6E3B4", borderWidth: 1 }]}>
      {section.heading ? (
        <View style={styles.cardHeader}>
          <View style={[styles.iconTile, { backgroundColor: tone.soft }]}>
            <Icon name={tone.icon} size={18} color={tone.tint} filled={exam} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt weight="bold" size={11} color={tone.tint} style={{ letterSpacing: 0.9 }}>
              {String(index + 1).padStart(2, "0")} · {tone.kicker.toUpperCase()}
            </Txt>
            <Txt weight="bold" size={18} color={colors.navy} style={{ lineHeight: 24 }}>{section.heading}</Txt>
          </View>
        </View>
      ) : null}
      {section.qualifier ? (
        <View style={[styles.qualifier, { backgroundColor: tone.soft }]}>
          <Rich parts={inlineOf(section.qualifier)} size={13} color={colors.inkSoft} lineHeight={19} />
        </View>
      ) : null}
      <View style={{ gap: 14 }}>
        {section.pieces.map((piece, key) => {
          if (piece.kind === "para") return <Rich key={key} parts={piece.inline} lead={piece.lead} />;
          if (piece.kind === "formulas") return <FormulaCard key={key} items={piece.items} tint={tone.tint} />;
          if (piece.kind === "example") return <WorkedExampleCard key={key} problem={piece.problem} solution={piece.solution} tint={tone.tint} soft={tone.soft} />;
          if (piece.kind === "checkpoint") return <CheckpointCard key={key} question={piece.question} options={piece.options} answerIndex={piece.answerIndex} explanation={piece.explanation} tint={tone.tint} soft={tone.soft} />;
          if (piece.kind === "lab") return <FormulaLabCard key={key} title={piece.title} formula={piece.formula} vars={piece.vars} op={piece.op} outLabel={piece.outLabel} outUnit={piece.outUnit} tint={tone.tint} soft={tone.soft} />;
          return (
            <View key={key} style={{ gap: 10 }}>
              {piece.items.map((item, row) => (
                <View key={row} style={{ flexDirection: "row", gap: 12 }}>
                  <View style={[styles.bullet, { backgroundColor: tone.tint }]} />
                  <View style={{ flex: 1 }}><Rich parts={item} /></View>
                </View>
              ))}
            </View>
          );
        })}
      </View>
    </Animated.View>
  );
}

export function NoteBody({ sections, accent, onSectionLayout }:
  { sections: Section[]; accent: { tint: string; soft: string }; onSectionLayout?: (index: number, y: number) => void }) {
  return (
    <View style={{ gap: 14 }}>
      {sections.map((section, index) => (
        <SectionCard key={index} section={section} index={index} accent={accent}
          onLayout={onSectionLayout ? (event) => onSectionLayout(index, event.nativeEvent.layout.y) : undefined} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 20, gap: 16, ...shadow },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconTile: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  qualifier: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, marginTop: -4 },
  formulaCard: { backgroundColor: "#F8F6FF", borderRadius: radius.md, borderWidth: 1, borderColor: colors.hairline, overflow: "hidden", paddingLeft: 4 },
  formulaRail: { position: "absolute", left: 0, top: 0, bottom: 0, width: 4 },
  formulaRow: { paddingHorizontal: 16, paddingVertical: 14, gap: 6 },
  formulaDivider: { borderTopWidth: 1, borderTopColor: colors.hairline },
  formulaLine: { flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end", columnGap: 6, rowGap: 2 },
  formulaWord: { flexDirection: "row", alignItems: "flex-end" },
  formulaExpr: { fontFamily: mathFont, fontSize: 22, lineHeight: 30, color: mathInk },
  formulaSub: { fontFamily: mathFont, fontSize: 14, lineHeight: 18, color: mathInk, transform: [{ translateY: 3 }] },
  formulaNote: { alignSelf: "flex-start", backgroundColor: "#fff", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: colors.hairline },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 11 },
});
