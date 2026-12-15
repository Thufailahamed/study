import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Banner, NativeAdCard } from "@/components/ads";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeInDown, useAnimatedRef, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, scrollTo, runOnUI } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icons";
import { NoteBody, toneStyle } from "@/components/note-body";
import { Backdrop, Badge, EmptyState, IconButton, PillButton, Skeleton, Txt } from "@/components/ui";
import { api, type Medium, type Student } from "@/lib/api";
import { accountHeaders, refreshPoints } from "@/lib/points";
import { formulaCount, parseNote } from "@/lib/note";
import { useStudent, useSubject } from "@/lib/queries";
import { accentFor, colors, radius, shadowStrong } from "@/theme";

export default function LessonScreen() {
  const { subject, lesson, medium } = useLocalSearchParams<{ subject: string; lesson: string; medium: Medium }>();
  const insets = useSafeAreaInsets();
  const detail = useSubject(subject, medium ?? "en");
  const topic = detail.data?.topics.find((item) => item.lessons.some((entry) => entry.id === lesson));
  const data = topic?.lessons.find((entry) => entry.id === lesson);
  const accent = accentFor(subject);
  const client = useQueryClient();
  const { user, student, session } = useStudent();
  const completed = student.data?.completed.includes(lesson);
  const completion = useMutation({
    mutationFn: (owner: string) => api(`/progress/${encodeURIComponent(lesson)}`, {
      method: "PUT", headers: accountHeaders(owner),
    }),
    onSuccess: (_data, owner) => {
      const key = ["student", owner];
      client.setQueryData<Student>(key, (old) => old && !old.completed.includes(lesson)
        ? { ...old, completed: [...old.completed, lesson] } : old);
      void client.invalidateQueries({ queryKey: key });
      void refreshPoints(client, owner);
    },
  });

  const sections = useMemo(() => (data ? parseNote(data.body) : []), [data]);
  const formulas = formulaCount(sections);
  const headed = sections.filter((section) => section.heading);
  const crumbs = topic ? [...new Set([topic.unit_title, topic.topic_title].filter(Boolean))].join(" · ") : "";

  // Reading progress and jump-to-section.
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const progress = useSharedValue(0);
  const scrolled = useSharedValue(0);
  const bodyTop = useRef(0);
  const sectionTops = useRef<number[]>([]);
  const onScroll = useAnimatedScrollHandler((event) => {
    const max = Math.max(1, event.contentSize.height - event.layoutMeasurement.height);
    progress.value = Math.min(1, Math.max(0, event.contentOffset.y / max));
    scrolled.value = event.contentOffset.y;
  });
  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const headerStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, scrolled.value / 40) }));
  const headerHeight = insets.top + 62;
  const jump = (index: number) => {
    const y = bodyTop.current + (sectionTops.current[index] ?? 0) - headerHeight - 8;
    runOnUI((target: number) => { "worklet"; scrollTo(scrollRef, 0, target, true); })(y);
  };

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <Animated.ScrollView ref={scrollRef} onScroll={onScroll} scrollEventThrottle={16} bounces={false} overScrollMode="never"
        contentContainerStyle={{ paddingTop: headerHeight + 6, paddingHorizontal: 20, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {detail.isLoading ? <View style={{ gap: 12, marginTop: 12 }}><Skeleton height={34} width="80%" /><Skeleton height={18} /><Skeleton height={220} round={24} /></View> : null}
        {!detail.isLoading && !data ? <EmptyState icon="book" title="Note not found" body="This note may not be available in the chosen medium yet." /> : null}
        {data && topic ? (
          <>
            <Animated.View entering={FadeInDown.duration(450)} style={{ gap: 12 }}>
              <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                <Badge label={detail.data!.subject.name} tint={accent.tint} background={accent.soft} />
                <Badge label={`${data.minutes} min read`} icon="clock" />
                {formulas ? <Badge label={`${formulas} formula${formulas === 1 ? "" : "s"}`} icon="calculator" /> : null}
              </View>
              <Txt weight="extrabold" size={28} color={colors.navy} style={{ lineHeight: 35 }}>{data.title}</Txt>
              {crumbs ? (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Icon name="folder" size={14} color={colors.muted} />
                  <Txt size={13.5} color={colors.muted} style={{ flex: 1 }} numberOfLines={1}>{crumbs}</Txt>
                </View>
              ) : null}
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(80).duration(450)} style={styles.summaryWrap}>
              <LinearGradient colors={["#7C5CFA", "#5B3FD1"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.summary}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Icon name="sparkle" size={16} color="#fff" filled />
                  <Txt weight="bold" size={11.5} color="rgba(255,255,255,0.85)" style={{ letterSpacing: 1 }}>IN A NUTSHELL</Txt>
                </View>
                <Txt weight="semibold" size={16.5} color="#fff" style={{ lineHeight: 25 }}>{data.summary}</Txt>
              </LinearGradient>
            </Animated.View>

            {headed.length > 1 ? (
              <Animated.View entering={FadeInDown.delay(140).duration(450)} style={styles.contents}>
                <Txt weight="bold" size={12} color={colors.muted} style={{ letterSpacing: 1, marginBottom: 4 }}>IN THIS NOTE</Txt>
                {sections.map((section, index) => {
                  if (!section.heading) return null;
                  const tone = toneStyle(section.tone, accent);
                  return (
                    <Pressable key={index} onPress={() => jump(index)} accessibilityRole="button"
                      accessibilityLabel={`Jump to ${section.heading}`}
                      style={({ pressed }) => [styles.contentsRow, pressed && { opacity: 0.6 }]}>
                      <View style={[styles.contentsNum, { backgroundColor: tone.soft }]}>
                        <Txt weight="bold" size={12} color={tone.tint}>{index + 1}</Txt>
                      </View>
                      <Txt weight="semibold" size={14.5} color={colors.ink} style={{ flex: 1 }} numberOfLines={1}>{section.heading}</Txt>
                      <Icon name="chevronRight" size={16} color={colors.muted} />
                    </Pressable>
                  );
                })}
              </Animated.View>
            ) : null}

            <Banner style={{ marginTop: 14 }} />
            <View style={{ marginTop: 14 }} onLayout={(event) => { bodyTop.current = event.nativeEvent.layout.y; }}>
              <NoteBody sections={sections} accent={accent}
                onSectionLayout={(index, y) => { sectionTops.current[index] = y; }} />
            </View>

            {!session.isPending ? (
              <View style={styles.completion}>
                {completed ? (
                  <View style={styles.completed}>
                    <Icon name="check" color={colors.primaryDeep} size={19} />
                    <Txt weight="bold" color={colors.primaryDeep}>Study note completed</Txt>
                  </View>
                ) : (
                  <PillButton label={user ? "Mark as complete" : "Sign in to mark complete"} icon={user ? "check" : "user"}
                    loading={completion.isPending} disabled={Boolean(user && student.isPending && !student.isError)}
                    onPress={() => user ? completion.mutate(user.id) : router.push("/sign-in")} />
                )}
                {completion.isError ? (
                  <Txt accessibilityLiveRegion="polite" size={13} color={colors.danger}>{completion.error.message}</Txt>
                ) : null}
              </View>
            ) : null}
            <NativeAdCard variant="media" style={{ marginTop: 14 }} />
            {data.source_url && /^https?:/.test(data.source_url) ? (
              <PillButton label="Check the syllabus source" icon="external" variant="ghost" style={{ marginTop: 18 }}
                onPress={() => WebBrowser.openBrowserAsync(data.source_url!)} />
            ) : null}
          </>
        ) : null}
      </Animated.ScrollView>

      <View style={[styles.topBar, { paddingTop: insets.top + 6, height: headerHeight }]}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.topBarFill, headerStyle]} />
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} />
          <Txt weight="bold" size={17} style={{ flex: 1, textAlign: "center" }} numberOfLines={1}>Study note</Txt>
          <View style={{ width: 46 }} />
        </View>
        <View style={styles.track}><Animated.View style={[styles.bar, { backgroundColor: accent.tint }, barStyle]} /></View>
      </View>
      <View style={{ paddingBottom: insets.bottom, backgroundColor: "#fff" }}><Banner kind="anchored" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20 },
  topBar: { position: "absolute", top: 0, left: 0, right: 0, justifyContent: "flex-start" },
  topBarFill: { backgroundColor: "#F2EEFD", borderBottomWidth: 1, borderBottomColor: colors.hairline },
  track: { position: "absolute", left: 0, right: 0, bottom: 0, height: 3, backgroundColor: "transparent" },
  bar: { height: 3, borderTopRightRadius: 3, borderBottomRightRadius: 3 },
  summaryWrap: { marginTop: 20, borderRadius: radius.lg, ...shadowStrong },
  summary: { borderRadius: radius.lg, padding: 20, gap: 10 },
  contents: { backgroundColor: "rgba(255,255,255,0.8)", borderRadius: radius.lg, padding: 16, marginTop: 14, borderWidth: 1, borderColor: colors.hairline, gap: 4 },
  contentsRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 7 },
  contentsNum: { width: 28, height: 28, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  completion: { marginTop: 18, gap: 8 },
  completed: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: colors.lavenderSoft, padding: 14, borderRadius: radius.md },
});
