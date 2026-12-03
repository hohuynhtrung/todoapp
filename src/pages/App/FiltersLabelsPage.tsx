import PageTopBar from "@/components/app/PageTopBar";
import CommandIcon from "@/components/app/command-menu/CommandIcon";
import IconButton from "@/components/app/IconButton";
import { PlusIcon, TagIcon } from "@/components/app/icons";
import OrganizeRow from "@/components/app/organize/OrganizeRow";
import TaskSection from "@/components/app/tasks/TaskSection";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useFilters } from "@/contexts/filters-context";
import { useLabels } from "@/contexts/labels-context";
import { useTasks } from "@/contexts/tasks-context";
import { useCompiledFilters } from "@/hooks/useCompiledFilters";
import { projectColorHex } from "@/utils/project-colors";

export default function FiltersLabelsPage() {
  const { tasks } = useTasks();
  const labelsCtx = useLabels();
  const filtersCtx = useFilters();
  const compiled = useCompiledFilters();

  // Chờ cả hai tải xong; lỗi ở bên nào thì báo bên đó
  const status =
    labelsCtx.status === "error" || filtersCtx.status === "error"
      ? "error"
      : labelsCtx.status === "loading" || filtersCtx.status === "loading"
        ? "loading"
        : "ready";
  const retry = () => {
    void labelsCtx.reload();
    void filtersCtx.reload();
  };

  const hint = "mt-3 text-[14px] leading-6 text-[#202020]/60";

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <span />
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <h1 className="mt-2 text-[26px] font-bold leading-none">
          Filters &amp; Labels
        </h1>

        <TasksGate status={status} onRetry={retry}>
          <TaskSection
            title="Filters"
            action={
              <IconButton label="Add filter" onClick={filtersCtx.openAddFilter}>
                <PlusIcon width={18} height={18} />
              </IconButton>
            }
          >
            {filtersCtx.filters.length === 0 ? (
              <p className={hint}>
                Filters show the tasks you want to see, such as{" "}
                <code>today &amp; p1</code> or <code>@work &amp; no date</code>.
                Add one to get started.
              </p>
            ) : (
              <ul>
                {filtersCtx.filters.map((f) => {
                  const result = compiled.get(f.id);
                  const count = result?.ok
                    ? tasks.filter(result.test).length
                    : null;
                  return (
                    <OrganizeRow
                      key={f.id}
                      to={`/app/filter/${f.id}`}
                      icon={
                        <span style={{ color: projectColorHex(f.color) }}>
                          <CommandIcon name="filters" size={18} />
                        </span>
                      }
                      name={f.name}
                      meta={
                        count === null
                          ? "Error in query"
                          : count > 0
                            ? count
                            : undefined
                      }
                      favorite={f.isFavorite}
                      onToggleFavorite={() => void filtersCtx.toggleFavorite(f)}
                      onEdit={() => filtersCtx.openEditFilter(f)}
                      onDelete={() => filtersCtx.openDeleteFilter(f)}
                    />
                  );
                })}
              </ul>
            )}
          </TaskSection>

          <TaskSection
            title="Labels"
            action={
              <IconButton label="Add label" onClick={labelsCtx.openAddLabel}>
                <PlusIcon width={18} height={18} />
              </IconButton>
            }
          >
            {labelsCtx.labels.length === 0 ? (
              <p className={hint}>
                Labels group tasks across projects. Add one here, or type{" "}
                <code>@name</code> when you add a task.
              </p>
            ) : (
              <ul>
                {labelsCtx.labels.map((l) => {
                  const count = tasks.filter((t) =>
                    t.labelIds.includes(l.id),
                  ).length;
                  return (
                    <OrganizeRow
                      key={l.id}
                      to={`/app/label/${l.id}`}
                      icon={
                        <TagIcon
                          width={18}
                          height={18}
                          style={{ color: projectColorHex(l.color) }}
                        />
                      }
                      name={l.name}
                      meta={count > 0 ? count : undefined}
                      favorite={l.isFavorite}
                      onToggleFavorite={() => void labelsCtx.toggleFavorite(l)}
                      onEdit={() => labelsCtx.openEditLabel(l)}
                      onDelete={() => labelsCtx.openDeleteLabel(l)}
                    />
                  );
                })}
              </ul>
            )}
          </TaskSection>
        </TasksGate>
      </div>
    </div>
  );
}
