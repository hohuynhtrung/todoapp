import type { ActivityEvent } from "@/types/activity";

const HOUR = 3_600_000;
const ago = (ms: number) => new Date(Date.now() - ms).toISOString();

export const SAMPLE_EVENTS: ActivityEvent[] = [
  {
    id: "s1",
    action: "completed",
    taskTitle: "123",
    projectId: null,
    occurredAt: ago(22 * HOUR),
  },
  {
    id: "s2",
    action: "uncompleted",
    taskTitle: "123",
    projectId: null,
    occurredAt: ago(22 * HOUR + 60_000),
  },
  {
    id: "s3",
    action: "completed",
    taskTitle: "123",
    projectId: null,
    occurredAt: ago(22 * HOUR + 120_000),
  },
  {
    id: "s4",
    action: "added",
    taskTitle: "123",
    projectId: null,
    occurredAt: ago(22 * HOUR + 180_000),
  },
  {
    id: "s5",
    action: "deleted",
    taskTitle: "acb",
    projectId: null,
    occurredAt: ago(23 * HOUR),
  },
  {
    id: "s6",
    action: "added",
    taskTitle: "acb",
    projectId: null,
    occurredAt: ago(23 * HOUR + 60_000),
  },
  {
    id: "s7",
    action: "deleted",
    taskTitle: "section 1.1",
    projectId: null,
    occurredAt: ago(96 * HOUR),
  },
  {
    id: "s8",
    action: "deleted",
    taskTitle: "section 1.2",
    projectId: null,
    occurredAt: ago(96 * HOUR + 60_000),
  },
];
