import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export type RecentId = "inbox" | "today" | "upcoming";

const KEY = "todoapp:recent-views";
const VALID: RecentId[] = ["inbox", "today", "upcoming"];
const ROUTE_TO_ID: Record<string, RecentId> = {
  "/app/inbox": "inbox",
  "/app/today": "today",
  "/app/upcoming": "upcoming",
};

function readRecent(): RecentId[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((x): x is RecentId => VALID.includes(x as RecentId))
          .slice(0, 3);
      }
    }
  } catch {
    // localStorage lỗi thì coi như chưa có lịch sử
  }
  return [];
}

// Ghi lại các trang vừa mở (mới nhất đứng đầu, tối đa 3)
export function useRecentViews() {
  const { pathname } = useLocation();
  const [recent, setRecent] = useState<RecentId[]>(readRecent);

  useEffect(() => {
    const id = ROUTE_TO_ID[pathname];
    if (!id) return;
    setRecent((prev) =>
      prev[0] === id ? prev : [id, ...prev.filter((x) => x !== id)].slice(0, 3),
    );
  }, [pathname]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(recent));
    } catch {
      // bỏ qua
    }
  }, [recent]);

  return recent;
}
