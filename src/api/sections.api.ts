import { request } from "./client";
import type { Section } from "@/types/section";

export const sectionsApi = {
  list: () => request<{ sections: Section[] }>("/sections"),
  create: (input: { projectId: string; name: string }) =>
    request<{ section: Section }>("/sections", { method: "POST", body: input }),
  update: (id: string, patch: { name: string }) =>
    request<{ section: Section }>(`/sections/${id}`, {
      method: "PATCH",
      body: patch,
    }),
  remove: (id: string) =>
    request<null>(`/sections/${id}`, { method: "DELETE" }),
  reorder: (projectId: string, orderedIds: string[]) =>
    request<null>("/sections/reorder", {
      method: "PUT",
      body: { projectId, orderedIds },
    }),
};
