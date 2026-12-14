import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, type IconName } from "@/components/icons";
import { Backdrop, Chip, EmptyState, IconButton, PillButton, Skeleton, Tap, Txt } from "@/components/ui";
import { PAPERS_PER_AD, useAds } from "@/lib/ads/provider";
import { authClient } from "@/lib/auth";
import { type Period, type PointAction, type RankEntry, useLeaderboard, useLeaderboardVisibility, usePoints } from "@/lib/points";
import { colors, radius, shadow } from "@/theme";

const activities: Record<PointAction, { label: string; icon: IconName; detail: (limit: number | null) => string }> = {
  daily_visit: { label: "Daily sign-in", icon: "calendar", detail: () => "Open Luma while signed in, once a day." },
  paper_download: { label: "Save a paper", icon: "download", detail: (limit) => `Save a new Luma-hosted PDF offline. Up to ${limit} per day.` },
  rewarded_ad: { label: "Watch a rewarded ad", icon: "eye", detail: () => "Earn points every time you finish a paper-unlock ad. No reward limit." },
  lesson_complete: { label: "Complete a study note", icon: "book", detail: (limit) => `Mark a new note as complete. Up to ${limit} per day.` },
};

const aliasLabel = (alias: string) => `Learner ${alias}`;
const number = (value: number) => value.toLocaleString("en-LK");

function RankRow({ entry }: { entry: RankEntry }) {
  const podium = ["#FFEDD0", "#E9E9F5", "#F9E3D5"][entry.rank - 1];
  return (
    <View style={[styles.row, entry.isYou && styles.yourRow]}>
      <View style={[styles.rank, { backgroundColor: podium ?? colors.lavenderSoft }]}>
        <Txt weight="extrabold" color={colors.navy} size={13}>#{entry.rank}</Txt>
      </View>
      <View style={styles.grow}>
        <Txt weight="bold" size={14}>{entry.isYou ? "You" : aliasLabel(entry.alias)}</Txt>
        {entry.isYou ? <Txt size={12} color={colors.inkSoft}>{aliasLabel(entry.alias)}</Txt> : null}
      </View>
      <Txt weight="bold" size={15} color={colors.primaryDeep}>{number(entry.points)} pts</Txt>
    </View>
  );
}

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const session = authClient.useSession();
  const { confirmingReward, supportsAdRewards, offerPaperCredits } = useAds();
  const userId = session.data?.user.id;
  const [period, setPeriod] = useState<Period>("week");
  const [showRules, setShowRules] = useState(false);
  const points = usePoints(userId);
  const ranking = useLeaderboard(userId, period);
  const visibility = useLeaderboardVisibility(userId);
  const [refreshing, setRefreshing] = useState(false);
  const refresh = async () => {
    if (!userId) return;
    setRefreshing(true);
    try { await Promise.all([points.refetch(), ranking.refetch()]); }
    finally { setRefreshing(false); }
  };
  const personal = points.data;
  const adRule = supportsAdRewards ? personal?.rules.find((rule) => rule.action === "rewarded_ad") : undefined;
  const board = ranking.data;
  const myRank = personal?.visible ? board?.you?.rank : null;

  return (
    <View style={styles.grow}>
      <Backdrop variant="hero" />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 28 }]}
        refreshControl={userId ? <RefreshControl refreshing={refreshing} tintColor={colors.primary} onRefresh={refresh} /> : undefined}>
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" onPress={() => router.canGoBack() ? router.back() : router.replace("/")} />
          <Txt weight="bold" size={19} style={styles.title}>Leaderboard</Txt>
          <View style={{ width: 46 }} />
        </View>

        <LinearGradient colors={["#222045", "#472C91", "#6239B8"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.grow}>
              <Txt size={14} color="#E6DBFF" weight="semibold">{userId ? "YOUR STUDY POINTS" : "STUDY POINTS"}</Txt>
              <Txt size={userId ? 37 : 27} weight="extrabold" color="#fff">
                {userId ? (personal ? number(personal.total) : "–") : "Build your study habit"}
              </Txt>
            </View>
            <View style={styles.trophy}><Icon name="trophy" color="#FFE098" size={30} /></View>
          </View>
          {userId ? (
            <View style={styles.heroStats}>
              <View style={styles.grow}>
                <Txt weight="bold" size={18} color="#fff">{personal ? number(personal.weekPoints) : "–"}</Txt>
                <Txt size={13} color="#E6DBFF">Points this week</Txt>
              </View>
              <View style={styles.grow}>
                <Txt weight="bold" size={18} color="#fff">{myRank ? `#${myRank}` : "–"}</Txt>
                <Txt size={13} color="#E6DBFF">{period === "week" ? "Weekly rank" : "All-time rank"}</Txt>
              </View>
            </View>
          ) : (
            <Txt color="#F2EAFF" size={14} style={styles.copy}>Earn points when you visit, save past papers and finish study notes.</Txt>
          )}
        </LinearGradient>

        {session.isPending && !userId ? <Skeleton height={112} round={24} /> : null}
        {!userId && !session.isPending ? (
          <EmptyState icon="trophy" title="Sign in to earn points" body="Track your progress and join the rankings under a generated alias."
            action="Sign in or create account" onAction={() => router.push("/sign-in")} />
        ) : null}

        {userId ? (
          <>
            {!personal && points.isError ? (
              <EmptyState icon="cloudOff" title="Your points couldn’t load" body={points.error.message} action="Try again" onAction={() => points.refetch()} />
            ) : null}
            {personal ? (
              <View style={styles.card}>
                <View style={styles.line}>
                  <View style={styles.rank}><Icon name={personal.visible ? "trophy" : "shield"} size={20} color={colors.primaryDeep} /></View>
                  <View style={styles.grow}>
                    <Txt weight="bold" size={16}>{personal.visible && personal.alias ? aliasLabel(personal.alias) : "Private participation"}</Txt>
                    <Txt size={13} color={colors.inkSoft} style={styles.copy}>
                      {personal.visible ? "This alias and your score appear in the rankings." : "Join to show a generated alias and your score to other learners."}
                    </Txt>
                  </View>
                </View>
                <PillButton label={personal.visible ? "Leave rankings" : "Join rankings"} variant={personal.visible ? "ghost" : "purple"}
                  onPress={() => visibility.mutate(!personal.visible)} loading={visibility.isPending} compact />
                {visibility.isError ? <Txt accessibilityLiveRegion="polite" size={13} color={colors.danger}>{visibility.error.message}</Txt> : null}
              </View>
            ) : null}

            <View style={styles.section}>
              <Txt weight="extrabold" size={22}>Rankings</Txt>
              <View style={styles.line}>
                <Chip label="This week" active={period === "week"} onPress={() => setPeriod("week")} />
                <Chip label="All time" active={period === "all"} onPress={() => setPeriod("all")} />
              </View>
              <Txt size={13} color={colors.inkSoft}>Weekly rankings reset Monday at midnight Sri Lanka time.</Txt>
              {ranking.isPending ? <Skeleton height={130} round={24} /> : null}
              {ranking.isError ? (
                <EmptyState icon="cloudOff" title="Rankings couldn’t load" body={ranking.error.message} action="Try again" onAction={() => ranking.refetch()} />
              ) : null}
              {board && !ranking.isError ? (
                <>
                  {board.entries.length ? (
                    <View style={styles.list}>
                      {board.entries.map((entry) => <RankRow key={entry.alias} entry={entry} />)}
                    </View>
                  ) : <EmptyState icon="star" title="No scores yet" body="Earn points and join the rankings to appear here." />}
                  {board.you && !board.entries.some((entry) => entry.isYou) ? (
                    <View style={styles.list}><RankRow entry={board.you} /></View>
                  ) : null}
                </>
              ) : null}
            </View>

            {personal ? (
              <>
                {adRule ? (
                  <View style={styles.card}>
                    <View style={styles.line}>
                      <Icon name="eye" color={colors.primaryDeep} size={20} />
                      <View style={styles.grow}>
                        <Txt weight="bold" size={16}>Rewarded ads</Txt>
                        <Txt size={13} color={colors.inkSoft} style={styles.copy}>
                          Unlock {PAPERS_PER_AD} papers and earn {adRule.points} points per verified watch.
                        </Txt>
                      </View>
                    </View>
                    {confirmingReward ? (
                      <Txt accessibilityLiveRegion="polite" size={13} color={colors.inkSoft}>Confirming your ad reward…</Txt>
                    ) : null}
                    <PillButton label="Watch ad" icon="eye" variant="ghost" compact onPress={offerPaperCredits} />
                  </View>
                ) : null}
                <View style={styles.card}>
                  <Tap style={styles.line} accessibilityRole="button" accessibilityState={{ expanded: showRules }}
                    onPress={() => setShowRules(!showRules)}>
                    <Icon name="sparkle" color={colors.primaryDeep} size={20} />
                    <Txt weight="bold" size={16} style={styles.grow}>How to earn points</Txt>
                    <Icon name={showRules ? "chevronDown" : "chevronRight"} color={colors.inkSoft} size={18} />
                  </Tap>
                  {showRules ? personal.rules.filter((rule) => rule.action !== "rewarded_ad").map((rule) => (
                    <View key={rule.action} style={styles.line}>
                      <View style={styles.grow}>
                        <Txt weight="bold" size={14}>{activities[rule.action].label}</Txt>
                        <Txt size={13} color={colors.inkSoft} style={styles.copy}>{activities[rule.action].detail(rule.dailyLimit)}</Txt>
                      </View>
                      <Txt weight="bold" size={14} color={colors.primaryDeep}>+{rule.points} pts</Txt>
                    </View>
                  )) : null}
                </View>
                <View style={styles.section}>
                  <Txt weight="extrabold" size={22}>Recent points</Txt>
                  {personal.activity.length ? (
                    <View style={styles.list}>
                      {personal.activity.map((item, index) => (
                        <View key={`${item.day}-${item.action}-${index}`} style={styles.row}>
                          <View style={styles.rank}><Icon name={activities[item.action].icon} color={colors.primaryDeep} size={18} /></View>
                          <View style={styles.grow}>
                            <Txt weight="bold" size={14}>{activities[item.action].label}</Txt>
                            <Txt size={12} color={colors.inkSoft}>{item.day}</Txt>
                          </View>
                          <Txt weight="bold" size={14} color={colors.primaryDeep}>+{item.points} pts</Txt>
                        </View>
                      ))}
                    </View>
                  ) : <Txt color={colors.inkSoft} size={14}>Points you earn will appear here.</Txt>}
                </View>
              </>
            ) : null}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, gap: 18 },
  grow: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: { flex: 1, textAlign: "center" },
  hero: { padding: 20, borderRadius: radius.lg, gap: 18 },
  heroTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  heroStats: { flexDirection: "row", gap: 12, borderTopWidth: 1, borderTopColor: "#FFFFFF35", paddingTop: 12 },
  trophy: { backgroundColor: "#FFFFFF24", width: 54, height: 54, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  card: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 16, gap: 14, ...shadow },
  section: { gap: 11 },
  list: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 5, ...shadow },
  line: { flexDirection: "row", alignItems: "center", gap: 10 },
  copy: { lineHeight: 19, marginTop: 3 },
  row: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 16 },
  yourRow: { backgroundColor: colors.lavenderSoft },
  rank: { minWidth: 36, height: 36, paddingHorizontal: 5, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: colors.lavenderSoft },
});
