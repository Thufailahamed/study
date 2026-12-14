import { router, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { GlassRing } from "@/components/glass";
import { Icon } from "@/components/icons";
import { Backdrop, Chip, EmptyState, IconButton, PillButton, Skeleton, Tap, Txt } from "@/components/ui";
import type { Medium, Topic } from "@/lib/api";
import { usePrefs } from "@/lib/prefs";
import { useCatalogue, useSubject } from "@/lib/queries";
import { findLevelSubject, getGradeUnits, getSyllabus, resolveGradeForSubject, type SyllabusUnit } from "@/lib/syllabus";
import { accentFor, colors, mediumLabel, radius, shadow } from "@/theme";

function TopicCard({ topic, subject, medium, index, tint }: { topic: Topic; subject: string; medium: Medium; index: number; tint: string }) {
  const [open, setOpen] = useState(index === 0);
  const minutes = topic.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 50).duration(240)} layout={LinearTransition.duration(200)} style={styles.topic}>
      <Tap onPress={() => setOpen((value) => !value)} scaleTo={0.99} style={styles.topicHead}>
        <View style={[styles.topicIndex, { backgroundColor: tint }]}><Txt weight="bold" size={13} color="#fff">{index + 1}</Txt></View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={12} color={colors.muted} numberOfLines={1}>{topic.unit_title}</Txt>
          <Txt weight="bold" size={15.5} numberOfLines={open ? undefined : 2}>{topic.topic_title}</Txt>
          <Txt size={12} color={colors.inkSoft}>{topic.lessons.length} note{topic.lessons.length === 1 ? "" : "s"}{minutes ? ` · ${minutes} min` : ""}</Txt>
        </View>
        <View style={{ transform: [{ rotate: open ? "90deg" : "0deg" }] }}><Icon name="chevronRight" size={18} color={colors.muted} /></View>
      </Tap>
      {open ? (
        <Animated.View entering={FadeIn.duration(220)} style={{ gap: 8, marginTop: 6 }}>
          {topic.lessons.map((lesson) => (
            <Tap key={lesson.id} onPress={() => router.push({ pathname: "/lesson", params: { subject, lesson: lesson.id, medium } })} style={styles.lesson} scaleTo={0.985}>
              <Icon name="book" size={18} color={tint} />
              <View style={{ flex: 1 }}>
                <Txt weight="semibold" size={14.5} numberOfLines={2}>{lesson.title}</Txt>
                <Txt size={12.5} color={colors.muted} numberOfLines={2}>{lesson.summary}</Txt>
              </View>
              <View style={styles.lessonArrow}><Icon name="arrowUpRight" size={15} color={colors.ink} /></View>
            </Tap>
          ))}
          {topic.outcomes.length ? (
            <View style={styles.outcomes}>
              <Txt weight="semibold" size={12} color={colors.muted}>LEARNING OUTCOMES</Txt>
              {topic.outcomes.slice(0, 4).map((outcome) => (
                <View key={outcome.code} style={{ flexDirection: "row", gap: 8 }}>
                  <Txt weight="bold" size={12.5} color={tint}>{outcome.code}</Txt>
                  <Txt size={12.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 18 }}>{outcome.statement}</Txt>
                </View>
              ))}
            </View>
          ) : null}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

function SyllabusUnitCard({ item, index, tint, soft }: { item: SyllabusUnit; index: number; tint: string; soft: string }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(240)} layout={LinearTransition.duration(200)} style={styles.topic}>
      <Tap onPress={() => setOpen((value) => !value)} scaleTo={0.99} style={styles.topicHead}>
        <View style={[styles.topicIndex, { backgroundColor: tint }]}><Txt weight="bold" size={13} color="#fff">{index + 1}</Txt></View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt weight="bold" size={15.5} numberOfLines={open ? undefined : 2}>{item.title}</Txt>
          <Txt size={12} color={colors.muted} numberOfLines={open ? undefined : 1}>{item.summary}</Txt>
          <Txt size={11.5} color={colors.inkSoft}>
            {item.topics.length} topic{item.topics.length === 1 ? "" : "s"}{item.periods ? ` · ${item.periods} periods` : ""}
          </Txt>
        </View>
        <View style={{ transform: [{ rotate: open ? "90deg" : "0deg" }] }}><Icon name="chevronRight" size={18} color={colors.muted} /></View>
      </Tap>
      {open ? (
        <Animated.View entering={FadeIn.duration(200)} style={[styles.syllabusBody, { backgroundColor: soft }]}>
          <Txt weight="semibold" size={11.5} color={tint} style={{ letterSpacing: 0.6 }}>SYLLABUS TOPICS</Txt>
          {item.topics.map((topic) => (
            <View key={topic} style={styles.syllabusRow}>
              <View style={[styles.syllabusDot, { backgroundColor: tint }]} />
              <Txt size={13.5} color={colors.ink} style={{ flex: 1, lineHeight: 19 }}>{topic}</Txt>
            </View>
          ))}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

export default function SubjectScreen() {
  const { id, grade: gradeParam } = useLocalSearchParams<{ id: string; grade?: string }>();
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const [medium, setMedium] = useState<Medium>(prefs.medium);

  const meta = useMemo(() => findLevelSubject(id), [id]);
  const syllabus = useMemo(() => getSyllabus(id), [id]);
  const parsedParam = gradeParam ? Number(gradeParam) : NaN;
  const initialGrade = resolveGradeForSubject(id, Number.isFinite(parsedParam) ? parsedParam : prefs.grade);
  const [grade, setGrade] = useState<number>(initialGrade);

  const isLive = Boolean(meta?.subject.live);
  const [tab, setTab] = useState<"notes" | "syllabus">(isLive ? "notes" : "syllabus");
  const subject = useSubject(id, medium, isLive);
  const catalogue = useCatalogue();
  const summary = catalogue.data?.subjects.find((item) => item.id === id);

  const accent = meta ? (meta.subject.live ? accentFor(id) : { tint: meta.level.tint, soft: meta.level.soft, grad: meta.level.grad }) : accentFor(id);
  const data = subject.data;
  const availableGrades = useMemo(() => {
    if (syllabus) return Object.keys(syllabus.grades).map(Number).sort((a, b) => a - b);
    return meta?.level.grades ?? [];
  }, [syllabus, meta]);
  const units = useMemo(() => getGradeUnits(id, grade), [id, grade]);

  const totals = useMemo(() => ({
    topics: data?.topics.length ?? 0,
    notes: data?.topics.reduce((sum, topic) => sum + topic.lessons.length, 0) ?? 0,
    cards: data?.cards.length ?? 0,
  }), [data]);

  const syllabusTotals = useMemo(() => ({
    units: units.length,
    topics: units.reduce((sum, item) => sum + item.topics.length, 0),
    grades: availableGrades.length,
  }), [units, availableGrades]);

  const subjectName = data?.subject.name ?? summary?.name ?? meta?.subject.name ?? "Subject";
  const subtitle = tab === "notes" && data?.topics[0]?.syllabus_label
    ? data.topics[0].syllabus_label
    : meta
      ? `Grade ${grade} · ${meta.level.exam ?? meta.level.name}`
      : "National Syllabus";

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" onPress={() => router.back()} />
          <Txt weight="bold" size={18} style={{ flex: 1, textAlign: "center" }} numberOfLines={1}>{meta?.level.short ?? "Subject"}</Txt>
          <IconButton name="papers" label="Question papers" onPress={() => router.navigate({ pathname: "/papers", params: { subject: subjectName } })} />
        </View>

        <Animated.View entering={FadeInDown.duration(500)}>
          <LinearGradient colors={[accent.grad[0], accent.grad[1]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
            <View style={styles.heroRing}><GlassRing size={180} /></View>
            <Txt weight="extrabold" size={30} color={colors.navy} style={{ lineHeight: 36, maxWidth: "75%" }}>{subjectName}</Txt>
            <Txt size={13.5} color={colors.inkSoft} style={{ marginTop: 4 }} numberOfLines={1}>{subtitle}</Txt>
            <View style={styles.heroStats}>
              {(tab === "notes" && isLive
                ? [{ value: totals.topics, label: "Topics" }, { value: totals.notes, label: "Notes" }, { value: totals.cards, label: "Flashcards" }]
                : [{ value: syllabusTotals.units, label: "Units" }, { value: syllabusTotals.topics, label: "Topics" }, { value: `Gr ${grade}`, label: syllabusTotals.grades > 1 ? `of ${syllabusTotals.grades}` : "Grade" }]
              ).map((item) => (
                <View key={item.label} style={styles.heroStat}>
                  <Txt weight="bold" size={20}>{item.value}</Txt>
                  <Txt size={11.5} color={colors.inkSoft}>{item.label}</Txt>
                </View>
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {isLive && syllabus ? (
          <View style={styles.segment} accessibilityRole="tablist">
            {(["notes", "syllabus"] as const).map((item) => {
              const on = tab === item;
              return (
                <Tap key={item} onPress={() => setTab(item)} scaleTo={0.96} accessibilityRole="tab" accessibilityState={{ selected: on }}
                  style={[styles.segmentItem, on && styles.segmentOn]}>
                  <Txt weight={on ? "bold" : "medium"} size={14} color={on ? colors.navy : colors.muted}>
                    {item === "notes" ? "Study notes" : "Syllabus"}
                  </Txt>
                </Tap>
              );
            })}
          </View>
        ) : null}

        {tab === "notes" && isLive ? (
          <>
            <View style={styles.media}>
              {(["en", "si", "ta"] as Medium[]).map((item) => <Chip key={item} label={mediumLabel[item]} active={medium === item} onPress={() => setMedium(item)} />)}
            </View>

            {subject.isLoading ? [0, 1, 2].map((key) => <Skeleton key={key} height={90} round={24} style={{ marginBottom: 12 }} />) : null}
            {subject.isError ? (
              <EmptyState icon="globe" title={`Not yet in ${mediumLabel[medium]}`} body={(subject.error as Error).message}
                action={syllabus ? "View Syllabus" : medium === "en" ? "Try again" : "Show English"}
                onAction={() => (syllabus ? setTab("syllabus") : medium === "en" ? subject.refetch() : setMedium("en"))} />
            ) : null}
            {data?.topics.map((topic, index) => (
              <View key={topic.topic_id}>
                <TopicCard topic={topic} subject={id} medium={medium} index={index} tint={accent.tint} />
                {index === 1 || (index > 1 && (index - 1) % 5 === 0) ? <NativeAdCard /> : null}
              </View>
            ))}
          </>
        ) : (
          <>
            {availableGrades.length > 1 ? (
              <ScrollView bounces={false} overScrollMode="never" horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={styles.gradeChips}>
                {availableGrades.map((g) => (
                  <Chip key={g} label={`Grade ${g}`} active={grade === g} onPress={() => setGrade(g)} />
                ))}
              </ScrollView>
            ) : <View style={{ height: 18 }} />}

            {syllabus ? (
              <View style={styles.sourceRow}>
                <Icon name="book" size={14} color={accent.tint} />
                <Txt weight="semibold" size={12.5} color={colors.inkSoft}>{syllabus.source} · Grade {grade}</Txt>
              </View>
            ) : null}

            {units.length ? units.map((item, index) => (
              <View key={`${grade}-${item.title}`}>
                <SyllabusUnitCard item={item} index={index} tint={accent.tint} soft={accent.soft} />
                {index === 1 || (index > 1 && (index - 1) % 5 === 0) ? <NativeAdCard /> : null}
              </View>
            )) : (
              <EmptyState icon="book" title="Syllabus unavailable" body="We couldn't find a syllabus for this subject yet." action="Go back" onAction={() => router.back()} />
            )}

            {!isLive && units.length ? (
              <View style={[styles.noteCard, { borderColor: accent.soft }]}>
                <View style={[styles.noteIcon, { backgroundColor: accent.soft }]}>
                  <Icon name="sparkle" size={18} color={accent.tint} />
                </View>
                <Txt size={13} color={colors.inkSoft} style={{ flex: 1, lineHeight: 19 }}>
                  Detailed study notes for {subjectName} are on the way. Use this Grade {grade} syllabus to track your units.
                </Txt>
              </View>
            ) : null}
          </>
        )}

        <PillButton label={`${subjectName} question papers`} icon="papers" style={{ marginTop: 12 }}
          onPress={() => router.navigate({ pathname: "/papers", params: { subject: subjectName } })} />
      </ScrollView>
      <View style={{ paddingBottom: insets.bottom, backgroundColor: "#fff" }}><Banner kind="anchored" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  hero: { marginTop: 20, borderRadius: 30, padding: 22, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.9)" },
  heroRing: { position: "absolute", right: -40, top: -26 },
  heroStats: { flexDirection: "row", gap: 10, marginTop: 22 },
  heroStat: { flex: 1, backgroundColor: "rgba(255,255,255,0.78)", borderRadius: 18, paddingVertical: 12, alignItems: "center" },
  segment: { flexDirection: "row", marginTop: 16, padding: 4, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.7)", borderWidth: 1, borderColor: colors.hairline },
  segmentItem: { flex: 1, height: 38, borderRadius: 999, alignItems: "center", justifyContent: "center" },
  segmentOn: { backgroundColor: "#fff", ...shadow },
  media: { flexDirection: "row", gap: 8, marginTop: 16, marginBottom: 16 },
  gradeChips: { paddingHorizontal: 20, gap: 8, paddingTop: 16, paddingBottom: 12 },
  sourceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12, paddingHorizontal: 4 },
  topic: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, ...shadow },
  topicHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  topicIndex: { width: 34, height: 34, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  lesson: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: colors.lavenderSoft, borderRadius: 18, padding: 12 },
  lessonArrow: { width: 30, height: 30, borderRadius: 15, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  outcomes: { gap: 6, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: colors.hairline },
  syllabusBody: { gap: 8, padding: 14, borderRadius: 16, marginTop: 10 },
  syllabusRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  syllabusDot: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  noteCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: radius.lg, backgroundColor: "#fff", borderWidth: 1.5, marginTop: 4 },
  noteIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
});
