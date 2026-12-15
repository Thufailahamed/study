import { BlurView } from "expo-blur";
import { router, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ScrollView, StyleSheet, View, type LayoutChangeEvent } from "react-native";
import Animated, {
  Extrapolation, FadeIn, FadeInDown, LinearTransition, interpolate, useAnimatedScrollHandler, useAnimatedStyle,
  useSharedValue, withSpring, withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { GlassRing } from "@/components/glass";
import { Icon, type IconName } from "@/components/icons";
import { Backdrop, Chip, EmptyState, IconButton, PillButton, Skeleton, Tap, Txt } from "@/components/ui";
import type { Medium, Topic } from "@/lib/api";
import { usePrefs } from "@/lib/prefs";
import { useCatalogue, useSubject } from "@/lib/queries";
import { findLevelSubject, getGradeUnits, getSyllabus, resolveGradeForSubject, type SyllabusUnit } from "@/lib/syllabus";
import { accentFor, colors, mediumLabel, radius, shadow } from "@/theme";

const HEADER = 56;
const showAdAfter = (index: number) => index === 1 || (index > 1 && (index - 1) % 5 === 0);
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Segmented control with a sliding thumb, used for the tabs and the language picker. */
function Segmented<T extends string>({ items, value, onChange, tint, size = "lg" }:
  { items: { key: T; label: string; icon?: IconName; count?: number }[]; value: T; onChange: (key: T) => void; tint?: string; size?: "lg" | "sm" }) {
  const [width, setWidth] = useState(0);
  const index = Math.max(0, items.findIndex((item) => item.key === value));
  const x = useSharedValue(0);
  const slot = width ? (width - 10) / items.length : 0; // 1px border + 4px padding each side
  useEffect(() => { x.value = withSpring(index * slot, { damping: 20, stiffness: 220, mass: 0.7 }); }, [index, slot, x]);
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const filled = Boolean(tint);
  const height = size === "lg" ? 48 : 40;
  return (
    <View onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)} accessibilityRole="tablist"
      style={[styles.segment, { height: height + 10 }]}>
      {slot ? <Animated.View style={[styles.segmentThumb, { width: slot, height, backgroundColor: filled ? tint : "#fff" }, thumb]} /> : null}
      {items.map((item) => {
        const on = item.key === value;
        const fg = on ? (filled ? "#fff" : colors.navy) : colors.muted;
        return (
          <Tap key={item.key} onPress={() => onChange(item.key)} scaleTo={0.96} accessibilityRole="tab" accessibilityState={{ selected: on }}
            accessibilityLabel={item.label} style={[styles.segmentItem, { height }]}>
            {item.icon ? <Icon name={item.icon} size={size === "lg" ? 17 : 15} color={fg} strokeWidth={on ? 2.1 : 1.8} /> : null}
            <Txt weight={on ? "bold" : "medium"} size={size === "lg" ? 14.5 : 13.5} color={fg}>{item.label}</Txt>
            {item.count !== undefined ? (
              <View style={[styles.segmentCount, { backgroundColor: on ? (filled ? "rgba(255,255,255,0.25)" : colors.lavenderSoft) : "rgba(140,135,166,0.14)" }]}>
                <Txt weight="bold" size={11} color={on ? (filled ? "#fff" : colors.primaryDeep) : colors.muted}>{item.count}</Txt>
              </View>
            ) : null}
          </Tap>
        );
      })}
    </View>
  );
}

function ListHeader({ title, caption, allOpen, onToggle, tint }:
  { title: string; caption: string; allOpen: boolean; onToggle: () => void; tint: string }) {
  return (
    <View style={styles.listHeader}>
      <View style={{ flex: 1 }}>
        <Txt weight="extrabold" size={19} color={colors.navy}>{title}</Txt>
        <Txt size={12.5} color={colors.muted} style={{ marginTop: 1 }}>{caption}</Txt>
      </View>
      <Tap onPress={onToggle} scaleTo={0.94} accessibilityRole="button" style={styles.expandAll}>
        <Txt weight="semibold" size={12.5} color={tint}>{allOpen ? "Collapse all" : "Expand all"}</Txt>
        <View style={{ transform: [{ rotate: allOpen ? "180deg" : "0deg" }] }}><Icon name="chevronDown" size={14} color={tint} strokeWidth={2.2} /></View>
      </Tap>
    </View>
  );
}

function Chevron({ open, tint }: { open: boolean; tint: string }) {
  const turn = useSharedValue(open ? 1 : 0);
  useEffect(() => { turn.value = withTiming(open ? 1 : 0, { duration: 220 }); }, [open, turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 180}deg` }] }));
  return (
    <View style={[styles.chevron, { backgroundColor: open ? tint : colors.lavenderSoft }]}>
      <Animated.View style={style}><Icon name="chevronDown" size={16} color={open ? "#fff" : colors.inkSoft} strokeWidth={2.2} /></Animated.View>
    </View>
  );
}

function MetaPill({ icon, label, tint }: { icon: IconName; label: string; tint?: string }) {
  return (
    <View style={styles.metaPill}>
      <Icon name={icon} size={12.5} color={tint ?? colors.muted} strokeWidth={2} />
      <Txt weight="medium" size={11.5} color={colors.inkSoft}>{label}</Txt>
    </View>
  );
}

function TopicCard({ topic, subject, medium, index, tint, soft, open, onToggle }:
  { topic: Topic; subject: string; medium: Medium; index: number; tint: string; soft: string; open: boolean; onToggle: () => void }) {
  const minutes = topic.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 50).duration(260)} layout={LinearTransition.duration(220)}
      style={[styles.card, open && { borderColor: soft }]}>
      <Tap onPress={onToggle} scaleTo={0.99} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.cardHead}>
        <View style={[styles.indexTile, { backgroundColor: soft }]}>
          <Txt weight="extrabold" size={16} color={tint}>{String(index + 1).padStart(2, "0")}</Txt>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Txt weight="semibold" size={11} color={tint} numberOfLines={1} style={styles.eyebrow}>{topic.unit_title}</Txt>
          <Txt weight="bold" size={16.5} color={colors.navy} style={{ lineHeight: 22 }} numberOfLines={open ? undefined : 2}>{topic.topic_title}</Txt>
          <View style={styles.metaRow}>
            <MetaPill icon="book" label={plural(topic.lessons.length, "note")} tint={tint} />
            {minutes ? <MetaPill icon="clock" label={`${minutes} min`} tint={tint} /> : null}
            {topic.outcomes.length ? <MetaPill icon="check" label={plural(topic.outcomes.length, "goal")} tint={tint} /> : null}
          </View>
        </View>
        <Chevron open={open} tint={tint} />
      </Tap>

      {open ? (
        <Animated.View entering={FadeIn.duration(220)} style={styles.cardBody}>
          {topic.lessons.map((lesson, lessonIndex) => (
            <Tap key={lesson.id} scaleTo={0.985} accessibilityRole="button" accessibilityLabel={`Open ${lesson.title}`}
              onPress={() => router.push({ pathname: "/lesson", params: { subject, lesson: lesson.id, medium } })}
              style={styles.lesson}>
              <LinearGradient colors={[tint, `${tint}CC`]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.lessonIcon}>
                <Icon name="book" size={19} color="#fff" strokeWidth={2} />
              </LinearGradient>
              <View style={{ flex: 1, gap: 3 }}>
                <Txt weight="medium" size={11} color={colors.muted}>NOTE {lessonIndex + 1}{lesson.minutes ? ` · ${lesson.minutes} MIN READ` : ""}</Txt>
                <Txt weight="bold" size={15} color={colors.navy} numberOfLines={2}>{lesson.title}</Txt>
                {lesson.summary ? <Txt size={12.5} color={colors.inkSoft} numberOfLines={2} style={{ lineHeight: 17 }}>{lesson.summary}</Txt> : null}
              </View>
              <View style={[styles.lessonGo, { backgroundColor: colors.navy }]}><Icon name="arrowUpRight" size={15} color="#fff" strokeWidth={2.2} /></View>
            </Tap>
          ))}

          {topic.outcomes.length ? (
            <View style={[styles.outcomes, { backgroundColor: `${soft}99` }]}>
              <View style={styles.outcomesHead}>
                <Icon name="sparkle" size={14} color={tint} />
                <Txt weight="bold" size={12} color={colors.navy} style={{ letterSpacing: 0.4 }}>WHAT YOU'LL LEARN</Txt>
              </View>
              {topic.outcomes.slice(0, 4).map((outcome) => (
                <View key={outcome.code} style={styles.outcomeRow}>
                  <View style={[styles.outcomeCheck, { backgroundColor: tint }]}><Icon name="check" size={11} color="#fff" strokeWidth={2.6} /></View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Txt size={13.5} color={colors.ink} style={{ lineHeight: 19 }}>{outcome.statement}</Txt>
                    <Txt weight="semibold" size={10.5} color={colors.muted} style={{ letterSpacing: 0.4 }}>{outcome.code}</Txt>
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

function SyllabusUnitCard({ item, index, last, tint, soft, open, onToggle, children }:
  { item: SyllabusUnit; index: number; last: boolean; tint: string; soft: string; open: boolean; onToggle: () => void; children?: ReactNode }) {
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(260)} layout={LinearTransition.duration(220)} style={styles.timelineRow}>
      <View style={styles.rail}>
        <View style={[styles.node, { backgroundColor: open ? tint : "#fff", borderColor: tint }]}>
          <Txt weight="extrabold" size={13} color={open ? "#fff" : tint}>{index + 1}</Txt>
        </View>
        {last ? null : <View style={[styles.railLine, { backgroundColor: soft }]} />}
      </View>
      <View style={{ flex: 1, paddingBottom: last ? 4 : 14 }}>
        <View style={[styles.card, styles.unitCard, open && { borderColor: soft }]}>
          <Tap onPress={onToggle} scaleTo={0.99} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.cardHead}>
            <View style={{ flex: 1, gap: 4 }}>
              <Txt weight="semibold" size={11} color={tint} style={styles.eyebrow}>UNIT {index + 1}</Txt>
              <Txt weight="bold" size={16} color={colors.navy} style={{ lineHeight: 21 }} numberOfLines={open ? undefined : 2}>{item.title}</Txt>
              {item.summary ? <Txt size={12.5} color={colors.inkSoft} style={{ lineHeight: 17 }} numberOfLines={open ? undefined : 2}>{item.summary}</Txt> : null}
              <View style={styles.metaRow}>
                <MetaPill icon="list" label={plural(item.topics.length, "topic")} tint={tint} />
                {item.periods ? <MetaPill icon="clock" label={`${item.periods} periods`} tint={tint} /> : null}
              </View>
            </View>
            <Chevron open={open} tint={tint} />
          </Tap>
          {open ? (
            <Animated.View entering={FadeIn.duration(200)} style={styles.syllabusBody}>
              {item.topics.map((topic, topicIndex) => (
                <View key={topic} style={[styles.syllabusRow, topicIndex > 0 && styles.syllabusDivider]}>
                  <View style={[styles.syllabusNum, { backgroundColor: soft }]}>
                    <Txt weight="bold" size={11} color={tint}>{index + 1}.{topicIndex + 1}</Txt>
                  </View>
                  <Txt weight="medium" size={14} color={colors.ink} style={{ flex: 1, lineHeight: 20 }}>{topic}</Txt>
                </View>
              ))}
            </Animated.View>
          ) : null}
        </View>
        {children ? <View style={{ marginTop: 12, marginBottom: -12 }}>{children}</View> : null}
      </View>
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

  // Open state lives here so "Expand all" can drive every card. The first card starts open.
  const [openNotes, setOpenNotes] = useState<Set<string>>(new Set());
  const [openUnits, setOpenUnits] = useState<Set<string>>(new Set());
  const firstTopic = data?.topics[0]?.topic_id;
  useEffect(() => { setOpenNotes(new Set(firstTopic ? [firstTopic] : [])); }, [firstTopic, medium]);
  useEffect(() => { setOpenUnits(new Set(units[0] ? [units[0].title] : [])); }, [units]);
  const toggle = (setter: typeof setOpenNotes, key: string) => setter((current) => {
    const next = new Set(current);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });
  const allNotesOpen = Boolean(data?.topics.length) && data!.topics.every((topic) => openNotes.has(topic.topic_id));
  const allUnitsOpen = units.length > 0 && units.every((item) => openUnits.has(item.title));

  const totals = useMemo(() => ({
    topics: data?.topics.length ?? 0,
    notes: data?.topics.reduce((sum, topic) => sum + topic.lessons.length, 0) ?? 0,
    cards: data?.cards.length ?? 0,
    minutes: data?.topics.reduce((sum, topic) => sum + topic.lessons.reduce((total, lesson) => total + lesson.minutes, 0), 0) ?? 0,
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

  // The top bar frosts over and shows the subject name once the hero scrolls away.
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((event) => { scrollY.value = event.contentOffset.y; });
  const barStyle = useAnimatedStyle(() => ({ opacity: interpolate(scrollY.value, [0, 60], [0, 1], Extrapolation.CLAMP) }));
  const titleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [90, 150], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(scrollY.value, [90, 150], [6, 0], Extrapolation.CLAMP) }],
  }));
  const top = insets.top + HEADER;

  const heroStats = tab === "notes" && isLive
    ? [{ value: totals.topics, label: "Topics", icon: "layers" as const }, { value: totals.notes, label: "Notes", icon: "book" as const }, { value: totals.cards, label: "Flashcards", icon: "grid" as const }]
    : [{ value: syllabusTotals.units, label: "Units", icon: "layers" as const }, { value: syllabusTotals.topics, label: "Topics", icon: "list" as const }, { value: `${grade}`, label: "Grade", icon: "grad" as const }];

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} overScrollMode="never" showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: top + 4, paddingHorizontal: 20, paddingBottom: 30 }}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <LinearGradient colors={[accent.grad[0], accent.grad[1]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
            <View style={styles.heroRing}><GlassRing size={170} /></View>
            <View style={[styles.heroBadge, { backgroundColor: "rgba(255,255,255,0.8)" }]}>
              <View style={[styles.heroDot, { backgroundColor: accent.tint }]} />
              <Txt weight="semibold" size={11.5} color={colors.navy}>{meta?.level.short ?? "Subject"}</Txt>
            </View>
            <Txt weight="extrabold" size={32} color={colors.navy} style={{ lineHeight: 38, maxWidth: "75%", marginTop: 10 }}>{subjectName}</Txt>
            <Txt size={13.5} color={colors.inkSoft} style={{ marginTop: 2 }} numberOfLines={1}>{subtitle}</Txt>
            <View style={styles.heroStats}>
              {heroStats.map((item) => (
                <View key={item.label} style={styles.heroStat}>
                  <Icon name={item.icon} size={15} color={accent.tint} strokeWidth={2} />
                  <Txt weight="extrabold" size={20} color={colors.navy} style={{ marginTop: 4 }}>{item.value}</Txt>
                  <Txt size={11.5} color={colors.inkSoft}>{item.label}</Txt>
                </View>
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {isLive && syllabus ? (
          <View style={{ marginTop: 18 }}>
            <Segmented value={tab} onChange={setTab} items={[
              { key: "notes", label: "Study notes", icon: "book", count: totals.notes || undefined },
              { key: "syllabus", label: "Syllabus", icon: "list", count: syllabusTotals.units || undefined },
            ]} />
          </View>
        ) : null}

        {tab === "notes" && isLive ? (
          <>
            <View style={styles.langRow}>
              <View style={styles.langLabel}>
                <Icon name="globe" size={15} color={colors.inkSoft} />
                <Txt weight="semibold" size={12.5} color={colors.inkSoft}>Medium</Txt>
              </View>
              <View style={{ flex: 1 }}>
                <Segmented size="sm" tint={accent.tint} value={medium} onChange={setMedium}
                  items={(["en", "si", "ta"] as Medium[]).map((item) => ({ key: item, label: mediumLabel[item] }))} />
              </View>
            </View>

            {data?.topics.length ? (
              <ListHeader title="Study notes" tint={accent.tint} allOpen={allNotesOpen}
                caption={`${plural(totals.topics, "topic")} · ${plural(totals.notes, "note")}${totals.minutes ? ` · ${totals.minutes} min` : ""}`}
                onToggle={() => setOpenNotes(allNotesOpen ? new Set() : new Set(data.topics.map((topic) => topic.topic_id)))} />
            ) : null}

            {subject.isLoading ? [0, 1, 2].map((key) => <Skeleton key={key} height={104} round={24} style={{ marginBottom: 12 }} />) : null}
            {subject.isError ? (
              <EmptyState icon="globe" title={`Not yet in ${mediumLabel[medium]}`} body={(subject.error as Error).message}
                action={syllabus ? "View Syllabus" : medium === "en" ? "Try again" : "Show English"}
                onAction={() => (syllabus ? setTab("syllabus") : medium === "en" ? subject.refetch() : setMedium("en"))} />
            ) : null}
            {data?.topics.map((topic, index) => (
              <View key={topic.topic_id}>
                <TopicCard topic={topic} subject={id} medium={medium} index={index} tint={accent.tint} soft={accent.soft}
                  open={openNotes.has(topic.topic_id)} onToggle={() => toggle(setOpenNotes, topic.topic_id)} />
                {showAdAfter(index) ? <NativeAdCard /> : null}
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
            ) : <View style={{ height: 6 }} />}

            {units.length ? (
              <ListHeader title={`Grade ${grade} syllabus`} tint={accent.tint} allOpen={allUnitsOpen}
                caption={`${plural(syllabusTotals.units, "unit")} · ${plural(syllabusTotals.topics, "topic")}${syllabus ? ` · ${syllabus.source}` : ""}`}
                onToggle={() => setOpenUnits(allUnitsOpen ? new Set() : new Set(units.map((item) => item.title)))} />
            ) : null}

            {units.length ? units.map((item, index) => (
              <SyllabusUnitCard key={`${grade}-${item.title}`} item={item} index={index} last={index === units.length - 1}
                tint={accent.tint} soft={accent.soft} open={openUnits.has(item.title)} onToggle={() => toggle(setOpenUnits, item.title)}>
                {showAdAfter(index) ? <NativeAdCard /> : null}
              </SyllabusUnitCard>
            )) : (
              <EmptyState icon="book" title="Syllabus unavailable" body="We couldn't find a syllabus for this subject yet." action="Go back" onAction={() => (router.canGoBack() ? router.back() : router.replace("/"))} />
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

        <PillButton label={`${subjectName} question papers`} icon="papers" style={{ marginTop: 14 }}
          onPress={() => router.navigate({ pathname: "/papers", params: { subject: subjectName } })} />
      </Animated.ScrollView>

      <View pointerEvents="box-none" style={[styles.topBar, { height: top, paddingTop: insets.top }]}>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, barStyle]}>
          <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(244,241,252,0.72)" }]} />
          <View style={styles.topBarLine} />
        </Animated.View>
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" size={42} background="#fff" onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} />
          <Animated.View style={[{ flex: 1, alignItems: "center" }, titleStyle]} pointerEvents="none">
            <Txt weight="bold" size={16} color={colors.navy} numberOfLines={1}>{subjectName}</Txt>
            <Txt size={11} color={colors.muted} numberOfLines={1}>{tab === "notes" && isLive ? "Study notes" : "Syllabus"}</Txt>
          </Animated.View>
          <IconButton name="papers" label="Question papers" size={42} background="#fff"
            onPress={() => router.navigate({ pathname: "/papers", params: { subject: subjectName } })} />
        </View>
      </View>

      <View style={{ paddingBottom: insets.bottom, backgroundColor: "#fff" }}><Banner kind="anchored" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { position: "absolute", top: 0, left: 0, right: 0, justifyContent: "center" },
  topBarLine: { position: "absolute", left: 0, right: 0, bottom: 0, height: StyleSheet.hairlineWidth, backgroundColor: "rgba(27,13,69,0.12)" },
  header: { height: HEADER, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20 },

  hero: { marginTop: 4, borderRadius: radius.xl, padding: 22, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.9)" },
  heroRing: { position: "absolute", right: -44, top: -30 },
  heroBadge: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  heroDot: { width: 7, height: 7, borderRadius: 4 },
  heroStats: { flexDirection: "row", gap: 10, marginTop: 20 },
  heroStat: { flex: 1, backgroundColor: "rgba(255,255,255,0.82)", borderRadius: 18, paddingVertical: 12, alignItems: "center" },

  segment: { flexDirection: "row", padding: 4, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.65)", borderWidth: 1, borderColor: colors.hairline },
  segmentThumb: { position: "absolute", left: 4, top: 4, borderRadius: 999, ...shadow },
  segmentItem: { flex: 1, borderRadius: 999, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7 },
  segmentCount: { minWidth: 20, height: 20, paddingHorizontal: 6, borderRadius: 10, alignItems: "center", justifyContent: "center" },

  langRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 14 },
  langLabel: { flexDirection: "row", alignItems: "center", gap: 5, paddingLeft: 4 },

  listHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 22, marginBottom: 12, paddingHorizontal: 2 },
  expandAll: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, height: 34, borderRadius: 999, backgroundColor: "#fff", borderWidth: 1, borderColor: colors.hairline },

  gradeChips: { paddingHorizontal: 20, gap: 8, paddingTop: 16 },

  card: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, borderWidth: 1.5, borderColor: "transparent", ...shadow },
  cardHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  cardBody: { gap: 10, marginTop: 14 },
  eyebrow: { letterSpacing: 0.6, textTransform: "uppercase" },
  indexTile: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center", alignSelf: "flex-start" },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 },
  metaPill: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, height: 24, borderRadius: 999, backgroundColor: colors.bg },
  chevron: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", alignSelf: "flex-start" },

  lesson: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: colors.bg, borderRadius: 20, padding: 12 },
  lessonIcon: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  lessonGo: { width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },

  outcomes: { gap: 10, padding: 14, borderRadius: 18 },
  outcomesHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  outcomeRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  outcomeCheck: { width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center", marginTop: 1 },

  timelineRow: { flexDirection: "row", gap: 12 },
  rail: { width: 32, alignItems: "center" },
  node: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, alignItems: "center", justifyContent: "center", marginTop: 14, zIndex: 1 },
  railLine: { flex: 1, width: 2, borderRadius: 1, marginTop: -2, marginBottom: -14 },
  unitCard: { marginBottom: 0 },
  syllabusBody: { marginTop: 12, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.hairline },
  syllabusRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
  syllabusDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.hairline },
  syllabusNum: { minWidth: 38, height: 26, paddingHorizontal: 6, borderRadius: 8, alignItems: "center", justifyContent: "center" },

  noteCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: radius.lg, backgroundColor: "#fff", borderWidth: 1.5, marginTop: 4 },
  noteIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
});
