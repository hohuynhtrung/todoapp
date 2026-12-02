import { request } from "./client";
import type { ActionFilter, ActivityEvent } from "@/types/activity";

export type ActivityQuery = {
  projectId: string; // "all" | "inbox" | id project
  action: ActionFilter;
  from?: string;
  to?: string;
};

type Page = { events: ActivityEvent[]; nextCursor: string | null };

async function list(
  query: ActivityQuery & { limit?: number; cursor?: string | null },
): Promise<Page> {
  const qs = new URLSearchParams();
  if (query.limit) qs.set("limit", String(query.limit));
  if (query.cursor) qs.set("cursor", query.cursor);
  if (query.projectId !== "all") qs.set("projectId", query.projectId);
  if (query.action !== "all") qs.set("action", query.action);
  if (query.from) qs.set("from", query.from);
  if (query.to) qs.set("to", query.to);
  return request<Page>(`/activity?${qs.toString()}`);
}

// Lấy toàn bộ (cho nút Export), có giới hạn để tránh tải quá nhiều
async function listAll(
  query: ActivityQuery,
  cap = 5000,
): Promise<ActivityEvent[]> {
  const all: ActivityEvent[] = [];
  let cursor: string | null = null;
  while (all.length < cap) {
    const page: Page = await list({ ...query, limit: 100, cursor });
    all.push(...page.events);
    if (!page.nextCursor) break;
    cursor = page.nextCursor;
  }
  return all;
}

export const activityApi = { list, listAll };
