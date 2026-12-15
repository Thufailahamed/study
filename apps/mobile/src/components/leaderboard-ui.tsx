import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";

import { Icon, type IconName } from "@/components/icons";
import { Txt } from "@/components/ui";
import type { PointAction, RankEntry } from "@/lib/points";
import { colors } from "@/theme";

export const aliasLabel = (alias: string) => `Learner ${alias}`;
export const number = (value: number) => value.toLocaleString("en-LK");

const avatarColors = ["#7C5CFA", "#3B9FE8", "#2FB37A", "#F08A4B", "#E2558F", "#E0A21B", "#5966E8", "#14A3B8"];

function colorFor(alias: string) {
  let hash = 0;
  for (const char of alias) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return avatarColors[hash % avatarColors.length];
}

/** Flat initials avatar; each alias keeps the same colour everywhere. */
export function Avatar({ alias, size = 40, border }: { alias: string; size?: number; border?: string }) {
  return (
    <View style={{
      width: size, height: size, borderRadius: size / 2, backgroundColor: colorFor(alias),
      alignItems: "center", justifyContent: "center", borderWidth: border ? 3 : 0, borderColor: border,
    }}>
      <Txt weight="bold" size={size * 0.34} color="#fff">{alias.slice(0, 2).toUpperCase()}</Txt>
    </View>
  );
}

export const activityMeta: Record<PointAction, { label: string; icon: IconName; color: string; soft: string }> = {
  daily_visit: { label: "Daily sign-in", icon: "calendar", color: "#7C5CFA", soft: colors.lavenderSoft },
  paper_download: { label: "Save a past paper", icon: "download", color: "#2C8FD8", soft: colors.skySoft },
  lesson_complete: { label: "Finish a study note", icon: "book", color: "#22A06B", soft: colors.mintSoft },
  rewarded_ad: { label: "Watch a rewarded ad", icon: "eye", color: "#D98A0B", soft: colors.amberSoft },
};

const place = {
  1: { ring: "#FFC83D", badge: "#FFC83D", badgeInk: "#5A3A00", block: ["#8C6CFF", "#6A47F0"] as const, top: "#A58BFF", height: 118, avatar: 76 },
  2: { ring: "#D5D9EA", badge: "#D5D9EA", badgeInk: "#2E3150", block: ["#7457E8", "#5A3BD6"] as const, top: "#8D74F2", height: 88, avatar: 60 },
  3: { ring: "#F0A877", badge: "#F0A877", badgeInk: "#4D2208", block: ["#6A4DDD", "#5233C9"] as const, top: "#8268EA", height: 70, avatar: 60 },
} as const;

function Rise({ height, delay, children }: { height: number; delay: number; children: React.ReactNode }) {
  const grow = useSharedValue(0);
  useEffect(() => {
    grow.value = withDelay(delay, withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }));
  }, [delay, grow]);
  const style = useAnimatedStyle(() => ({ height: 14 + (height - 14) * grow.value }));
  return <Animated.View style={[styles.blockWrap, style]}>{children}</Animated.View>;
}

function Spot({ entry, rank }: { entry?: RankEntry; rank: 1 | 2 | 3 }) {
  const look = place[rank];
  return (
    <View style={styles.spot}>
      <Animated.View entering={FadeInDown.delay(rank === 1 ? 150 : 300).duration(450)} style={styles.spotHead}>
        {rank === 1 ? <Icon name="crown" size={28} color="#FFC83D" filled /> : <View style={{ height: 10 }} />}
        {entry ? (
          <View>
            <Avatar alias={entry.alias} size={look.avatar} border={look.ring} />
            <View style={[styles.badge, { backgroundColor: look.badge }]}>
              <Txt weight="extrabold" size={12} color={look.badgeInk}>{rank}</Txt>
            </View>
          </View>
        ) : (
          <View style={[styles.open, { width: look.avatar, height: look.avatar, borderRadius: look.avatar / 2 }]}>
            <Icon name="user" size={22} color="#FFFFFF80" />
          </View>
        )}
        <Txt weight="bold" size={13} color="#fff" numberOfLines={1} style={styles.spotName}>
          {entry ? (entry.isYou ? "You" : entry.alias) : "Open spot"}
        </Txt>
        <View style={styles.spotPoints}>
          {entry ? <Txt weight="extrabold" size={rank === 1 ? 15 : 13} color="#FFE7A3">{number(entry.points)}<Txt size={11} color="#FFFFFFA0"> pts</Txt></Txt>
            : <Txt size={12} color="#FFFFFF80">—</Txt>}
        </View>
      </Animated.View>
      <Rise height={look.height} delay={rank * 90}>
        <View style={[styles.blockTop, { backgroundColor: look.top }]} />
        <LinearGradient colors={look.block} style={styles.block}>
          <Txt weight="extrabold" size={rank === 1 ? 40 : 30} color="#FFFFFF33">{rank}</Txt>
        </LinearGradient>
      </Rise>
    </View>
  );
}

/** Top three on stepped blocks, drawn straight onto the purple header. */
export function Podium({ entries }: { entries: RankEntry[] }) {
  const [first, second, third] = entries;
  return (
    <View style={styles.podium} accessibilityRole="summary"
      accessibilityLabel={`Top three: ${entries.slice(0, 3).map((e) => `${e.rank}. ${e.isYou ? "You" : e.alias}, ${e.points} points`).join("; ")}`}>
      <Spot entry={second} rank={2} />
      <Spot entry={first} rank={1} />
      <Spot entry={third} rank={3} />
    </View>
  );
}

/** One learner in the ranked list. */
export function RankRow({ entry, last }: { entry: RankEntry; last?: boolean }) {
  return (
    <View style={[styles.row, entry.isYou && styles.rowYou, !last && !entry.isYou && styles.rowLine]}>
      <Txt weight="bold" size={14} color={entry.isYou ? colors.primaryDeep : colors.muted} style={styles.rowRank}>
        {String(entry.rank).padStart(2, "0")}
      </Txt>
      <Avatar alias={entry.alias} size={38} />
      <View style={styles.grow}>
        <Txt weight="semibold" size={15} numberOfLines={1}>{entry.isYou ? "You" : aliasLabel(entry.alias)}</Txt>
        {entry.isYou ? <Txt size={12} color={colors.muted} numberOfLines={1}>{aliasLabel(entry.alias)}</Txt> : null}
      </View>
      <Txt weight="bold" size={15} color={entry.isYou ? colors.primaryDeep : colors.ink}>{number(entry.points)}</Txt>
    </View>
  );
}

/** Floating bar with your own position, kept visible while the list scrolls. */
export function YouBar({ you, above, participants }: { you: RankEntry; above?: RankEntry; participants?: number }) {
  const hint = above ? `${number(above.points - you.points + 1)} pts to pass #${above.rank}`
    : you.rank === 1 ? "You’re in first place" : "Keep going";
  const percent = participants && participants > 3 ? Math.max(1, Math.ceil((you.rank / participants) * 100)) : null;
  return (
    <View style={styles.youBar}>
      <Txt weight="extrabold" size={15} color="#fff" style={styles.youRank}>#{you.rank}</Txt>
      <Avatar alias={you.alias} size={36} />
      <View style={styles.grow}>
        <Txt weight="bold" size={14} color="#fff">You{percent ? <Txt size={12} color="#B9A6FF"> · Top {percent}%</Txt> : null}</Txt>
        <Txt size={12} color="#C9BEF0" numberOfLines={1}>{hint}</Txt>
      </View>
      <Txt weight="extrabold" size={16} color="#FFE7A3">{number(you.points)}<Txt size={11} color="#C9BEF0"> pts</Txt></Txt>
    </View>
  );
}

const dayLetter = ["S", "M", "T", "W", "T", "F", "S"];

function Bar({ fraction, today, delay }: { fraction: number; today: boolean; delay: number }) {
  const grow = useSharedValue(0);
  useEffect(() => {
    grow.value = withDelay(delay, withTiming(fraction, { duration: 550, easing: Easing.out(Easing.cubic) }));
  }, [fraction, delay, grow]);
  const style = useAnimatedStyle(() => ({ height: `${Math.max(grow.value * 100, fraction ? 4 : 0)}%` }));
  return <Animated.View style={[styles.bar, { backgroundColor: today ? colors.primary : "#D9CFFD" }, style]} />;
}

/** Plain seven-day column chart of points earned. */
export function WeekChart({ days }: { days: { day: string; points: number }[] }) {
  const max = Math.max(1, ...days.map((day) => day.points));
  return (
    <View style={styles.chart} accessibilityLabel={`Points per day: ${days.map((d) => d.points).join(", ")}`}>
      {days.map((day, index) => {
        const today = index === days.length - 1;
        const weekday = new Date(`${day.day}T00:00:00Z`).getUTCDay();
        return (
          <View key={day.day} style={styles.chartCol}>
            <View style={styles.chartTrack}>
              {day.points ? <Txt size={11} weight="semibold" color={today ? colors.primaryDeep : colors.inkSoft} style={styles.barValue}>{day.points}</Txt> : null}
              {day.points ? <Bar fraction={day.points / max} today={today} delay={index * 40} /> : <View style={styles.barEmpty} />}
            </View>
            <Txt size={12} weight={today ? "bold" : "medium"} color={today ? colors.primaryDeep : colors.muted}>{dayLetter[weekday]}</Txt>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
  podium: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 18, gap: 6 },
  spot: { flex: 1, alignItems: "center" },
  spotHead: { alignItems: "center", width: "100%" },
  badge: { position: "absolute", bottom: -9, alignSelf: "center", width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#4A2DB8" },
  open: { borderWidth: 2, borderStyle: "dashed", borderColor: "#FFFFFF55", alignItems: "center", justifyContent: "center" },
  spotName: { marginTop: 14, maxWidth: "92%" },
  spotPoints: { marginTop: 2, marginBottom: 10 },
  blockWrap: { width: "100%", overflow: "hidden" },
  blockTop: { height: 10, marginHorizontal: 4, borderTopLeftRadius: 8, borderTopRightRadius: 8 },
  block: { flex: 1, alignItems: "center", paddingTop: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, paddingHorizontal: 12 },
  rowLine: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#E4E0F0" },
  rowYou: { backgroundColor: colors.lavenderSoft, borderRadius: 16 },
  rowRank: { width: 24, fontVariant: ["tabular-nums"] },
  youBar: {
    flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: colors.navy, borderRadius: 22,
    paddingVertical: 12, paddingHorizontal: 16,
    shadowColor: "#1B0D45", shadowOpacity: 0.3, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 12,
  },
  youRank: { minWidth: 34 },
  chart: { flexDirection: "row", gap: 10, height: 136 },
  chartCol: { flex: 1, alignItems: "center", gap: 6 },
  chartTrack: { flex: 1, width: 22, justifyContent: "flex-end", alignItems: "center", paddingTop: 18 },
  barValue: { marginBottom: 4, width: 40, textAlign: "center" },
  bar: { width: "100%", borderRadius: 7, maxHeight: "100%" },
  barEmpty: { height: 4, width: "100%", borderRadius: 2, backgroundColor: colors.hairline },
});
