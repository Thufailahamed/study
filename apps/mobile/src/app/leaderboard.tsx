import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { RefreshControl, ScrollView, type ScrollViewInstance, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icons";
import { activityMeta, aliasLabel, number, Podium, RankRow, WeekChart, YouBar } from "@/components/leaderboard-ui";
import { EmptyState, IconButton, PillButton, Skeleton, Tap, Txt } from "@/components/ui";
import { PAPERS_PER_AD, useAds } from "@/lib/ads/provider";
import { authClient } from "@/lib/auth";
import { type Period, type PointAction, type Points, useLeaderboard, useLeaderboardVisibility, usePoints } from "@/lib/points";
import { colors } from "@/theme";

const ruleDetail: Record<PointAction, (limit: number | null) => string> = {
  daily_visit: () => "Once a day while signed in",
  paper_download: (limit) => `New PDFs saved offline · up to ${limit} a day`,
  rewarded_ad: () => `Each finished ad · unlocks ${PAPERS_PER_AD} papers`,
  lesson_complete: (limit) => `New notes marked complete · up to ${limit} a day`,
};

const DAY = 86_400_000;
const lankaNow = () => Date.now() + 330 * 60_000;
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Points per day for the last `count` Sri Lanka days, oldest first. */
function lastDays(points: Points, count: number) {
  const totals = new Map<string, number>();
  if (points.daily) for (const { day, points: value } of points.daily) totals.set(day, value);
  else for (const { day, points: value } of points.activity) totals.set(day, (totals.get(day) ?? 0) + value);
  const now = lankaNow();
  return Array.from({ length: count }, (_, index) => {
    const day = isoDay(now - (count - 1 - index) * DAY);
    return { day, points: totals.get(day) ?? 0 };
  });
}

/** Consecutive days with points, counting back from today (or yesterday if today is still empty). */
function streakOf(days: { points: number }[]) {
  let index = days.length - 1;
  if (index >= 0 && !days[index].points) index -= 1;
  let streak = 0;
  while (index >= 0 && days[index].points) { streak += 1; index -= 1; }
  return streak;
}

/** Time left until Monday 00:00 in Sri Lanka, when weekly rankings reset. */
function resetIn() {
  const now = lankaNow();
  const date = new Date(now);
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const days = (8 - date.getUTCDay()) % 7 || 7;
  const left = midnight + days * DAY - now;
  const d = Math.floor(left / DAY);
  const h = Math.floor((left % DAY) / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
}

function friendlyDay(day: string) {
  if (day === isoDay(lankaNow())) return "Today";
  if (day === isoDay(lankaNow() - DAY)) return "Yesterday";
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-LK", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

function Tabs({ value, onChange }: { value: Period; onChange: (period: Period) => void }) {
  const options: { key: Period; label: string }[] = [{ key: "week", label: "Weekly" }, { key: "all", label: "All time" }];
  return (
    <View style={styles.tabs} accessibilityRole="tablist">
      {options.map((option) => {
        const active = option.key === value;
        return (
          <Tap key={option.key} style={[styles.tab, active && styles.tabActive]} accessibilityRole="tab"
            accessibilityState={{ selected: active }} onPress={() => onChange(option.key)}>
            <Txt weight="bold" size={14} color={active ? colors.primaryDeep : "#E3DAFF"}>{option.label}</Txt>
          </Tap>
        );
      })}
    </View>
  );
}

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const session = authClient.useSession();
  const { confirmingReward, supportsAdRewards, offerPaperCredits } = useAds();
  const userId = session.data?.user.id;
  const [period, setPeriod] = useState<Period>("week");
  const points = usePoints(userId);
  const ranking = useLeaderboard(userId, period);
  const visibility = useLeaderboardVisibility(userId);
  const [refreshing, setRefreshing] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);
  const [earnY, setEarnY] = useState(0);
  const refresh = async () => {
    if (!userId) return;
    setRefreshing(true);
    try { await Promise.all([points.refetch(), ranking.refetch()]); }
    finally { setRefreshing(false); }
  };

  const personal = points.data;
  const board = ranking.data;
  const you = personal?.visible ? board?.you ?? null : null;
  const days = useMemo(() => personal ? lastDays(personal, 14) : [], [personal]);
  const week = days.slice(-7);
  const weekTotal = week.reduce((sum, day) => sum + day.points, 0);
  const streak = streakOf(days);
  const rest = board?.entries.slice(3) ?? [];
  const pinYou = you && you.rank > 3 && !rest.some((entry) => entry.isYou);
  const above = you ? [...(board?.entries ?? [])].reverse().find((entry) => entry.rank < you.rank && entry.points > you.points) : undefined;
  const rules = personal?.rules.filter((rule) => rule.action !== "rewarded_ad" || supportsAdRewards) ?? [];

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ statusBarStyle: "light" }} />
      <LinearGradient colors={["#24124F", "#4A2DB8"]} style={styles.topFill} />
      <ScrollView ref={scroll} overScrollMode="never" contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + (you ? 104 : 32) }]}
        refreshControl={userId ? <RefreshControl refreshing={refreshing} tintColor="#fff" onRefresh={refresh} /> : undefined}>
        <LinearGradient colors={["#24124F", "#3B2192", "#4A2DB8"]} style={[styles.hero, { paddingTop: insets.top + 6 }]}>
          <View style={styles.header}>
            <IconButton name="chevronLeft" label="Back" size={42} tint="#fff" background="#FFFFFF1A"
              onPress={() => router.canGoBack() ? router.back() : router.replace("/")} />
            <Txt weight="bold" size={18} color="#fff" style={styles.title}>Leaderboard</Txt>
            {personal ? (
              <IconButton name="info" label="How to earn points" size={42} tint="#fff" background="#FFFFFF1A"
                onPress={() => scroll.current?.scrollTo({ y: earnY - 12, animated: true })} />
            ) : <View style={{ width: 42 }} />}
          </View>

          {userId ? (
            <>
              <Tabs value={period} onChange={setPeriod} />
              <View style={styles.meta}>
                <Icon name="clock" size={14} color="#C9BEF0" />
                <Txt size={13} color="#C9BEF0" weight="medium">
                  {period === "week" ? `Week ends in ${resetIn()}` : "Every point since you joined"}
                </Txt>
              </View>
              {ranking.isPending && !board ? <View style={styles.podiumSkeleton} /> : null}
              {board && board.entries.length ? <Podium key={period} entries={board.entries} /> : null}
              {board && !board.entries.length ? (
                <View style={styles.heroEmpty}>
                  <Icon name="trophy" size={34} color="#FFC83D" />
                  <Txt weight="bold" size={17} color="#fff">No scores yet</Txt>
                  <Txt size={13} color="#C9BEF0" style={styles.centerText}>Earn points and join the rankings to take the first spot.</Txt>
                </View>
              ) : null}
              {ranking.isError && !board ? (
                <View style={styles.heroEmpty}>
                  <Txt weight="bold" size={16} color="#fff">Rankings couldn’t load</Txt>
                  <Txt size={13} color="#C9BEF0" style={styles.centerText}>{ranking.error.message}</Txt>
                  <PillButton label="Try again" variant="light" compact onPress={() => ranking.refetch()} />
                </View>
              ) : null}
            </>
          ) : (
            <View style={styles.heroEmpty}>
              <Icon name="trophy" size={40} color="#FFC83D" />
              <Txt weight="extrabold" size={22} color="#fff">Climb the leaderboard</Txt>
              <Txt size={14} color="#C9BEF0" style={styles.centerText}>Earn points for daily visits, saved papers and finished notes.</Txt>
            </View>
          )}
        </LinearGradient>

        <View style={styles.sheet}>
          {!userId ? (
            session.isPending ? <Skeleton height={120} round={20} /> : (
              <EmptyState icon="user" title="Sign in to compete" body="Your points appear under a generated alias. No name or email is shown."
                action="Sign in or create account" onAction={() => router.push("/sign-in")} />
            )
          ) : null}

          {userId && !personal && points.isError ? (
            <EmptyState icon="cloudOff" title="Your points couldn’t load" body={points.error.message} action="Try again" onAction={() => points.refetch()} />
          ) : null}

          {personal && !personal.visible ? (
            <View style={styles.join}>
              <View style={styles.grow}>
                <Txt weight="bold" size={15}>You’re not on the board</Txt>
                <Txt size={13} color={colors.inkSoft} style={styles.copy}>Join under a generated alias. No name or email is shown.</Txt>
              </View>
              <PillButton label="Join" variant="purple" compact loading={visibility.isPending} onPress={() => visibility.mutate(true)} />
            </View>
          ) : null}
          {visibility.isError ? <Txt accessibilityLiveRegion="polite" size={13} color={colors.danger}>{visibility.error.message}</Txt> : null}

          {rest.length || pinYou ? (
            <View>
              <View style={styles.columns}>
                <Txt size={12} weight="semibold" color={colors.muted}>RANK</Txt>
                <Txt size={12} weight="semibold" color={colors.muted} style={styles.grow}>LEARNER</Txt>
                <Txt size={12} weight="semibold" color={colors.muted}>POINTS</Txt>
              </View>
              {rest.map((entry, index) => <RankRow key={entry.alias} entry={entry} last={index === rest.length - 1 && !pinYou} />)}
              {pinYou ? (
                <>
                  <Txt color={colors.muted} style={styles.ellipsis}>⋮</Txt>
                  <RankRow entry={you} last />
                </>
              ) : null}
            </View>
          ) : null}

          {personal ? (
            <>
              <View style={styles.block}>
                <View style={styles.blockHead}>
                  <Txt weight="bold" size={18}>Your week</Txt>
                  {streak ? (
                    <View style={styles.streak}>
                      <Icon name="flame" size={14} color="#E5673A" filled />
                      <Txt size={12} weight="bold" color="#C2521F">{streak}-day streak</Txt>
                    </View>
                  ) : null}
                </View>
                <View style={styles.stats}>
                  <View style={styles.stat}>
                    <Txt weight="extrabold" size={22}>{number(weekTotal)}</Txt>
                    <Txt size={12} color={colors.muted}>pts in 7 days</Txt>
                  </View>
                  <View style={styles.stat}>
                    <Txt weight="extrabold" size={22}>{number(personal.total)}</Txt>
                    <Txt size={12} color={colors.muted}>pts all time</Txt>
                  </View>
                  <View style={styles.stat}>
                    <Txt weight="extrabold" size={22}>{you ? `#${you.rank}` : "–"}</Txt>
                    <Txt size={12} color={colors.muted}>{period === "week" ? "this week" : "all time"}</Txt>
                  </View>
                </View>
                <WeekChart days={week} />
              </View>

              <View style={styles.block} onLayout={(event) => setEarnY(event.nativeEvent.layout.y)}>
                <Txt weight="bold" size={18}>How to earn</Txt>
                <View>
                  {rules.map((rule, index) => {
                    const meta = activityMeta[rule.action];
                    return (
                      <View key={rule.action} style={[styles.rule, index < rules.length - 1 && styles.line]}>
                        <View style={[styles.ruleIcon, { backgroundColor: meta.soft }]}><Icon name={meta.icon} size={18} color={meta.color} /></View>
                        <View style={styles.grow}>
                          <Txt weight="semibold" size={15}>{meta.label}</Txt>
                          <Txt size={12} color={colors.muted}>{ruleDetail[rule.action](rule.dailyLimit)}</Txt>
                        </View>
                        {rule.action === "rewarded_ad" ? (
                          <Tap onPress={offerPaperCredits} accessibilityRole="button" style={styles.watch}>
                            <Txt size={13} weight="bold" color={colors.primaryDeep}>{confirmingReward ? "Checking…" : `Watch · +${rule.points}`}</Txt>
                          </Tap>
                        ) : <Txt weight="bold" size={15} color={meta.color}>+{rule.points}</Txt>}
                      </View>
                    );
                  })}
                </View>
              </View>

              <View style={styles.block}>
                <Txt weight="bold" size={18}>Recent activity</Txt>
                {personal.activity.length ? (
                  <View>
                    {personal.activity.slice(0, 8).map((item, index, list) => (
                      <View key={`${item.day}-${item.action}-${index}`} style={[styles.rule, index < list.length - 1 && styles.line]}>
                        <View style={[styles.dot, { backgroundColor: activityMeta[item.action].color }]} />
                        <Txt size={15} style={styles.grow}>{activityMeta[item.action].label}</Txt>
                        <Txt size={13} color={colors.muted}>{friendlyDay(item.day)}</Txt>
                        <Txt weight="bold" size={14} color="#1E9B6A" style={styles.gain}>+{item.points}</Txt>
                      </View>
                    ))}
                  </View>
                ) : <Txt color={colors.muted} size={14}>Points you earn will appear here.</Txt>}
              </View>

              {personal.visible ? (
                <Tap onPress={() => visibility.mutate(false)} accessibilityRole="button" disabled={visibility.isPending} style={styles.leave}>
                  <Txt size={13} color={colors.muted}>
                    Shown as {personal.alias ? aliasLabel(personal.alias) : "a generated alias"} · <Txt size={13} weight="bold" color={colors.primaryDeep}>{visibility.isPending ? "Leaving…" : "Leave rankings"}</Txt>
                  </Txt>
                </Tap>
              ) : null}
            </>
          ) : null}
        </View>
      </ScrollView>

      <View pointerEvents="none" style={[styles.statusStrip, { height: insets.top }]} />
      {you ? (
        <View style={[styles.youWrap, { bottom: insets.bottom + 12 }]} pointerEvents="box-none">
          <YouBar you={you} above={above} participants={board?.participants} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  grow: { flex: 1 },
  topFill: { position: "absolute", top: 0, left: 0, right: 0, height: "50%" },
  content: { flexGrow: 1 },
  hero: { paddingBottom: 0 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, marginBottom: 18 },
  title: { flex: 1, textAlign: "center" },
  tabs: { flexDirection: "row", marginHorizontal: 20, padding: 4, borderRadius: 999, backgroundColor: "#FFFFFF1A" },
  tab: { flex: 1, height: 38, borderRadius: 999, alignItems: "center", justifyContent: "center" },
  tabActive: { backgroundColor: "#fff" },
  meta: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, marginBottom: 8 },
  podiumSkeleton: { height: 250, marginHorizontal: 20, marginBottom: 20, borderRadius: 20, backgroundColor: "#FFFFFF10" },
  heroEmpty: { alignItems: "center", gap: 8, paddingHorizontal: 32, paddingTop: 16, paddingBottom: 48 },
  centerText: { textAlign: "center", lineHeight: 19 },
  sheet: { flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -20, paddingHorizontal: 16, paddingTop: 18, gap: 28 },
  join: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 18, backgroundColor: colors.lavenderSoft },
  copy: { lineHeight: 18, marginTop: 2 },
  columns: { flexDirection: "row", gap: 12, paddingHorizontal: 12, paddingBottom: 4 },
  ellipsis: { textAlign: "center", lineHeight: 18 },
  block: { gap: 14, paddingHorizontal: 4 },
  blockHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  streak: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FFF0E6", paddingHorizontal: 10, height: 28, borderRadius: 999 },
  stats: { flexDirection: "row", borderRadius: 18, borderWidth: 1, borderColor: "#ECE8F6", paddingVertical: 14 },
  stat: { flex: 1, alignItems: "center", gap: 2 },
  rule: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 13 },
  line: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#E4E0F0" },
  ruleIcon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  watch: { paddingHorizontal: 12, height: 32, borderRadius: 999, backgroundColor: colors.lavenderSoft, justifyContent: "center" },
  dot: { width: 8, height: 8, borderRadius: 4 },
  gain: { minWidth: 36, textAlign: "right" },
  leave: { alignItems: "center", paddingVertical: 4 },
  statusStrip: { position: "absolute", top: 0, left: 0, right: 0, backgroundColor: "#24124F" },
  youWrap: { position: "absolute", left: 16, right: 16 },
});
