import { request } from "./client";
import type { Task, TaskInput, TaskPatch } from "@/types/task";

export const tasksApi = {
  list: () => request<{ tasks: Task[] }>("/tasks"),

  create: (input: TaskInput) =>
    request<{ task: Task }>("/tasks", { method: "POST", body: input }),

  update: (id: string, patch: TaskPatch) =>
    request<{ task: Task }>(`/tasks/${id}`, { method: "PATCH", body: patch }),

  remove: (id: string) => request<null>(`/tasks/${id}`, { method: "DELETE" }),

  listCompleted: (params: {
    limit?: number;
    cursor?: string | null;
    projectId?: string | null;
    from?: string;
    to?: string;
  }) => {
    const qs = new URLSearchParams({ completed: "true" });
    if (params.limit) qs.set("limit", String(params.limit));
    if (params.cursor) qs.set("cursor", params.cursor);
    if (params.projectId) qs.set("projectId", params.projectId);
    if (params.from) qs.set("from", params.from);
    if (params.to) qs.set("to", params.to);
    return request<{ tasks: Task[]; nextCursor: string | null }>(
      `/tasks?${qs.toString()}`,
    );
  },

  reorder: (
    orderedIds: string[],
    container?: { parentId: string | null; sectionId: string | null },
  ) =>
    request<null>("/tasks/reorder", {
      method: "PUT",
      body: { orderedIds, container },
    }),
};
