import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { tasksApi } from "@/api/tasks.api";
import { useToast } from "./toast-context";
import {
  TasksContext,
  type TasksContextValue,
  type TasksStatus,
} from "./tasks-context";
import type { Task, TaskInput } from "@/types/task";

export function TasksProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const [items, setItems] = useState<Task[]>([]);
  const [status, setStatus] = useState<TasksStatus>("loading");

  // Tải danh sách khi vào /app
  useEffect(() => {
    let active = true;
    tasksApi
      .list()
      .then(({ tasks }) => {
        if (active) {
          setItems(tasks);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { tasks } = await tasksApi.list();
      setItems(tasks);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  const tasks = useMemo(
    () =>
      [...items].sort(
        (a, b) =>
          a.position - b.position || a.createdAt.localeCompare(b.createdAt),
      ),
    [items],
  );
  const addTask = useCallback(async (input: TaskInput) => {
    const { task } = await tasksApi.create(input);
    setItems((prev) => [...prev, task]);
    return task;
  }, []);

  // Cập nhật lạc quan: hiện ngay, lỗi thì hoàn lại bản cũ rồi ném lỗi cho form hiển thị
  const updateTask = useCallback(
    async (id: string, patch: Partial<TaskInput>) => {
      const previous = items.find((t) => t.id === id);
      if (!previous) return;
      setItems((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      );
      try {
        const { task } = await tasksApi.update(id, patch);
        setItems((prev) => prev.map((t) => (t.id === id ? task : t)));
      } catch (err) {
        setItems((prev) => prev.map((t) => (t.id === id ? previous : t)));
        throw err;
      }
    },
    [items],
  );

  const restoreTask = useCallback(
    async (task: Task) => {
      try {
        const { task: restored } = await tasksApi.update(task.id, {
          completed: false,
        });
        setItems((prev) => [...prev, restored]);
      } catch {
        show("Couldn’t undo. Please try again.", { tone: "error" });
      }
    },
    [show],
  );

  const reopenTask = useCallback(
    async (task: Task) => {
      try {
        const { task: restored } = await tasksApi.update(task.id, {
          completed: false,
        });
        setItems((prev) =>
          prev.some((t) => t.id === restored.id) ? prev : [...prev, restored],
        );
        return true;
      } catch {
        show("Couldn’t mark the task as incomplete. Please try again.", {
          tone: "error",
        });
        return false;
      }
    },
    [show],
  );

  const completeTask = useCallback(
    async (id: string) => {
      const task = items.find((t) => t.id === id);
      if (!task) return;
      setItems((prev) => prev.filter((t) => t.id !== id));
      try {
        await tasksApi.update(id, { completed: true });
      } catch {
        setItems((prev) => [...prev, task]);
        show("Couldn’t complete the task. Please try again.", {
          tone: "error",
        });
        return;
      }
      show("1 task completed", {
        actionLabel: "Undo",
        onAction: () => void reopenTask(task),
      });
    },
    [items, show, reopenTask],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const task = items.find((t) => t.id === id);
      if (!task) return;
      setItems((prev) => prev.filter((t) => t.id !== id));
      try {
        await tasksApi.remove(id);
        show("Task deleted");
      } catch {
        setItems((prev) => [...prev, task]);
        show("Couldn’t delete the task. Please try again.", { tone: "error" });
      }
    },
    [items, show],
  );

  const rescheduleTasks = useCallback(
    async (list: Task[], dueDate: string) => {
      const results = await Promise.allSettled(
        list.map((t) => updateTask(t.id, { dueDate })),
      );
      if (results.some((r) => r.status === "rejected")) {
        show("Some tasks couldn’t be rescheduled.", { tone: "error" });
      }
    },
    [updateTask, show],
  );

  // Kéo thả: đổi thứ tự ngay trên giao diện, lỗi thì trả lại vị trí cũ
  const reorderTasks = useCallback(
    async (orderedIds: string[]) => {
      const target = new Map(orderedIds.map((id, i) => [id, i + 1] as const));
      const previous = new Map(
        items
          .filter((t) => target.has(t.id))
          .map((t) => [t.id, t.position] as const),
      );

      setItems((prev) =>
        prev.map((t) =>
          target.has(t.id) ? { ...t, position: target.get(t.id)! } : t,
        ),
      );
      try {
        await tasksApi.reorder(orderedIds);
      } catch {
        setItems((prev) =>
          prev.map((t) =>
            previous.has(t.id) ? { ...t, position: previous.get(t.id)! } : t,
          ),
        );
        show("Couldn’t save the new order. Please try again.", {
          tone: "error",
        });
      }
    },
    [items, show],
  );

  const removeLocalByProject = useCallback((projectId: string) => {
    setItems((prev) => prev.filter((t) => t.projectId !== projectId));
  }, []);

  const removeLocalLabel = useCallback((labelId: string) => {
    setItems((prev) =>
      prev.map((t) =>
        t.labelIds.includes(labelId)
          ? { ...t, labelIds: t.labelIds.filter((id) => id !== labelId) }
          : t,
      ),
    );
  }, []);

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      status,
      reload,
      addTask,
      updateTask,
      completeTask,
      deleteTask,
      rescheduleTasks,
      removeLocalByProject,
      reopenTask,
      removeLocalLabel,
      reorderTasks,
    }),
    [
      tasks,
      status,
      reload,
      addTask,
      updateTask,
      completeTask,
      deleteTask,
      rescheduleTasks,
      removeLocalByProject,
      reopenTask,
      removeLocalLabel,
      reorderTasks,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
