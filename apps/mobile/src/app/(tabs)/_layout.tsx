import { Tabs } from "expo-router/tabs";

import { TabBar } from "@/components/tab-bar";
import { colors } from "@/theme";

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.bg }, animation: "shift" }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="papers" />
      <Tabs.Screen name="library" />
      <Tabs.Screen name="materials" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
