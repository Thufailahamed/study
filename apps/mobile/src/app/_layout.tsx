import {
  PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold, useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";
import { focusManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { AppState } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { ConfirmProvider } from "@/components/confirm-sheet";
import { AdsProvider } from "@/lib/ads/provider";
import { DownloadsProvider, useDownloads } from "@/lib/downloads";
import { useDailyVisit } from "@/lib/points";
import { PrefsProvider, usePrefs } from "@/lib/prefs";
import { PremiumProvider } from "@/lib/premium";
import { colors } from "@/theme";

SplashScreen.preventAutoHideAsync().catch(() => undefined);

function Navigator() {
  const prefs = usePrefs();
  useDailyVisit();
  const downloads = useDownloads();
  const [fonts] = useFonts({
    PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold,
  });
  const ready = fonts && prefs.ready && downloads.ready;
  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => undefined); }, [ready]);
  if (!ready) return null;
  return (
    <ConfirmProvider>
    <AdsProvider onboarded={prefs.onboarded}>
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: "slide_from_right" }}>
      <Stack.Protected guard={!prefs.onboarded}>
        <Stack.Screen name="welcome" options={{ animation: "fade" }} />
      </Stack.Protected>
      <Stack.Protected guard={prefs.onboarded}>
        <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
        <Stack.Screen name="paper/[id]" />
        <Stack.Screen name="subject/[id]" />
        <Stack.Screen name="lesson" />
        <Stack.Screen name="leaderboard" />
        <Stack.Screen name="premium" />
        <Stack.Screen name="sign-in" options={{ presentation: "modal", animation: "slide_from_bottom" }} />
      </Stack.Protected>
    </Stack>
    </AdsProvider>
    </ConfirmProvider>
  );
}

export default function RootLayout() {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } }));
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => focusManager.setFocused(state === "active"));
    return () => subscription.remove();
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <QueryClientProvider client={client}>
        <PrefsProvider>
          <DownloadsProvider>
            <StatusBar style="dark" />
            <PremiumProvider>
              <Navigator />
            </PremiumProvider>
          </DownloadsProvider>
        </PrefsProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
