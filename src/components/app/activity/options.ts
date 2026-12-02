import type { ReactNode } from "react";
import type { ActionFilter, DateFilter } from "@/types/activity";

export type Option<T extends string> = {
  value: T;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  hint?: string;
};

export const ACTION_OPTIONS: Option<ActionFilter>[] = [
  { value: "all", label: "All actions" },
  { value: "added", label: "Added" },
  { value: "completed", label: "Completed" },
  { value: "uncompleted", label: "Uncompleted" },
  { value: "deleted", label: "Deleted" },
];

export const DATE_OPTIONS: Option<DateFilter>[] = [
  { value: "any", label: "Any date" },
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last7", label: "Last 7 days" },
  { value: "last30", label: "Last 30 days" },
];

export function labelOf<T extends string>(options: Option<T>[], value: T) {
  return options.find((o) => o.value === value)?.label ?? "";
}
