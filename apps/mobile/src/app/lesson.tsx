import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Banner, NativeAdCard } from "@/components/ads";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icons";
import { Backdrop, Badge, EmptyState, IconButton, PillButton, Skeleton, Txt } from "@/components/ui";
import { api, type Medium, type Student } from "@/lib/api";
import { accountHeaders, refreshPoints } from "@/lib/points";
import { useStudent, useSubject } from "@/lib/queries";
import { accentFor, colors, radius, shadow } from "@/theme";

/** Lesson bodies are plain paragraphs; a short first line without a full stop is a section label. */
function Body({ text, tint }: { text: string; tint: string }) {
  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return (
    <View style={{ gap: 14 }}>
      {blocks.map((block, index) => {
        const [first, ...rest] = block.split("\n");
        const heading = rest.length > 0 && first.length < 48 && !/[.?!:]$/.test(first);
        const body = heading ? rest.join("\n") : block;
        return (
          <Animated.View key={index} entering={FadeInDown.delay(80 + index * 50).duration(400)}
            style={heading ? [styles.callout, { borderLeftColor: tint }] : undefined}>
            {heading ? <Txt weight="bold" size={13} color={tint} style={{ letterSpacing: 0.4, marginBottom: 6 }}>{first.toUpperCase()}</Txt> : null}
            <Txt size={16} color={colors.ink} style={{ lineHeight: 26 }}>{body}</Txt>
          </Animated.View>
        );
      })}
    </View>
  );
}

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

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" onPress={() => router.back()} />
          <Txt weight="bold" size={18} style={{ flex: 1, textAlign: "center" }}>Study note</Txt>
          <View style={{ width: 46 }} />
        </View>
        {detail.isLoading ? <View style={{ gap: 12, marginTop: 24 }}><Skeleton height={34} width="80%" /><Skeleton height={18} /><Skeleton height={220} round={24} /></View> : null}
        {!detail.isLoading && !data ? <EmptyState icon="book" title="Note not found" body="This note may not be available in the chosen medium yet." /> : null}
        {data && topic ? (
          <>
            <Animated.View entering={FadeInDown.duration(450)} style={{ marginTop: 22, gap: 10 }}>
              <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                <Badge label={detail.data!.subject.name} tint={accent.tint} background={accent.soft} />
                <Badge label={`${data.minutes} min read`} icon="clock" />
              </View>
              <Txt weight="extrabold" size={27} color={colors.navy} style={{ lineHeight: 34 }}>{data.title}</Txt>
              <Txt size={14} color={colors.muted}>{topic.unit_title} · {topic.topic_title}</Txt>
            </Animated.View>
            <View style={styles.summary}>
              <Icon name="sparkle" size={20} color={colors.primary} filled />
              <Txt weight="medium" size={14.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 21 }}>{data.summary}</Txt>
            </View>
            <Banner style={{ marginTop: 14 }} />
            <View style={styles.paper}><Body text={data.body} tint={accent.tint} /></View>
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
      </ScrollView>
      <View style={{ paddingBottom: insets.bottom, backgroundColor: "#fff" }}><Banner kind="anchored" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  summary: { flexDirection: "row", gap: 12, backgroundColor: colors.lavender, borderRadius: radius.md, padding: 16, marginTop: 18 },
  completion: { marginTop: 18, gap: 8 },
  completed: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: colors.lavenderSoft, padding: 14, borderRadius: radius.md },
  paper: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 20, marginTop: 14, ...shadow },
  callout: { borderLeftWidth: 3, paddingLeft: 14, paddingVertical: 4, backgroundColor: colors.lavenderSoft, borderRadius: 12, paddingRight: 12 },
});
