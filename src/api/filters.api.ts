// filters.api.ts
import { request } from "./client";
import type { Filter, FilterInput } from "@/types/filter";

export const filtersApi = {
  list: () => request<{ filters: Filter[] }>("/filters"),
  create: (input: FilterInput) =>
    request<{ filter: Filter }>("/filters", { method: "POST", body: input }),
  update: (id: string, patch: Partial<FilterInput>) =>
    request<{ filter: Filter }>(`/filters/${id}`, {
      method: "PATCH",
      body: patch,
    }),
  remove: (id: string) => request<null>(`/filters/${id}`, { method: "DELETE" }),
};
