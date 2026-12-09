import type { Recurrence } from "@/utils/recurrence-core";
export type Priority = 1 | 2 | 3 | 4;

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  dueTime: string | null;
  reminders: number[];
  projectId: string | null;
  sectionId: string | null;
  parentId: string | null;
  labelIds: string[];
  position: number;
  recurrence: Recurrence | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TaskInput = {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
  dueTime?: string | null;
  reminders?: number[];
  projectId?: string | null;
  sectionId?: string | null;
  parentId?: string | null;
  labelIds?: string[];
  recurrence?: Recurrence | null;
};

export type TaskPatch = Partial<TaskInput> & {
  completed?: boolean;
  today?: string;
  now?: string;
};

export type TaskFormValues = {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  dueTime: string | null;
  reminders: number[];
  projectId: string | null;
  sectionId: string | null;
  labelIds: string[];
  recurrence: Recurrence | null;
};
