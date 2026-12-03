import { Navigate, useParams } from "react-router-dom";
import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import { PlusIcon, TagIcon } from "@/components/app/icons";
import EntityMenu from "@/components/app/organize/EntityMenu";
import FavoriteButton from "@/components/app/organize/FavoriteButton";
import AddTaskInline from "@/components/app/tasks/AddTaskInline";
import TaskList from "@/components/app/tasks/TaskList";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useLabels } from "@/contexts/labels-context";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useTasks } from "@/contexts/tasks-context";
import { projectColorHex } from "@/utils/project-colors";

export default function LabelPage() {
  const { labelId } = useParams();
  const {
    labels,
    status: labelsStatus,
    reload: reloadLabels,
    toggleFavorite,
    openEditLabel,
    openDeleteLabel,
  } = useLabels();
  const { tasks, status: tasksStatus, reload: reloadTasks } = useTasks();
  const { open: openQuickAdd } = useQuickAdd();

  const label = labels.find((l) => l.id === labelId);
  const labelTasks = tasks.filter(
    (t) => labelId !== undefined && t.labelIds.includes(labelId),
  );

  // Nhãn không tồn tại (đã bị xóa hoặc gõ sai đường dẫn) thì về trang Filters & Labels
  if (labelsStatus === "ready" && !label)
    return <Navigate to="/app/filters-labels" replace />;

  const status = labelsStatus === "ready" ? tasksStatus : labelsStatus;
  const retry = labelsStatus === "error" ? reloadLabels : reloadTasks;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        {label && (
          <>
            <DisplayButton />
            <FavoriteButton
              active={label.isFavorite}
              onToggle={() => void toggleFavorite(label)}
            />
            <EntityMenu
              noun="label"
              onEdit={() => openEditLabel(label)}
              onDelete={() => openDeleteLabel(label)}
            />
          </>
        )}
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          {label && (
            <TagIcon
              width={24}
              height={24}
              style={{ color: projectColorHex(label.color) }}
            />
          )}
          <h1 className="min-w-0 break-words text-[26px] font-bold leading-tight">
            {label?.name}
          </h1>
        </header>

        <TasksGate status={status} onRetry={retry}>
          {labelTasks.length > 0 ? (
            <div className="mt-4">
              <TaskList tasks={labelTasks} showProject />
              <AddTaskInline defaultLabelIds={label ? [label.id] : []} />
            </div>
          ) : (
            <div className="mt-24 flex flex-col items-center text-center">
              <h2 className="text-base font-semibold">
                No tasks with this label
              </h2>
              <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
                Add <strong className="text-[#202020]">@{label?.name}</strong>{" "}
                to a task, or create a new task with this label.
              </p>
              <button
                type="button"
                onClick={() =>
                  openQuickAdd({ labelIds: label ? [label.id] : [] })
                }
                className="mt-4 flex h-9 items-center gap-2 rounded-md bg-[#d1372a] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#b82e22]"
              >
                <PlusIcon width={18} height={18} />
                Add task
              </button>
            </div>
          )}
        </TasksGate>
      </div>
    </div>
  );
}
