import type { ReactNode } from "react";
import type { ActionFilter, DateFilter } from "@/types/activity";

export type Option<T extends string> = {
  value: T;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  hint?: string;
};

// Hiện chỉ có dữ liệu cho "completed"; các hành động còn lại cần nhật ký hoạt động ở backend
const LIVE_ACTIONS: ActionFilter[] = ["all", "completed"];

export function buildActionOptions(demo: boolean): Option<ActionFilter>[] {
  const all: { value: ActionFilter; label: string }[] = [
    { value: "all", label: "All actions" },
    { value: "added", label: "Added" },
    { value: "completed", label: "Completed" },
    { value: "uncompleted", label: "Uncompleted" },
    { value: "deleted", label: "Deleted" },
  ];
  return all.map((o) =>
    demo || LIVE_ACTIONS.includes(o.value)
      ? o
      : { ...o, disabled: true, hint: "Soon" },
  );
}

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
