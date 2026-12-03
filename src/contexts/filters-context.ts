import { createContext, useContext } from "react";
import type { Filter } from "@/types/filter";

export type FiltersStatus = "loading" | "ready" | "error";

export type FiltersContextValue = {
  filters: Filter[];
  status: FiltersStatus;
  reload: () => Promise<void>;
  toggleFavorite: (filter: Filter) => Promise<void>;
  openAddFilter: () => void;
  openEditFilter: (filter: Filter) => void;
  openDeleteFilter: (filter: Filter) => void;
};

export const FiltersContext = createContext<FiltersContextValue | null>(null);

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error("useFilters must be used inside <FiltersProvider>");
  return ctx;
}
