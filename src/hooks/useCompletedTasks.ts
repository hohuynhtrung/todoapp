import { useCallback, useEffect, useState } from "react";
import { tasksApi } from "@/api/tasks.api";
import { useToast } from "@/contexts/toast-context";
import type { TasksStatus } from "@/contexts/tasks-context";
import type { Task } from "@/types/task";

const PAGE_SIZE = 30;

const byCompletedDesc = (a: Task, b: Task) =>
  (b.completedAt ?? "").localeCompare(a.completedAt ?? "") ||
  b.id.localeCompare(a.id);

// filter: "all" | "inbox" | id của project
// Component dùng hook này được đặt key={filter}, nên đổi bộ lọc là dựng lại từ trạng thái "loading"
export function useCompletedTasks(filter: string) {
  const { show } = useToast();
  const [items, setItems] = useState<Task[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [status, setStatus] = useState<TasksStatus>("loading");
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(
    (cursor: string | null) =>
      tasksApi.listCompleted({
        limit: PAGE_SIZE,
        cursor,
        projectId: filter === "all" ? null : filter,
      }),
    [filter],
  );

  // Tải trang đầu
  useEffect(() => {
    let active = true;
    fetchPage(null)
      .then(({ tasks, nextCursor }) => {
        if (active) {
          setItems(tasks);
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
      const { tasks, nextCursor } = await fetchPage(null);
      setItems(tasks);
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
      setItems((prev) => {
        const seen = new Set(prev.map((t) => t.id));
        return [...prev, ...page.tasks.filter((t) => !seen.has(t.id))];
      });
      setNextCursor(page.nextCursor);
    } catch {
      show("Couldn’t load more tasks. Please try again.", { tone: "error" });
    } finally {
      setLoadingMore(false);
    }
  }, [nextCursor, loadingMore, fetchPage, show]);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const insert = useCallback((task: Task) => {
    setItems((prev) => [...prev, task].sort(byCompletedDesc));
  }, []);

  return {
    items,
    status,
    nextCursor,
    loadingMore,
    reload,
    loadMore,
    remove,
    insert,
  };
}
