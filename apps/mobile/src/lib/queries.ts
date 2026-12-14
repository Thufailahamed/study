import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { api, query, type Catalogue, type Medium, type Paper, type PaperFacets, type PaperPage, type Resource, type Student, type SubjectDetail } from "./api";
import { authClient } from "./auth";

export interface PaperFilters { q?: string; subject?: string; medium?: Medium; kind?: string; year?: number; downloadable?: boolean }

export const usePaperFacets = () => useQuery({ queryKey: ["papers", "facets"], queryFn: () => api<PaperFacets>("/papers/facets"), staleTime: 60 * 60 * 1000 });

export const usePapers = (filters: PaperFilters, limit = 30) => useInfiniteQuery({
  queryKey: ["papers", filters, limit],
  initialPageParam: 0,
  queryFn: ({ pageParam }) => api<PaperPage>(`/papers${query({ ...filters, downloadable: filters.downloadable ? "1" : undefined, offset: pageParam, limit })}`),
  getNextPageParam: (last) => last.next ?? undefined,
  staleTime: 10 * 60 * 1000,
});

export const usePaper = (id: string) => useQuery({ queryKey: ["paper", id], queryFn: () => api<Paper>(`/papers/${encodeURIComponent(id)}`) });

export const useCatalogue = () => useQuery({ queryKey: ["catalogue"], queryFn: () => api<Catalogue>("/catalogue"), staleTime: 30 * 60 * 1000 });

export const useSubject = (id: string, medium: Medium, enabled = true) => useQuery({
  queryKey: ["subject", id, medium],
  queryFn: () => api<SubjectDetail>(`/subjects/${encodeURIComponent(id)}${query({ locale: medium })}`),
  enabled,
  staleTime: 30 * 60 * 1000,
  retry: (count, error) => (error as { status?: number }).status !== 404 && count < 2,
});

export const useResources = (q?: string) => useQuery({
  queryKey: ["resources", q ?? ""],
  queryFn: () => api<{ items: Resource[]; next: string | null }>(`/resources${query({ q })}`),
  staleTime: 10 * 60 * 1000,
});

export function useStudent() {
  const session = authClient.useSession();
  const signedIn = Boolean(session.data?.user);
  const student = useQuery({ queryKey: ["student", session.data?.user.id], queryFn: () => api<Student>("/student"), enabled: signedIn });
  return { session, signedIn, user: session.data?.user ?? null, student };
}
