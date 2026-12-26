import { request } from "./client";

export type ShareState = { shared: boolean; token: string | null };
export type SharedTask = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate: string | null;
  parentId: string | null;
};
export type SharedProject = {
  project: { name: string };
  owner: { name: string };
  tasks: SharedTask[];
};
export type ReportCategory =
  | "spam"
  | "abuse"
  | "inappropriate"
  | "illegal"
  | "other";

export const shareApi = {
  state: (projectId: string) =>
    request<ShareState>(`/projects/${projectId}/share`),
  enable: (projectId: string) =>
    request<ShareState>(`/projects/${projectId}/share`, { method: "POST" }),
  disable: (projectId: string) =>
    request<ShareState>(`/projects/${projectId}/share`, { method: "DELETE" }),
  view: (token: string) => request<SharedProject>(`/shared/${token}`),
  report: (
    token: string,
    body: { category: ReportCategory; details: string; taskId?: string },
  ) => request<null>(`/shared/${token}/report`, { method: "POST", body }),
};
