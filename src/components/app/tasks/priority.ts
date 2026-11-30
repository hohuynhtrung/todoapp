import type { Priority } from "@/types/task";

export const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 1, label: "Priority 1", color: "#d1453b" },
  { value: 2, label: "Priority 2", color: "#eb8909" },
  { value: 3, label: "Priority 3", color: "#246fe0" },
  { value: 4, label: "Priority 4", color: "#808080" },
];

export const priorityColor = (p: Priority) => PRIORITIES[p - 1].color;
