import PageTopBar from "@/components/app/PageTopBar";
import InboxEmptyState from "@/components/app/inbox/InboxEmptyState";
import AddTaskInline from "@/components/app/tasks/AddTaskInline";
import TasksGate from "@/components/app/tasks/TasksGate";
import { InboxIcon } from "@/components/app/icons";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useTasks } from "@/contexts/tasks-context";
import SortableTaskList from "@/components/app/tasks/SortableTaskList";

export default function InboxPage() {
  const { tasks: allTasks, status, reload } = useTasks();
  const { open: openQuickAdd } = useQuickAdd();
  const tasks = allTasks.filter((t) => !t.projectId && !t.parentId);

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar />

      <div className="mx-auto w-full max-w-200 flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          <InboxIcon width={22} height={22} className="text-[#dc4c3e]" />
          <h1 className="text-[26px] font-bold leading-none">Inbox</h1>
        </header>

        <TasksGate status={status} onRetry={reload}>
          {tasks.length > 0 ? (
            <div className="mt-4">
              <SortableTaskList tasks={tasks} />
              <AddTaskInline />
            </div>
          ) : (
            <InboxEmptyState onAddTask={() => openQuickAdd()} />
          )}
        </TasksGate>
      </div>
    </div>
  );
}
