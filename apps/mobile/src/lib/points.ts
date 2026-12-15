import { useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { AppState } from "react-native";

import { api, ApiError } from "./api";
import { authClient } from "./auth";

export type PointAction = "daily_visit" | "paper_download" | "lesson_complete" | "rewarded_ad";
export type Period = "week" | "all";

export interface Points {
  total: number;
  weekPoints: number;
  alias: string | null;
  visible: boolean;
  rules: { action: PointAction; points: number; dailyLimit: number | null }[];
  adRewards?: { enabled: boolean };
  activity: { action: PointAction; points: number; day: string }[];
  /** Points per Sri Lanka day for the last 14 days; absent on older API versions. */
  daily?: { day: string; points: number }[];
}

export interface RankEntry { rank: number; alias: string; points: number; isYou: boolean }
export interface Ranking { entries: RankEntry[]; you: RankEntry | null; participants?: number }

export const accountHeaders = (userId: string) => ({ "X-Luma-Account": userId });

export function refreshPoints(client: QueryClient, userId: string) {
  return Promise.all([
    client.invalidateQueries({ queryKey: ["points", userId] }),
    client.invalidateQueries({ queryKey: ["leaderboard"] }),
  ]);
}

export function dismissPointsCache(client: QueryClient) {
  client.removeQueries({ queryKey: ["points"] });
  client.removeQueries({ queryKey: ["leaderboard"] });
}

function canRetry(error: Error | null) {
  return error instanceof ApiError && (error.status === 0 || error.status === 429 || error.status >= 500);
}

export function usePoints(userId?: string) {
  return useQuery({
    queryKey: ["points", userId],
    queryFn: ({ signal }) => api<Points>("/points", { headers: accountHeaders(userId!), signal }),
    enabled: Boolean(userId),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useLeaderboard(userId: string | undefined, period: Period) {
  return useQuery({
    queryKey: ["leaderboard", userId, period],
    queryFn: ({ signal }) => api<Ranking>(`/leaderboard?period=${period}`, { headers: accountHeaders(userId!), signal }),
    enabled: Boolean(userId),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

export function useLeaderboardVisibility(userId?: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (visible: boolean) => api("/leaderboard/visibility", {
      method: "PUT", headers: accountHeaders(userId!), body: JSON.stringify({ visible }),
    }),
    onSuccess: async (_data, visible) => {
      client.setQueryData<Points>(["points", userId], (old) => old ? { ...old, visible } : undefined);
      await refreshPoints(client, userId!);
    },
  });
}

const sriLankaDay = () => new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);

export function useDailyVisit() {
  const userId = authClient.useSession().data?.user.id;
  const client = useQueryClient();
  const [day, setDay] = useState(sriLankaDay);
  const [active, setActive] = useState(() => !AppState.currentState || AppState.currentState === "active");
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      setActive(state === "active");
      if (state === "active") setDay(sriLankaDay());
    });
    return () => subscription.remove();
  }, []);
  useEffect(() => {
    if (!active || !userId) return;
    const timer = setInterval(() => setDay(sriLankaDay()), 30_000);
    return () => clearInterval(timer);
  }, [active, userId]);

  useQuery({
    queryKey: ["daily-visit", userId, day],
    enabled: Boolean(active && userId),
    staleTime: Infinity,
    retry: (count, error) => count < 1 && canRetry(error),
    refetchInterval: ({ state }) => state.status === "error" && canRetry(state.error) ? 30_000 : false,
    queryFn: async ({ signal }) => {
      const result = await api<{ points: number }>("/points/daily-visit", {
        method: "POST", headers: accountHeaders(userId!), signal,
      });
      // Refresh at the day boundary, including when the server already recorded the visit.
      void refreshPoints(client, userId!);
      return result;
    },
  });
}

export function usePaperReward(
  userId: string | undefined,
  paperId: string | undefined,
  acknowledge: (userId: string, paperId: string) => void,
) {
  const client = useQueryClient();
  useQuery({
    queryKey: ["paper-reward", userId, paperId],
    enabled: Boolean(userId && paperId),
    staleTime: 0,
    retry: (count, error) => count < 1 && canRetry(error),
    refetchInterval: ({ state }) => state.status === "error" && canRetry(state.error) ? 30_000 : false,
    queryFn: async ({ signal }) => {
      try {
        const result = await api<{ points: number }>(`/points/papers/${encodeURIComponent(paperId!)}`, {
          method: "POST", headers: accountHeaders(userId!), signal,
        });
        acknowledge(userId!, paperId!);
        void refreshPoints(client, userId!);
        return result;
      } catch (error) {
        if (error instanceof ApiError && [400, 403, 404, 409].includes(error.status)) {
          acknowledge(userId!, paperId!);
          return null;
        }
        throw error;
      }
    },
  });
}
