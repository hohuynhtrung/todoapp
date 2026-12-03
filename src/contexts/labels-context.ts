import { createContext, useContext } from "react";
import type { Label, LabelInput } from "@/types/label";

export type LabelsStatus = "loading" | "ready" | "error";

export type LabelsContextValue = {
  labels: Label[];
  status: LabelsStatus;
  reload: () => Promise<void>;
  createLabel: (input: LabelInput) => Promise<Label>;
  toggleFavorite: (label: Label) => Promise<void>;
  openAddLabel: () => void;
  openEditLabel: (label: Label) => void;
  openDeleteLabel: (label: Label) => void;
};

export const LabelsContext = createContext<LabelsContextValue | null>(null);

export function useLabels() {
  const ctx = useContext(LabelsContext);
  if (!ctx) throw new Error("useLabels must be used inside <LabelsProvider>");
  return ctx;
}
