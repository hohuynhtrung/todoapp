import { request } from "./client";
import type { Task, TaskInput, TaskPatch } from "@/types/task";

export const tasksApi = {
  list: () => request<{ tasks: Task[] }>("/tasks"),

  create: (input: TaskInput) =>
    request<{ task: Task }>("/tasks", { method: "POST", body: input }),

  update: (id: string, patch: TaskPatch) =>
    request<{ task: Task }>(`/tasks/${id}`, { method: "PATCH", body: patch }),

  remove: (id: string) => request<null>(`/tasks/${id}`, { method: "DELETE" }),
};
