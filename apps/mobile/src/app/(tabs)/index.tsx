import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { GlassRing } from "@/components/glass";
import { Icon } from "@/components/icons";
import { LevelSheet } from "@/components/level-sheet";
import { PaperCard } from "@/components/paper-card";
import { Backdrop, Skeleton, Tap, Txt } from "@/components/ui";
import { useState } from "react";

import { formatBytes, useDownloads } from "@/lib/downloads";
import { levelById, levelLine } from "@/lib/levels";
import { usePoints } from "@/lib/points";
import { usePrefs } from "@/lib/prefs";
import { useCatalogue, usePaperFacets, usePapers, useStudent } from "@/lib/queries";
import { getGradeUnits, resolveGradeForSubject } from "@/lib/syllabus";
import { accentFor, colors, radius, shadow } from "@/theme";


function Avatar({ name }: { name: string }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "L";
  return (
    <Tap onPress={() => router.navigate("/profile")} accessibilityLabel="Profile" scaleTo={0.92}>
      <LinearGradient colors={["#9F86FF", "#6A47F0"]} style={styles.avatar}>
        <Txt weight="bold" size={15} color="#fff">{initials}</Txt>
      </LinearGradient>
    </Tap>
  );
}

/** One figure in the summary strip: a number, a quiet label, and a tap target. */
function Figure({ value, unit, label, onPress, divider }:
  { value: string; unit?: string; label: string; onPress: () => void; divider?: boolean }) {
  return (
    <Tap onPress={onPress} scaleTo={0.95} accessibilityRole="button" accessibilityLabel={`${value} ${unit ?? ""} ${label}`}
      style={[styles.figure, divider && styles.figureRule]}>
      <Txt weight="extrabold" size={22} color={colors.navy} style={{ letterSpacing: -0.8 }}>
        {value}{unit ? <Txt weight="semibold" size={12} color={colors.muted}> {unit}</Txt> : null}
      </Txt>
      <Txt size={12} color={colors.muted} numberOfLines={1}>{label}</Txt>
    </Tap>
  );
}

function Section({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.section}>
      <Txt weight="bold" size={18} color={colors.ink}>{title}</Txt>
      {action ? (
        <Tap onPress={onAction} haptic={false} style={styles.sectionAction}>
          <Txt weight="semibold" size={13.5} color={colors.inkSoft}>{action}</Txt>
          <Icon name="chevronRight" size={14} color={colors.inkSoft} strokeWidth={2.2} />
        </Tap>
      ) : null}
    </View>
  );
}

const today = () => new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const greeting = () => { const hour = new Date().getHours(); return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"; };

export default function Home() {
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const downloads = useDownloads();
  const { user } = useStudent();
  const points = usePoints(user?.id);
  const facets = usePaperFacets();
  const catalogue = useCatalogue();
  const latest = usePapers({ downloadable: true }, 4);
  const name = user?.name || prefs.guestName || "Scholar";
  const first = name.split(/\s+/)[0];
  const recent = downloads.items[0];
  const level = levelById(prefs.level);
  const [sheet, setSheet] = useState(false);
  const refreshing = facets.isRefetching || catalogue.isRefetching || latest.isRefetching || points.isRefetching;
  const recentAccent = recent ? accentFor(recent.subject) : null;

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 140, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} tintColor={colors.primary}
          onRefresh={() => { facets.refetch(); catalogue.refetch(); latest.refetch(); if (user) points.refetch(); }} />}>

        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <View style={{ flex: 1 }}>
            <Txt weight="semibold" size={13} color={colors.muted}>{greeting()} · {today()}</Txt>
            <Txt weight="extrabold" size={30} color={colors.navy} style={{ letterSpacing: -1.2, lineHeight: 36, marginTop: 2 }} numberOfLines={1}>
              Hi, {first}
            </Txt>
          </View>
          <Tap onPress={() => router.navigate("/library")} accessibilityLabel="Saved downloads" scaleTo={0.92} style={styles.round}>
            <Icon name="bell" size={20} color={colors.ink} />
            {downloads.items.length ? <View style={styles.dot} /> : null}
          </Tap>
          <Avatar name={name} />
        </Animated.View>

        <Tap onPress={() => setSheet(true)} accessibilityLabel="Change class" scaleTo={0.96} style={styles.classPill}>
          <View style={[styles.classIcon, { backgroundColor: level.soft }]}><Icon name={level.icon} size={13} color={level.tint} strokeWidth={2.3} /></View>
          <Txt weight="semibold" size={13.5} color={colors.ink}>{levelLine(prefs.level, prefs.grade)}</Txt>
          <Icon name="chevronDown" size={14} color={colors.muted} strokeWidth={2.4} />
        </Tap>

        <Animated.View entering={FadeInDown.delay(60).duration(500)}>
          <Tap onPress={() => router.navigate("/papers")} scaleTo={0.98} accessibilityRole="button" accessibilityLabel="Browse question papers" style={styles.hero}>
            <LinearGradient colors={["#33237A", colors.navy, "#120838"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
            <View style={styles.heroRing}><GlassRing size={210} /></View>
            <Txt weight="semibold" size={12} color="rgba(255,255,255,0.6)" style={{ letterSpacing: 1.2 }}>QUESTION PAPERS</Txt>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8, marginTop: 14 }}>
              <Txt weight="extrabold" size={52} color="#fff" style={{ letterSpacing: -2.4, lineHeight: 56 }}>{facets.data?.total ?? "–"}</Txt>
              <Txt weight="semibold" size={14} color="rgba(255,255,255,0.7)" style={{ marginBottom: 10 }}>papers</Txt>
            </View>
            <Txt size={13.5} color="rgba(255,255,255,0.7)" style={{ marginTop: 2 }}>
              {facets.data ? `${facets.data.first_year}–${facets.data.last_year} · English, Sinhala and Tamil` : "Past papers and marking schemes"}
            </Txt>
            <View style={styles.heroCta}>
              <Txt weight="bold" size={14} color={colors.navy}>Browse papers</Txt>
              <Icon name="arrowUpRight" size={16} color={colors.navy} strokeWidth={2.2} />
            </View>
          </Tap>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(500)} style={styles.figures}>
          <Figure value={String(downloads.items.length)} label={downloads.items.length ? `Saved · ${formatBytes(downloads.totalBytes)}` : "Saved offline"} onPress={() => router.navigate("/library")} />
          <Figure value={facets.data ? String(facets.data.years.length) : "–"} label="Exam years" divider onPress={() => router.navigate("/papers")} />
          <Figure value={points.data ? points.data.weekPoints.toLocaleString("en-LK") : "0"}
            label={user ? "Points this week" : "Study points"} divider onPress={() => router.push("/leaderboard")} />
        </Animated.View>

        <Tap onPress={() => router.push("/leaderboard")} scaleTo={0.98} accessibilityRole="button" style={styles.leader}>
          <View style={styles.leaderIcon}><Icon name="trophy" size={18} color="#C98A12" strokeWidth={2} /></View>
          <Txt weight="semibold" size={14.5} style={{ flex: 1 }}>Leaderboard</Txt>
          <Txt size={13} color={colors.muted}>{user ? "See your rank" : "Join to compete"}</Txt>
          <Icon name="chevronRight" size={16} color={colors.muted} strokeWidth={2.2} />
        </Tap>

        <Banner style={{ marginTop: 16 }} />

        {recent && recentAccent ? (
          <Animated.View entering={FadeInDown.delay(180).duration(240)}>
            <Section title="Continue studying" action="All saved" onAction={() => router.navigate("/library")} />
            <Tap onPress={() => downloads.open(recent.key)} scaleTo={0.98} style={styles.continue}>
              <View style={[styles.spine, { backgroundColor: recentAccent.tint }]} />
              <View style={{ flex: 1, gap: 6 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Txt weight="semibold" size={12.5} color={recentAccent.tint}>{recent.subject}</Txt>
                  <View style={styles.offline}><Icon name="check" size={11} color={colors.mint} strokeWidth={2.8} /><Txt weight="semibold" size={11} color={colors.mint}>Offline</Txt></View>
                </View>
                <Txt weight="bold" size={17} numberOfLines={2} style={{ lineHeight: 22 }}>{recent.title}</Txt>
                <Txt size={12.5} color={colors.muted} numberOfLines={1}>{recent.subtitle} · {formatBytes(recent.size)}</Txt>
              </View>
              <View style={styles.open}><Icon name="arrowUpRight" size={18} color="#fff" strokeWidth={2.2} /></View>
            </Tap>
          </Animated.View>
        ) : null}

        <Section title={`${level.short} subjects`} action="See all" onAction={() => router.navigate("/materials")} />
        <ScrollView bounces={false} overScrollMode="never" horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}>
          {level.subjects.slice(0, 8).map((subject, index) => {
            const tint = subject.live ? accentFor(subject.id).tint : level.tint;
            const lessons = catalogue.data?.subjects.find((item) => item.id === subject.id)?.lessons;
            const activeGrade = resolveGradeForSubject(subject.id, prefs.grade);
            const units = getGradeUnits(subject.id, activeGrade).length;
            return (
              <Animated.View key={subject.id} entering={FadeInDown.delay(index * 50).duration(240)}>
                <Tap scaleTo={0.95} style={styles.subject}
                  onPress={() => router.push({ pathname: "/subject/[id]", params: { id: subject.id, grade: String(activeGrade) } })}>
                  <View style={[styles.subjectIcon, { backgroundColor: subject.live ? tint : level.soft }]}>
                    <Icon name={subject.icon} size={18} color={subject.live ? "#fff" : tint} strokeWidth={2} />
                  </View>
                  <View>
                    <Txt weight="bold" size={14.5} numberOfLines={1}>{subject.name}</Txt>
                    <Txt size={12} color={colors.muted} numberOfLines={1}>
                      {subject.live
                        ? (lessons === undefined ? "Study notes" : `${lessons} note${lessons === 1 ? "" : "s"}`)
                        : (units ? `${units} unit${units === 1 ? "" : "s"} · Syllabus` : "Syllabus")}
                    </Txt>
                  </View>
                </Tap>
              </Animated.View>
            );
          })}
        </ScrollView>

        <NativeAdCard variant="media" style={{ marginTop: 24, marginBottom: -12 }} />

        <Section title="Ready to download" action="View all" onAction={() => router.navigate("/papers")} />
        {latest.isLoading ? [0, 1, 2].map((key) => <Skeleton key={key} height={88} round={24} style={{ marginBottom: 12 }} />) : null}
        {latest.data?.pages[0]?.items.map((paper, index) => (
          <View key={paper.id}>
            <PaperCard paper={paper} index={index} />
            {index === 1 ? <NativeAdCard /> : null}
          </View>
        ))}
        {latest.isError ? (
          <View style={styles.offlineCard}>
            <Icon name="cloudOff" size={22} color={colors.primary} />
            <Txt size={14} color={colors.inkSoft} style={{ flex: 1, lineHeight: 20 }}>{(latest.error as Error).message}</Txt>
          </View>
        ) : null}
      </ScrollView>
      <LevelSheet visible={sheet} onClose={() => setSheet(false)} />
    </View>
  );
}

const card = { backgroundColor: "#fff", borderWidth: 1, borderColor: "rgba(27,13,69,0.05)" } as const;

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 10 },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", ...card },
  dot: { position: "absolute", top: 11, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.coral, borderWidth: 1.5, borderColor: "#fff" },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  classPill: { flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start", marginTop: 14, height: 36, paddingLeft: 5, paddingRight: 12, borderRadius: 18, ...card },
  classIcon: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  hero: { marginTop: 18, borderRadius: 30, padding: 22, overflow: "hidden", minHeight: 214, ...shadow, shadowOpacity: 0.22, shadowRadius: 22 },
  heroRing: { position: "absolute", right: -70, top: -40, opacity: 0.55 },
  heroCta: { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", marginTop: 18, height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "#fff" },
  figures: { flexDirection: "row", marginTop: 12, borderRadius: 24, paddingVertical: 14, ...card },
  figure: { flex: 1, paddingHorizontal: 14, gap: 2 },
  figureRule: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: "#E2DEEC" },
  leader: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10, height: 56, paddingHorizontal: 12, borderRadius: 20, ...card },
  leaderIcon: { width: 34, height: 34, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: "#FDF2DB" },
  section: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 28, marginBottom: 12 },
  sectionAction: { flexDirection: "row", alignItems: "center", gap: 2 },
  continue: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, paddingLeft: 20, borderRadius: 24, overflow: "hidden", ...card },
  spine: { position: "absolute", left: 0, top: 0, bottom: 0, width: 5 },
  offline: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 7, height: 20, borderRadius: 10, backgroundColor: colors.mintSoft },
  open: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
  subject: { width: 140, height: 124, borderRadius: 22, padding: 14, justifyContent: "space-between", ...card },
  subjectIcon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  offlineCard: { flexDirection: "row", gap: 12, alignItems: "center", borderRadius: radius.lg, padding: 16, ...card },
});
