import { useCallback, useEffect, useState } from "react";
import { activityApi, type ActivityQuery } from "@/api/activity.api";
import { useToast } from "@/contexts/toast-context";
import type { TasksStatus } from "@/contexts/tasks-context";
import type { ActivityEvent } from "@/types/activity";

const PAGE_SIZE = 30;

// Component dùng hook này được đặt key theo bộ lọc, nên đổi bộ lọc là dựng lại từ trạng thái "loading"
export function useActivityFeed(query: ActivityQuery) {
  const { projectId, action, from, to } = query;
  const { show } = useToast();
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [status, setStatus] = useState<TasksStatus>("loading");
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(
    (cursor: string | null) =>
      activityApi.list({
        projectId,
        action,
        from,
        to,
        limit: PAGE_SIZE,
        cursor,
      }),
    [projectId, action, from, to],
  );

  useEffect(() => {
    let active = true;
    fetchPage(null)
      .then(({ events, nextCursor }) => {
        if (active) {
          setEvents(events);
          setNextCursor(nextCursor);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [fetchPage]);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { events, nextCursor } = await fetchPage(null);
      setEvents(events);
      setNextCursor(nextCursor);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [fetchPage]);

  const loadMore = useCallback(async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const page = await fetchPage(nextCursor);
      setEvents((prev) => {
        const seen = new Set(prev.map((e) => e.id));
        return [...prev, ...page.events.filter((e) => !seen.has(e.id))];
      });
      setNextCursor(page.nextCursor);
    } catch {
      show("Couldn’t load more activity. Please try again.", { tone: "error" });
    } finally {
      setLoadingMore(false);
    }
  }, [nextCursor, loadingMore, fetchPage, show]);

  return { events, status, nextCursor, loadingMore, reload, loadMore };
}
