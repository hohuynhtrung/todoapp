import { createContext, useContext } from "react";

export type QuickAddDefaults = {
  dueDate?: string | null;
  projectId?: string | null;
  labelIds?: string[];
};

export type QuickAddContextValue = {
  open: (defaults?: QuickAddDefaults) => void;
};

export const QuickAddContext = createContext<QuickAddContextValue | null>(null);

export function useQuickAdd() {
  const ctx = useContext(QuickAddContext);
  if (!ctx)
    throw new Error("useQuickAdd must be used inside <QuickAddProvider>");
  return ctx;
}
