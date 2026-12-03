import { useMemo } from "react";
import { useFilters } from "@/contexts/filters-context";
import { useLabels } from "@/contexts/labels-context";
import { useProjects } from "@/contexts/projects-context";
import { compileFilter, type CompiledFilter } from "@/utils/filter-query";
import { todayISO } from "@/utils/date";

// Biên dịch sẵn mọi bộ lọc: Map từ id bộ lọc sang kết quả biên dịch
export function useCompiledFilters(): Map<string, CompiledFilter> {
  const { filters } = useFilters();
  const { projects } = useProjects();
  const { labels } = useLabels();
  const today = todayISO();

  return useMemo(() => {
    const ctx = { today, projects, labels };
    return new Map(
      filters.map((f) => [f.id, compileFilter(f.query, ctx)] as const),
    );
  }, [filters, projects, labels, today]);
}
