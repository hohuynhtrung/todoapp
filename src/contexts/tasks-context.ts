import { createContext, useContext } from "react";
import type { Task, TaskInput } from "@/types/task";

export type TasksStatus = "loading" | "ready" | "error";

// Nơi chứa mới của một nhóm task: dưới task cha nào, thuộc section nào
export type TaskContainer = {
  parentId: string | null;
  sectionId: string | null;
};

export type TasksContextValue = {
  tasks: Task[]; // task chưa hoàn thành, sắp theo position rồi thời gian tạo
  childrenByParent: Map<string, Task[]>;
  status: TasksStatus;
  reload: () => Promise<void>;
  refreshTasks: () => Promise<void>; // tải lại âm thầm, không hiện "Loading..."
  siblingsOf: (task: Task) => Task[]; // nhóm anh em: cùng task cha, hoặc cùng project và section nếu là task gốc
  addTask: (input: TaskInput) => Promise<Task>;
  updateTask: (id: string, patch: Partial<TaskInput>) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  reopenTask: (task: Task) => Promise<boolean>;
  rescheduleTasks: (tasks: Task[], dueDate: string) => Promise<void>;
  reorderTasks: (
    orderedIds: string[],
    container?: TaskContainer,
  ) => Promise<void>;
  indentTask: (task: Task) => Promise<void>;
  outdentTask: (task: Task) => Promise<void>;
  removeLocalByProject: (projectId: string) => void;
  removeLocalBySection: (sectionId: string) => void;
  removeLocalLabel: (labelId: string) => void;
};

export const TasksContext = createContext<TasksContextValue | null>(null);

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside <TasksProvider>");
  return ctx;
}
