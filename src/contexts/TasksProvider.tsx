import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getErrorMessage } from "@/api/errors";
import { tasksApi } from "@/api/tasks.api";
import { useToast } from "./toast-context";
import {
  TasksContext,
  type TaskContainer,
  type TasksContextValue,
  type TasksStatus,
} from "./tasks-context";
import type { Task, TaskInput } from "@/types/task";
import { currentClock, describeDue, todayISO } from "@/utils/date";

// Task và toàn bộ task con các cấp (task gốc đứng đầu)
function subtreeOf(items: Task[], rootId: string): Task[] {
  const byParent = new Map<string, Task[]>();
  for (const t of items) {
    if (!t.parentId) continue;
    const list = byParent.get(t.parentId) ?? [];
    list.push(t);
    byParent.set(t.parentId, list);
  }
  const root = items.find((t) => t.id === rootId);
  if (!root) return [];
  const out: Task[] = [];
  const stack = [root];
  while (stack.length > 0) {
    const current = stack.pop()!;
    out.push(current);
    stack.push(...(byParent.get(current.id) ?? []));
  }
  return out;
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const [items, setItems] = useState<Task[]>([]);
  const [status, setStatus] = useState<TasksStatus>("loading");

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

  // Đồng bộ lại âm thầm: dùng sau các thao tác mà server xử lý cả cây task (chuyển project, mở lại, thụt lề...)
  const refreshTasks = useCallback(async () => {
    try {
      const { tasks } = await tasksApi.list();
      setItems(tasks);
    } catch {
      // giữ nguyên dữ liệu hiện có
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

  const childrenByParent = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const t of tasks) {
      if (!t.parentId) continue;
      const list = map.get(t.parentId) ?? [];
      list.push(t);
      map.set(t.parentId, list);
    }
    return map;
  }, [tasks]);

  const siblingsOf = useCallback(
    (task: Task) =>
      task.parentId
        ? tasks.filter((t) => t.parentId === task.parentId)
        : tasks.filter(
            (t) =>
              !t.parentId &&
              t.projectId === task.projectId &&
              t.sectionId === task.sectionId,
          ),
    [tasks],
  );

  const addTask = useCallback(async (input: TaskInput) => {
    const { task } = await tasksApi.create(input);
    setItems((prev) => [...prev, task]);
    return task;
  }, []);

  // Cập nhật lạc quan: lỗi thì hoàn lại bản cũ rồi ném lỗi cho form hiển thị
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
        const moved =
          (patch.projectId !== undefined &&
            patch.projectId !== previous.projectId) ||
          (patch.sectionId !== undefined &&
            patch.sectionId !== previous.sectionId);
        if (moved) void refreshTasks(); // task con đi theo, lấy lại cây từ server
      } catch (err) {
        setItems((prev) => prev.map((t) => (t.id === id ? previous : t)));
        throw err;
      }
    },
    [items, refreshTasks],
  );

  // Mở lại một task (server cũng mở lại các task con hoàn thành cùng lúc và task cha đang hoàn thành)
  const reopenTask = useCallback(
    async (task: Task) => {
      try {
        const { task: restored } = await tasksApi.update(task.id, {
          completed: false,
        });
        setItems((prev) =>
          prev.some((t) => t.id === restored.id) ? prev : [...prev, restored],
        );
        void refreshTasks();
        return true;
      } catch {
        show("Couldn’t mark the task as incomplete. Please try again.", {
          tone: "error",
        });
        return false;
      }
    },
    [show, refreshTasks],
  );

  // Hoàn thành task cũng hoàn thành mọi task con (như Todoist); task lặp lại thì sang kỳ kế
  const completeTask = useCallback(
    async (id: string) => {
      const subtree = subtreeOf(items, id);
      if (subtree.length === 0) return;
      const task = subtree[0];

      // Task lặp lại: không biến mất mà nhảy sang ngày kế (server tính), nên không cập nhật lạc quan
      if (task.recurrence) {
        const today = todayISO();
        try {
          const { task: updated } = await tasksApi.update(id, {
            completed: true,
            today,
            now: currentClock(),
          });
          setItems((prev) => prev.map((t) => (t.id === id ? updated : t)));
          void refreshTasks(); // các task con đã hoàn thành được đặt lại cho kỳ mới
          const label = updated.dueDate
            ? describeDue(updated.dueDate, today, updated.dueTime).label
            : "the next date";
          show(`Task rescheduled for ${label}`, {
            actionLabel: "Undo",
            onAction: () => {
              // Trả lại ngày hạn cũ (không đụng tới closure cũ của updateTask)
              tasksApi
                .update(id, { dueDate: task.dueDate, dueTime: task.dueTime })
                .then(({ task: restored }) =>
                  setItems((prev) =>
                    prev.map((t) => (t.id === id ? restored : t)),
                  ),
                )
                .catch(() =>
                  show("Couldn’t undo the change.", { tone: "error" }),
                );
            },
          });
        } catch {
          show("Couldn’t complete the task. Please try again.", {
            tone: "error",
          });
        }
        return;
      }

      const removeIds = new Set(subtree.map((t) => t.id));
      setItems((prev) => prev.filter((t) => !removeIds.has(t.id)));
      try {
        await tasksApi.update(id, { completed: true });
      } catch {
        setItems((prev) => [...prev, ...subtree]);
        show("Couldn’t complete the task. Please try again.", {
          tone: "error",
        });
        return;
      }
      show(
        subtree.length === 1
          ? "1 task completed"
          : `${subtree.length} tasks completed`,
        {
          actionLabel: "Undo",
          onAction: () => void reopenTask(task),
        },
      );
    },
    [items, show, reopenTask, refreshTasks],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const subtree = subtreeOf(items, id);
      if (subtree.length === 0) return;
      const removeIds = new Set(subtree.map((t) => t.id));

      setItems((prev) => prev.filter((t) => !removeIds.has(t.id)));
      try {
        await tasksApi.remove(id);
        show(
          subtree.length === 1
            ? "Task deleted"
            : `${subtree.length} tasks deleted`,
        );
      } catch {
        setItems((prev) => [...prev, ...subtree]);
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

  // Kéo thả / thụt lề: đổi thứ tự (và nơi chứa) ngay trên giao diện, lỗi thì trả lại
  const reorderTasks = useCallback(
    async (orderedIds: string[], container?: TaskContainer) => {
      const target = new Map(orderedIds.map((id, i) => [id, i + 1] as const));
      const previous = new Map(
        items
          .filter((t) => target.has(t.id))
          .map(
            (t) =>
              [
                t.id,
                {
                  position: t.position,
                  parentId: t.parentId,
                  sectionId: t.sectionId,
                },
              ] as const,
          ),
      );

      setItems((prev) =>
        prev.map((t) =>
          target.has(t.id)
            ? {
                ...t,
                position: target.get(t.id)!,
                ...(container
                  ? {
                      parentId: container.parentId,
                      sectionId: container.sectionId,
                    }
                  : {}),
              }
            : t,
        ),
      );
      try {
        await tasksApi.reorder(orderedIds, container);
        if (container) void refreshTasks(); // task con của task vừa chuyển: lấy lại cây từ server
      } catch (err) {
        setItems((prev) =>
          prev.map((t) =>
            previous.has(t.id) ? { ...t, ...previous.get(t.id)! } : t,
          ),
        );
        show(
          getErrorMessage(
            err,
            "Couldn’t save the new order. Please try again.",
          ),
          { tone: "error" },
        );
      }
    },
    [items, show, refreshTasks],
  );

  // Thụt lề: thành task con (cuối danh sách) của task anh em ngay phía trên
  const indentTask = useCallback(
    async (task: Task) => {
      const siblings = siblingsOf(task);
      const index = siblings.findIndex((t) => t.id === task.id);
      if (index <= 0) return;
      const previousSibling = siblings[index - 1];
      const newChildren = [
        ...(childrenByParent.get(previousSibling.id) ?? []),
        task,
      ];
      await reorderTasks(
        newChildren.map((t) => t.id),
        { parentId: previousSibling.id, sectionId: previousSibling.sectionId },
      );
    },
    [siblingsOf, childrenByParent, reorderTasks],
  );

  // Ra khỏi task cha: thành anh em của task cha, đứng ngay sau nó
  const outdentTask = useCallback(
    async (task: Task) => {
      if (!task.parentId) return;
      const parent = tasks.find((t) => t.id === task.parentId);
      if (!parent) return;
      const parentSiblings = siblingsOf(parent);
      const at = parentSiblings.findIndex((t) => t.id === parent.id);
      const list = [
        ...parentSiblings.slice(0, at + 1),
        task,
        ...parentSiblings.slice(at + 1),
      ];
      await reorderTasks(
        list.map((t) => t.id),
        { parentId: parent.parentId, sectionId: parent.sectionId },
      );
    },
    [tasks, siblingsOf, reorderTasks],
  );

  const removeLocalByProject = useCallback((projectId: string) => {
    setItems((prev) => prev.filter((t) => t.projectId !== projectId));
  }, []);

  const removeLocalBySection = useCallback((sectionId: string) => {
    setItems((prev) => prev.filter((t) => t.sectionId !== sectionId));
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
      childrenByParent,
      status,
      reload,
      refreshTasks,
      siblingsOf,
      addTask,
      updateTask,
      completeTask,
      deleteTask,
      reopenTask,
      rescheduleTasks,
      reorderTasks,
      indentTask,
      outdentTask,
      removeLocalByProject,
      removeLocalBySection,
      removeLocalLabel,
    }),
    [
      tasks,
      childrenByParent,
      status,
      reload,
      refreshTasks,
      siblingsOf,
      addTask,
      updateTask,
      completeTask,
      deleteTask,
      reopenTask,
      rescheduleTasks,
      reorderTasks,
      indentTask,
      outdentTask,
      removeLocalByProject,
      removeLocalBySection,
      removeLocalLabel,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
