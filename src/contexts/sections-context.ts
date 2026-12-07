import { createContext, useContext } from "react";
import type { Section } from "@/types/section";

export type SectionsStatus = "loading" | "ready" | "error";

export type SectionsContextValue = {
  sections: Section[]; // mọi section, sắp theo position
  status: SectionsStatus;
  reload: () => Promise<void>;
  createSection: (projectId: string, name: string) => Promise<Section>;
  renameSection: (id: string, name: string) => Promise<void>;
  deleteSection: (id: string) => Promise<void>;
  reorderSections: (projectId: string, orderedIds: string[]) => Promise<void>;
};

export const SectionsContext = createContext<SectionsContextValue | null>(null);

export function useSections() {
  const ctx = useContext(SectionsContext);
  if (!ctx)
    throw new Error("useSections must be used inside <SectionsProvider>");
  return ctx;
}
