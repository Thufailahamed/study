import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, TextInput, View } from "react-native";
import Animated, { FadeIn, FadeInDown, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { GlassRing } from "@/components/glass";
import { Icon } from "@/components/icons";
import { SubjectIcon } from "@/components/subject-icon";
import { LevelSheet } from "@/components/level-sheet";
import { ResourceCard } from "@/components/resource-card";
import { Backdrop, Chip, Skeleton, Tap, Txt } from "@/components/ui";
import type { Medium } from "@/lib/api";
import { groupSubjects, levelById, levels, type LevelSubject } from "@/lib/levels";
import { usePrefs } from "@/lib/prefs";
import { useCatalogue, useResources, useStudent } from "@/lib/queries";
import { getGradeUnits, resolveGradeForSubject } from "@/lib/syllabus";
import { accentFor, colors, fonts, mediumLabel, radius, shadow } from "@/theme";

function SubjectTile({ subject, notes, unitCount, englishOnly, tint, soft, index, onPress }:
  { subject: LevelSubject; notes?: number; unitCount: number; englishOnly: boolean; tint: string; soft: string; index: number; onPress: () => void }) {
  const ready = subject.live && notes !== undefined;
  const accent = subject.live ? accentFor(subject.id) : null;
  const badgeLabel = ready
    ? `${notes} note${notes === 1 ? "" : "s"}`
    : unitCount > 0
      ? `${unitCount} unit${unitCount === 1 ? "" : "s"}`
      : "Syllabus";
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(240)} layout={LinearTransition.duration(200)} style={styles.cell}>
      <Tap onPress={onPress} scaleTo={0.96} accessibilityRole="button"
        accessibilityLabel={`${subject.name}, ${badgeLabel}`} style={styles.tile}>
        <View style={styles.tileTop}>
          <SubjectIcon subject={subject.name} icon={subject.icon} size={46} tint={accent?.tint ?? tint} delay={Math.min(index, 8) * 300} />
          <View style={[styles.status, { backgroundColor: accent?.soft ?? soft }]}>
            <Txt weight="bold" size={11} color={accent?.tint ?? tint}>{badgeLabel}</Txt>
          </View>
        </View>
        <Txt weight="bold" size={15.5} style={{ marginTop: "auto", lineHeight: 20 }} numberOfLines={2}>{subject.name}</Txt>
        <Txt size={12} color={colors.muted} numberOfLines={2} style={{ lineHeight: 16, marginTop: 2 }}>
          {englishOnly ? "English notes shown" : subject.blurb}
        </Txt>
      </Tap>
    </Animated.View>
  );
}

export default function Materials() {
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const catalogue = useCatalogue();
  const resources = useResources();
  const { signedIn } = useStudent();
  const [sheet, setSheet] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const level = levelById(prefs.level);
  const groups = useMemo(() => groupSubjects(level.subjects), [level]);
  const term = search.trim().toLowerCase();
  const visible = useMemo(() => groups
    .filter((item) => !group || item.title === group)
    .map((item) => ({ ...item, items: item.items.filter((subject) => !term || `${subject.name} ${subject.blurb}`.toLowerCase().includes(term)) }))
    .filter((item) => item.items.length), [groups, group, term]);

  const notesFor = (id: string) => catalogue.data?.subjects.find((subject) => subject.id === id)?.lessons;
  const englishOnly = (subject: LevelSubject) => Boolean(subject.live && prefs.medium !== "en" && catalogue.data
    && !catalogue.data.offerings.some((item) => item.subject_id === subject.id && item.locale === prefs.medium));
  const liveCount = level.subjects.filter((subject) => subject.live).length;
  const hasLive = liveCount > 0;

  const pickLevel = (id: typeof level.id) => {
    if (id === prefs.level) return;
    setGroup(null);
    prefs.update({ level: id, grade: levelById(id).grades[0] });
  };
  const open = (subject: LevelSubject) => {
    const targetGrade = resolveGradeForSubject(subject.id, prefs.grade);
    router.push({ pathname: "/subject/[id]", params: { id: subject.id, grade: String(targetGrade) } });
  };

  let tileIndex = 0;
  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 140 }} showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
        refreshControl={<RefreshControl refreshing={catalogue.isRefetching || resources.isRefetching} tintColor={colors.primary}
          onRefresh={() => { catalogue.refetch(); resources.refetch(); }} />}>

        <View style={[styles.pad, styles.header]}>
          <View style={{ flex: 1 }}>
            <Txt weight="semibold" size={13} color={colors.muted}>Study materials</Txt>
            <Txt weight="extrabold" size={30} color={colors.navy}>Learn</Txt>
          </View>
          <Tap onPress={() => setSheet(true)} accessibilityRole="button" accessibilityLabel={`Change class, now Grade ${prefs.grade}`} style={styles.gradePill}>
            <View style={[styles.gradeDot, { backgroundColor: level.tint }]} />
            <Txt weight="bold" size={14} color={colors.navy}>Grade {prefs.grade}</Txt>
            <Icon name="chevronDown" size={16} color={colors.inkSoft} strokeWidth={2.2} />
          </Tap>
        </View>

        <ScrollView bounces={false} overScrollMode="never" horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.levels}>
          {levels.map((item) => {
            const active = item.id === level.id;
            return (
              <Tap key={item.id} onPress={() => pickLevel(item.id)} scaleTo={0.94} accessibilityRole="tab" accessibilityState={{ selected: active }}
                accessibilityLabel={item.short} style={[styles.levelTab, active && { backgroundColor: colors.navy, borderColor: colors.navy }]}>
                <Icon name={item.icon} size={16} color={active ? "#fff" : item.tint} strokeWidth={2.1} />
                <Txt weight={active ? "bold" : "semibold"} size={13.5} color={active ? "#fff" : colors.inkSoft}>{item.short}</Txt>
              </Tap>
            );
          })}
        </ScrollView>

        <View style={styles.pad}>
          <Animated.View key={level.id} entering={FadeIn.duration(350)}>
            <LinearGradient colors={[level.grad[0], level.grad[1]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
              <View style={styles.heroRing}><GlassRing size={170} /></View>
              <View style={[styles.heroBadge, { backgroundColor: "rgba(255,255,255,0.8)" }]}>
                <Icon name={level.icon} size={13} color={level.tint} strokeWidth={2.3} />
                <Txt weight="bold" size={11.5} color={level.tint}>{(level.exam ?? level.name).toUpperCase()}</Txt>
              </View>
              <Txt weight="extrabold" size={26} color={colors.navy} style={{ marginTop: 12, lineHeight: 31, maxWidth: "75%" }}>{level.tagline}</Txt>
              <View style={styles.heroStats}>
                <View style={styles.heroStat}>
                  <Txt weight="bold" size={19}>{level.subjects.length}</Txt>
                  <Txt size={11.5} color={colors.inkSoft}>Subjects</Txt>
                </View>
                <View style={styles.heroStat}>
                  <Txt weight="bold" size={19}>{hasLive ? liveCount : level.subjects.length}</Txt>
                  <Txt size={11.5} color={colors.inkSoft}>{hasLive ? "With notes" : "Syllabi"}</Txt>
                </View>
                <Tap onPress={() => router.navigate("/papers")} style={[styles.heroStat, styles.heroCta]} accessibilityLabel="Question papers">
                  <Icon name="papers" size={18} color="#fff" />
                  <Txt weight="semibold" size={11.5} color="#fff">Papers</Txt>
                </Tap>
              </View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.segment} accessibilityRole="tablist">
            {(["en", "si", "ta"] as Medium[]).map((item) => {
              const on = prefs.medium === item;
              return (
                <Tap key={item} onPress={() => prefs.update({ medium: item })} scaleTo={0.96} accessibilityRole="tab" accessibilityState={{ selected: on }}
                  style={[styles.segmentItem, on && styles.segmentOn]}>
                  <Txt weight={on ? "bold" : "medium"} size={14} color={on ? colors.navy : colors.muted}>{mediumLabel[item]}</Txt>
                </Tap>
              );
            })}
          </View>

          <View style={styles.search}>
            <Icon name="search" size={19} color={colors.muted} />
            <TextInput value={search} onChangeText={setSearch} placeholder={`Search ${level.short} subjects`} placeholderTextColor={colors.muted}
              style={styles.searchInput} returnKeyType="search" autoCorrect={false} clearButtonMode="while-editing" />
          </View>

          {groups.length > 1 ? (
            <ScrollView bounces={false} overScrollMode="never" horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={styles.groups}>
              <Chip label="All" active={!group} onPress={() => setGroup(null)} count={level.subjects.length} />
              {groups.map((item) => (
                <Chip key={item.title} label={item.title} active={group === item.title} onPress={() => setGroup(group === item.title ? null : item.title)} count={item.items.length} />
              ))}
            </ScrollView>
          ) : null}

          {visible.map((section) => (
            <View key={section.title} style={{ marginTop: 22 }}>
              <View style={styles.sectionHead}>
                <Txt weight="bold" size={18}>{section.title}</Txt>
                <Txt size={13} color={colors.muted}>{section.items.length} subject{section.items.length === 1 ? "" : "s"}</Txt>
              </View>
              <View style={styles.grid}>
                {section.items.map((subject) => {
                  const loading = subject.live && catalogue.isLoading;
                  if (loading) return <Skeleton key={subject.id} width="48%" height={150} round={24} />;
                  const activeGrade = resolveGradeForSubject(subject.id, prefs.grade);
                  const unitCount = getGradeUnits(subject.id, activeGrade).length;
                  return (
                    <SubjectTile key={subject.id} subject={subject} notes={notesFor(subject.id)} unitCount={unitCount} englishOnly={englishOnly(subject)}
                      tint={level.tint} soft={level.soft} index={tileIndex++} onPress={() => open(subject)} />
                  );
                })}
              </View>
            </View>
          ))}
          {!visible.length ? (
            <View style={styles.note}>
              <Icon name="search" size={20} color={colors.primary} />
              <Txt size={13.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 19 }}>No {level.short} subject matches “{search.trim()}”.</Txt>
            </View>
          ) : null}
          {catalogue.isError && hasLive ? (
            <Tap onPress={() => catalogue.refetch()} style={[styles.note, { marginTop: 16 }]}>
              <Icon name="cloudOff" size={20} color={colors.primary} />
              <Txt size={13.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 19 }}>Can't reach Luma, so note counts are hidden. Tap to retry.</Txt>
            </Tap>
          ) : null}

          {!hasLive ? (
            <Animated.View entering={FadeInDown.delay(200)} style={[styles.soon, { borderColor: level.soft }]}>
              <View style={[styles.soonIcon, { backgroundColor: level.soft }]}><Icon name="book" size={22} color={level.tint} /></View>
              <View style={{ flex: 1, gap: 3 }}>
                <Txt weight="bold" size={15.5}>{level.short} syllabus ready</Txt>
                <Txt size={13} color={colors.inkSoft} style={{ lineHeight: 18 }}>
                  Tap any subject above to view its Grade {prefs.grade} NIE syllabus units. Full study notes are on the way.
                </Txt>
              </View>
            </Animated.View>
          ) : null}

          <Banner style={{ marginTop: 22 }} />

          {hasLive ? (
            <View style={{ marginTop: 28 }}>
              <View style={styles.sectionHead}>
                <Txt weight="bold" size={18}>Notes to download</Txt>
                <Txt size={13} color={colors.muted}>Free PDFs</Txt>
              </View>
              {resources.isLoading ? [0, 1].map((key) => <Skeleton key={key} height={96} round={24} style={{ marginBottom: 12 }} />) : null}
              {resources.data?.items.map((resource, index) => (
                <View key={resource.id}>
                  <ResourceCard resource={resource} index={index} signedIn={signedIn} />
                  {index % 4 === 1 ? <NativeAdCard /> : null}
                </View>
              ))}
              {resources.data && !resources.data.items.length ? (
                <View style={styles.note}><Icon name="info" size={20} color={colors.primary} />
                  <Txt size={13.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 19 }}>New downloadable notes appear here as the editorial team publishes them.</Txt></View>
              ) : null}
            </View>
          ) : null}
          <NativeAdCard variant="media" style={{ marginTop: 16 }} />
        </View>
      </ScrollView>
      <LevelSheet visible={sheet} onClose={() => setSheet(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  pad: { paddingHorizontal: 20 },
  header: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  gradePill: { flexDirection: "row", alignItems: "center", gap: 7, height: 42, paddingHorizontal: 14, borderRadius: 999, backgroundColor: "#fff", marginBottom: 2, ...shadow },
  gradeDot: { width: 9, height: 9, borderRadius: 5 },
  levels: { paddingHorizontal: 20, gap: 8, paddingVertical: 16 },
  levelTab: { flexDirection: "row", alignItems: "center", gap: 7, height: 40, paddingHorizontal: 14, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.85)", borderWidth: 1, borderColor: colors.hairline },
  hero: { borderRadius: radius.xl, padding: 20, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.9)" },
  heroRing: { position: "absolute", right: -46, top: -30, opacity: 0.9 },
  heroBadge: { flexDirection: "row", alignItems: "center", gap: 5, alignSelf: "flex-start", paddingHorizontal: 10, height: 26, borderRadius: 999 },
  heroStats: { flexDirection: "row", gap: 8, marginTop: 18 },
  heroStat: { flex: 1, backgroundColor: "rgba(255,255,255,0.8)", borderRadius: 18, paddingVertical: 11, alignItems: "center", justifyContent: "center", gap: 1 },
  heroCta: { backgroundColor: colors.navy, gap: 3 },
  segment: { flexDirection: "row", marginTop: 16, padding: 4, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.7)", borderWidth: 1, borderColor: colors.hairline },
  segmentItem: { flex: 1, height: 38, borderRadius: 999, alignItems: "center", justifyContent: "center" },
  segmentOn: { backgroundColor: "#fff", ...shadow },
  search: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12, height: 50, paddingHorizontal: 16, borderRadius: radius.md, backgroundColor: "#fff", ...shadow },
  searchInput: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.ink, height: "100%" },
  groups: { paddingHorizontal: 20, gap: 8, paddingTop: 16 },
  sectionHead: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 },
  cell: { width: "48%" },
  tile: { height: 150, borderRadius: radius.lg, padding: 14, backgroundColor: "#fff", ...shadow },
  tileTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  tileIcon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  status: { paddingHorizontal: 8, height: 22, borderRadius: 11, justifyContent: "center" },
  note: { flexDirection: "row", gap: 12, alignItems: "center", backgroundColor: "rgba(255,255,255,0.8)", borderRadius: radius.md, padding: 16 },
  soon: { flexDirection: "row", gap: 14, alignItems: "center", marginTop: 22, padding: 16, borderRadius: radius.lg, backgroundColor: "#fff", borderWidth: 1.5 },
  soonIcon: { width: 46, height: 46, borderRadius: 16, alignItems: "center", justifyContent: "center" },
});
