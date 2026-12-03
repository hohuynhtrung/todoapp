import { useMemo } from "react";
import { Navigate, useParams } from "react-router-dom";
import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import CommandIcon from "@/components/app/command-menu/CommandIcon";
import EntityMenu from "@/components/app/organize/EntityMenu";
import FavoriteButton from "@/components/app/organize/FavoriteButton";
import TaskList from "@/components/app/tasks/TaskList";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useFilters } from "@/contexts/filters-context";
import { useTasks } from "@/contexts/tasks-context";
import { useCompiledFilters } from "@/hooks/useCompiledFilters";
import { sortFilterResults } from "@/utils/filter-query";
import { projectColorHex } from "@/utils/project-colors";

export default function FilterPage() {
  const { filterId } = useParams();
  const {
    filters,
    status: filtersStatus,
    reload: reloadFilters,
    toggleFavorite,
    openEditFilter,
    openDeleteFilter,
  } = useFilters();
  const { tasks, status: tasksStatus, reload: reloadTasks } = useTasks();
  const compiled = useCompiledFilters();

  const filter = filters.find((f) => f.id === filterId);
  const result = filter ? compiled.get(filter.id) : undefined;

  const matches = useMemo(
    () => (result?.ok ? sortFilterResults(tasks.filter(result.test)) : []),
    [result, tasks],
  );

  if (filtersStatus === "ready" && !filter)
    return <Navigate to="/app/filters-labels" replace />;

  const status = filtersStatus === "ready" ? tasksStatus : filtersStatus;
  const retry = filtersStatus === "error" ? reloadFilters : reloadTasks;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        {filter && (
          <>
            <DisplayButton />
            <FavoriteButton
              active={filter.isFavorite}
              onToggle={() => void toggleFavorite(filter)}
            />
            <EntityMenu
              noun="filter"
              onEdit={() => openEditFilter(filter)}
              onDelete={() => openDeleteFilter(filter)}
            />
          </>
        )}
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <header className="mt-2">
          <div className="flex items-center gap-3">
            {filter && (
              <span style={{ color: projectColorHex(filter.color) }}>
                <CommandIcon name="filters" size={24} />
              </span>
            )}
            <h1 className="min-w-0 break-words text-[26px] font-bold leading-tight">
              {filter?.name}
            </h1>
          </div>
          {filter && (
            <p className="mt-1 break-all font-mono text-[12px] text-[#202020]/50">
              {filter.query}
            </p>
          )}
        </header>

        <TasksGate status={status} onRetry={retry}>
          {result && !result.ok ? (
            <div className="mt-8 rounded-lg bg-[#fdeceb] p-4 text-[14px] text-[#b3261e]">
              <p className="font-semibold">This filter has an error</p>
              <p className="mt-1">{result.error}</p>
              <button
                type="button"
                onClick={() => filter && openEditFilter(filter)}
                className="mt-2 underline"
              >
                Edit filter
              </button>
            </div>
          ) : matches.length > 0 ? (
            <div className="mt-4">
              <TaskList tasks={matches} showProject />
            </div>
          ) : (
            <div className="mt-24 flex flex-col items-center text-center">
              <CommandIcon
                name="filters"
                size={48}
                className="text-[#202020]/25"
              />
              <h2 className="mt-4 text-base font-semibold">
                No tasks match this filter
              </h2>
              <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
                Tasks that match{" "}
                <code className="text-[#202020]">{filter?.query}</code> will
                show up here.
              </p>
            </div>
          )}
        </TasksGate>
      </div>
    </div>
  );
}
