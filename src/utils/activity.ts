import type {
  ActionFilter,
  ActivityAction,
  ActivityEvent,
  DateFilter,
} from "@/types/activity";
import { addDays, parseISODate, toISODate } from "./date";

export const ACTION_LABELS: Record<ActivityAction, string> = {
  added: "Added",
  completed: "Completed",
  uncompleted: "Uncompleted",
  deleted: "Deleted",
};

const startOfDay = (iso: string) => parseISODate(iso).toISOString();

// Bộ lọc ngày → khoảng thời gian (from gồm, to không gồm), tính theo giờ máy
export function dateRange(
  filter: DateFilter,
  today: string,
): { from?: string; to?: string } {
  switch (filter) {
    case "today":
      return { from: startOfDay(today), to: startOfDay(addDays(today, 1)) };
    case "yesterday":
      return { from: startOfDay(addDays(today, -1)), to: startOfDay(today) };
    case "last7":
      return { from: startOfDay(addDays(today, -6)) };
    case "last30":
      return { from: startOfDay(addDays(today, -29)) };
    default:
      return {};
  }
}

type Criteria = { project: string; action: ActionFilter };

export function matchesFilters(
  e: ActivityEvent,
  { project, action }: Criteria,
  range: { from?: string; to?: string },
) {
  if (action !== "all" && e.action !== action) return false;
  if (project === "inbox" && e.projectId !== null) return false;
  if (project !== "all" && project !== "inbox" && e.projectId !== project)
    return false;
  if (range.from && e.occurredAt < range.from) return false;
  if (range.to && e.occurredAt >= range.to) return false;
  return true;
}

// Gom theo ngày (giờ máy). Đầu vào đã sắp mới nhất trước nên thứ tự ngày cũng vậy
export function groupByDay(
  events: ActivityEvent[],
): [string, ActivityEvent[]][] {
  const map = new Map<string, ActivityEvent[]>();
  for (const e of events) {
    const day = toISODate(new Date(e.occurredAt));
    const list = map.get(day) ?? [];
    list.push(e);
    map.set(day, list);
  }
  return [...map.entries()];
}

export const byNewest = (a: ActivityEvent, b: ActivityEvent) =>
  b.occurredAt.localeCompare(a.occurredAt);
