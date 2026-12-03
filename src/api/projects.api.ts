import { request } from "./client";
import type { Project, ProjectInput } from "@/types/project";

export const projectsApi = {
  list: () => request<{ projects: Project[] }>("/projects"),

  create: (input: ProjectInput) =>
    request<{ project: Project }>("/projects", { method: "POST", body: input }),

  update: (id: string, patch: Partial<ProjectInput>) =>
    request<{ project: Project }>(`/projects/${id}`, {
      method: "PATCH",
      body: patch,
    }),

  remove: (id: string) =>
    request<null>(`/projects/${id}`, { method: "DELETE" }),

  reorder: (orderedIds: string[]) =>
    request<null>("/projects/reorder", { method: "PUT", body: { orderedIds } }),
};
