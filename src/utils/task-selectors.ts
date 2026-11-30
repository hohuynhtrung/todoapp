import type { Task } from "@/types/task";

// sort() của JS ổn định, nên task cùng ưu tiên vẫn giữ thứ tự tạo
export const sortByPriority = (tasks: Task[]) =>
  [...tasks].sort((a, b) => a.priority - b.priority);

export const overdueTasks = (tasks: Task[], today: string) =>
  tasks
    .filter((t) => t.dueDate !== null && t.dueDate < today)
    .sort(
      (a, b) =>
        (a.dueDate ?? "").localeCompare(b.dueDate ?? "") ||
        a.priority - b.priority,
    );

export const tasksDueOn = (tasks: Task[], date: string) =>
  sortByPriority(tasks.filter((t) => t.dueDate === date));

// [["2026-12-10", [task, ...]], ...] sắp theo ngày tăng dần
export function groupByDate(tasks: Task[]): [string, Task[]][] {
  const map = new Map<string, Task[]>();
  for (const t of tasks) {
    if (!t.dueDate) continue;
    const list = map.get(t.dueDate) ?? [];
    list.push(t);
    map.set(t.dueDate, list);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, list]) => [date, sortByPriority(list)] as [string, Task[]]);
}
