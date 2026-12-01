import { useCallback, useEffect, useState } from "react";
import { tasksApi } from "@/api/tasks.api";
import { useToast } from "@/contexts/toast-context";
import type { TasksStatus } from "@/contexts/tasks-context";
import type { ActivityEvent } from "@/types/activity";
import type { Task } from "@/types/task";

const PAGE_SIZE = 30;

const toEvent = (t: Task): ActivityEvent => ({
  id: `completed-${t.id}`,
  action: "completed",
  taskTitle: t.title,
  projectId: t.projectId,
  occurredAt: t.completedAt ?? t.updatedAt,
});

type Params = {
  projectId: string; // "all" | "inbox" | id project
  from?: string;
  to?: string;
  enabled: boolean; // false (chế độ demo) thì không gọi API
};

// Component dùng hook này được đặt key theo bộ lọc, nên đổi bộ lọc là dựng lại từ trạng thái "loading"
export function useCompletedActivity({ projectId, from, to, enabled }: Params) {
  const { show } = useToast();
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [status, setStatus] = useState<TasksStatus>(
    enabled ? "loading" : "ready",
  );
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(
    (cursor: string | null) =>
      tasksApi.listCompleted({
        limit: PAGE_SIZE,
        cursor,
        projectId: projectId === "all" ? null : projectId,
        from,
        to,
      }),
    [projectId, from, to],
  );

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    fetchPage(null)
      .then(({ tasks, nextCursor }) => {
        if (active) {
          setEvents(tasks.map(toEvent));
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
  }, [enabled, fetchPage]);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { tasks, nextCursor } = await fetchPage(null);
      setEvents(tasks.map(toEvent));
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
        return [
          ...prev,
          ...page.tasks.map(toEvent).filter((e) => !seen.has(e.id)),
        ];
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
