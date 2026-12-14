import type { BottomTabBarProps } from "expo-router/tabs";
import { useEffect, useState } from "react";
import { StyleSheet, View, type LayoutChangeEvent } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { useDownloads } from "@/lib/downloads";
import { colors, shadow, shadowStrong } from "@/theme";
import { Icon, type IconName } from "./icons";
import { Tap, Txt } from "./ui";

const tabs: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home" },
  papers: { label: "Papers", icon: "papers" },
  library: { label: "Saved", icon: "download" },
  materials: { label: "Study", icon: "book" },
  profile: { label: "Profile", icon: "user" },
};
const CENTER = "library";

/** Floating white tab bar with a raised purple centre button for offline downloads. */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { items, progress } = useDownloads();
  const [width, setWidth] = useState(0);
  const slot = width / state.routes.length;
  const x = useSharedValue(0);
  useEffect(() => { if (slot) x.value = withTiming(state.index * slot + slot / 2 - 12, { duration: 200, easing: Easing.out(Easing.cubic) }); }, [state.index, slot, x]);
  const indicator = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const active = state.routes[state.index]?.name;
  const downloading = Object.keys(progress).length;

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 12) }]} onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}>
      {slot && active !== CENTER ? <Animated.View style={[styles.indicator, indicator]} /> : null}
      {state.routes.map((route, index) => {
        const meta = tabs[route.name];
        if (!meta) return null;
        const focused = state.index === index;
        const onPress = () => { if (!focused) navigateToTab(route.key); };
        if (route.name === CENTER) {
          return (
            <View key={route.key} style={styles.slot}>
              <Tap onPress={onPress} scaleTo={0.92} accessibilityRole="tab" accessibilityLabel="Saved downloads" accessibilityState={{ selected: focused }}
                style={styles.center}>
                <LinearGradient colors={["#9277FF", colors.primaryDeep]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={styles.centerFill}>
                  <Icon name={focused ? "folder" : "download"} size={26} color="#fff" strokeWidth={2.1} filled={focused} />
                </LinearGradient>
                {items.length || downloading ? (
                  <View style={styles.count}><Txt weight="bold" size={10.5} color={colors.primaryDeep}>{downloading ? "•••" : items.length}</Txt></View>
                ) : null}
              </Tap>
            </View>
          );
        }
        return (
          <View key={route.key} style={styles.slot}>
            <Tap onPress={onPress} scaleTo={0.9} style={styles.tab} accessibilityRole="tab" accessibilityLabel={meta.label} accessibilityState={{ selected: focused }}>
              <Icon name={meta.icon} size={24} color={focused ? colors.navy : colors.muted} filled={focused && meta.icon !== "download"} strokeWidth={focused ? 2 : 1.7} />
              <Txt weight={focused ? "semibold" : "medium"} size={12} color={focused ? colors.navy : colors.muted} style={{ marginTop: 4 }}>{meta.label}</Txt>
            </Tap>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row", backgroundColor: "#fff", paddingTop: 12, borderTopLeftRadius: 30, borderTopRightRadius: 30,
    position: "absolute", left: 0, right: 0, bottom: 0, ...shadow, shadowOffset: { width: 0, height: -6 }, shadowOpacity: 0.07,
  },
  slot: { flex: 1, alignItems: "center", justifyContent: "center" },
  tab: { alignItems: "center", justifyContent: "center", paddingHorizontal: 6, paddingVertical: 2 },
  indicator: { position: "absolute", top: 0, left: 0, width: 24, height: 3.5, borderBottomLeftRadius: 3, borderBottomRightRadius: 3, backgroundColor: colors.navy },
  center: { marginTop: -38, width: 70, height: 70, borderRadius: 35, padding: 5, backgroundColor: "#fff", ...shadowStrong },
  centerFill: { flex: 1, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  count: { position: "absolute", top: 0, right: -2, minWidth: 22, height: 22, borderRadius: 11, paddingHorizontal: 5, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: colors.lavender },
});
