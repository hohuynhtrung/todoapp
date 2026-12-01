import { useMemo } from "react";
import { tasksApi } from "@/api/tasks.api";
import { useTasks } from "@/contexts/tasks-context";
import { useToast } from "@/contexts/toast-context";
import { useCompletedTasks } from "@/hooks/useCompletedTasks";
import { sectionTitle, todayISO, toISODate } from "@/utils/date";
import CommandIcon from "../command-menu/CommandIcon";
import TaskSection from "../tasks/TaskSection";
import TasksGate from "../tasks/TasksGate";
import CompletedItem from "./CompletedItem";
import type { Task } from "@/types/task";

// Gom theo ngày hoàn thành (giờ máy). Danh sách đã sắp mới nhất trước nên ngày cũng theo thứ tự đó
function groupByCompletedDay(tasks: Task[]): [string, Task[]][] {
  const map = new Map<string, Task[]>();
  for (const t of tasks) {
    if (!t.completedAt) continue;
    const day = toISODate(new Date(t.completedAt));
    const list = map.get(day) ?? [];
    list.push(t);
    map.set(day, list);
  }
  return [...map.entries()];
}

export default function CompletedList({ filter }: { filter: string }) {
  const {
    items,
    status,
    nextCursor,
    loadingMore,
    reload,
    loadMore,
    remove,
    insert,
  } = useCompletedTasks(filter);
  const { reopenTask } = useTasks();
  const { show } = useToast();

  const today = todayISO();
  const groups = useMemo(() => groupByCompletedDay(items), [items]);

  // Hoàn tác: ẩn ngay, lỗi thì đưa trở lại
  const handleReopen = async (task: Task) => {
    remove(task.id);
    const ok = await reopenTask(task);
    if (ok) show("Task marked as incomplete");
    else insert(task);
  };

  const handleDelete = async (task: Task) => {
    remove(task.id);
    try {
      await tasksApi.remove(task.id);
      show("Task deleted");
    } catch {
      insert(task);
      show("Couldn’t delete the task. Please try again.", { tone: "error" });
    }
  };

  return (
    <TasksGate status={status} onRetry={reload}>
      {items.length === 0 ? (
        <div className="mt-24 flex flex-col items-center text-center">
          <CommandIcon
            name="completed"
            size={48}
            className="text-[#202020]/25"
          />
          <h2 className="mt-4 text-base font-semibold">No completed tasks</h2>
          <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
            {filter === "all"
              ? "Tasks you complete will show up here."
              : "You haven’t completed any tasks here yet."}
          </p>
        </div>
      ) : (
        <>
          {groups.map(([day, list]) => (
            <TaskSection key={day} title={sectionTitle(day, today)}>
              <ul>
                {list.map((task) => (
                  <CompletedItem
                    key={task.id}
                    task={task}
                    onReopen={handleReopen}
                    onDelete={handleDelete}
                  />
                ))}
              </ul>
            </TaskSection>
          ))}

          {nextCursor && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => void loadMore()}
                disabled={loadingMore}
                className="rounded-md bg-[#202020]/6 px-4 py-2 text-[14px] font-medium hover:bg-[#202020]/10 disabled:opacity-60"
              >
                {loadingMore ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </>
      )}
    </TasksGate>
  );
}
