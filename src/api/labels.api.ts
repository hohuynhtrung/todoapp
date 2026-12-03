// labels.api.ts
import { request } from "./client";
import type { Label, LabelInput } from "@/types/label";

export const labelsApi = {
  list: () => request<{ labels: Label[] }>("/labels"),
  create: (input: LabelInput) =>
    request<{ label: Label }>("/labels", { method: "POST", body: input }),
  update: (id: string, patch: Partial<LabelInput>) =>
    request<{ label: Label }>(`/labels/${id}`, {
      method: "PATCH",
      body: patch,
    }),
  remove: (id: string) => request<null>(`/labels/${id}`, { method: "DELETE" }),
};
