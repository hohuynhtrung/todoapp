import type { Task } from "@/types/task";

export const MAX_SUBTASK_DEPTH = 3;

export function subtreeHeight(
  childrenByParent: Map<string, Task[]>,
  id: string,
): number {
  return (
    1 +
    (childrenByParent.get(id) ?? []).reduce(
      (max, k) => Math.max(max, subtreeHeight(childrenByParent, k.id)),
      0,
    )
  );
}

export function countDescendants(
  childrenByParent: Map<string, Task[]>,
  id: string,
): number {
  return (childrenByParent.get(id) ?? []).reduce(
    (sum, k) => sum + 1 + countDescendants(childrenByParent, k.id),
    0,
  );
}
