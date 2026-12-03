import { createContext, useContext } from "react";
import type { Task, TaskInput } from "@/types/task";

export type TasksStatus = "loading" | "ready" | "error";

export type TasksContextValue = {
  tasks: Task[]; // task chưa hoàn thành, sắp theo thời gian tạo
  status: TasksStatus;
  reload: () => Promise<void>;
  addTask: (input: TaskInput) => Promise<Task>;
  updateTask: (id: string, patch: Partial<TaskInput>) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  rescheduleTasks: (tasks: Task[], dueDate: string) => Promise<void>;
  removeLocalByProject: (projectId: string) => void;
  reopenTask: (task: Task) => Promise<boolean>;
  removeLocalLabel: (labelId: string) => void;
  reorderTasks: (orderedIds: string[]) => Promise<void>;
};

export const TasksContext = createContext<TasksContextValue | null>(null);

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside <TasksProvider>");
  return ctx;
}
