"use client";

import { useQuery } from "@tanstack/react-query";
import type { Catalogue, Student, SubjectDetail } from "@study/curriculum";
import { api, ApiError } from "./api";

export function useCatalogue() {
  return useQuery({ queryKey: ["catalogue"], queryFn: () => api<Catalogue>("/catalogue") });
}

export function useStudent() {
  return useQuery({
    queryKey: ["student"],
    queryFn: async () => {
      try {
        return await api<Student>("/student");
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
  });
}

export function subjectQuery(id: string, locale = "en") {
  return { queryKey: ["subject", id, locale], queryFn: () => api<SubjectDetail>(`/subjects/${id}?locale=${locale}`) };
}
