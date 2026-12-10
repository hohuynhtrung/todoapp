import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { notificationsApi } from "@/api/notifications.api";
import { settingsApi } from "@/api/settings.api";
import {
  NotificationsContext,
  type DesktopPermission,
  type NotificationsContextValue,
  type NotificationsStatus,
} from "./notifications-context";
import { useToast } from "./toast-context";
import type { AppNotification } from "@/types/notification";

const POLL_MS = 30_000;

const readPermission = (): DesktopPermission =>
  typeof Notification === "undefined" ? "unsupported" : Notification.permission;

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const [items, setItems] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [status, setStatus] = useState<NotificationsStatus>("loading");
  const [permission, setPermission] =
    useState<DesktopPermission>(readPermission);
  const [emailReminders, setEmailRemindersState] = useState<boolean | null>(
    null,
  );
  const known = useRef<Set<string> | null>(null); // null = chưa tải lần nào

  // Thông báo mới: hiện trong app, và thông báo desktop nếu được phép và cửa sổ app không được chọn
  const announce = useCallback(
    (n: AppNotification) => {
      show(`${n.title} · ${n.body}`);
      if (readPermission() === "granted" && !document.hasFocus()) {
        new Notification(n.title, { body: n.body, tag: n.id });
      }
    },
    [show],
  );

  const fetchOnce = useCallback(async () => {
    const { notifications, unreadCount } = await notificationsApi.list();
    setItems(notifications);
    setUnreadCount(unreadCount);

    if (known.current === null) {
      known.current = new Set(notifications.map((n) => n.id));
      return;
    }
    for (const n of notifications) {
      if (known.current.has(n.id)) continue;
      known.current.add(n.id);
      if (!n.readAt) announce(n);
    }
  }, [announce]);

  useEffect(() => {
    let active = true;
    const run = async () => {
      try {
        await fetchOnce();
        if (active) setStatus("ready");
      } catch {
        if (active && known.current === null) setStatus("error");
      }
    };
    void run();
    const timer = window.setInterval(() => void run(), POLL_MS);
    const onFocus = () => void run();
    window.addEventListener("focus", onFocus);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [fetchOnce]);

  // Báo múi giờ lên server một lần mỗi lần mở app, đồng thời lấy cài đặt hiện tại
  useEffect(() => {
    settingsApi
      .syncTimeZone()
      .then((s) => setEmailRemindersState(s.emailReminders))
      .catch(() => {
        settingsApi
          .get()
          .then((s) => setEmailRemindersState(s.emailReminders))
          .catch(() => {});
      });
  }, []);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      await fetchOnce();
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [fetchOnce]);

  const markRead = useCallback(
    async (id: string) => {
      const target = items.find((n) => n.id === id);
      if (!target || target.readAt) return;
      const readAt = new Date().toISOString();
      setItems((prev) => prev.map((n) => (n.id === id ? { ...n, readAt } : n)));
      setUnreadCount((c) => Math.max(0, c - 1));
      try {
        await notificationsApi.markRead(id);
      } catch {
        setItems((prev) =>
          prev.map((n) => (n.id === id ? { ...n, readAt: null } : n)),
        );
        setUnreadCount((c) => c + 1);
        show("Couldn’t mark the notification as read.", { tone: "error" });
      }
    },
    [items, show],
  );

  const markAllRead = useCallback(async () => {
    const snapshot = items;
    const previousCount = unreadCount;
    const readAt = new Date().toISOString();
    setItems((prev) => prev.map((n) => (n.readAt ? n : { ...n, readAt })));
    setUnreadCount(0);
    try {
      await notificationsApi.markAllRead();
    } catch {
      setItems(snapshot);
      setUnreadCount(previousCount);
      show("Couldn’t mark all as read. Please try again.", { tone: "error" });
    }
  }, [items, unreadCount, show]);

  // Phải gọi từ thao tác của người dùng (bấm nút) thì trình duyệt mới cho hỏi quyền
  const requestPermission = useCallback(async () => {
    if (typeof Notification === "undefined") return;
    await Notification.requestPermission();
    setPermission(readPermission());
  }, []);

  const setEmailReminders = useCallback(
    async (on: boolean) => {
      const previous = emailReminders;
      setEmailRemindersState(on);
      try {
        const s = await settingsApi.update({ emailReminders: on });
        setEmailRemindersState(s.emailReminders);
      } catch (err) {
        setEmailRemindersState(previous);
        throw err;
      }
    },
    [emailReminders],
  );

  const sendTestEmail = useCallback(async () => {
    await settingsApi.sendTestEmail();
  }, []);

  const value = useMemo<NotificationsContextValue>(
    () => ({
      notifications: items,
      unreadCount,
      status,
      permission,
      reload,
      markRead,
      markAllRead,
      requestPermission,
      emailReminders,
      setEmailReminders,
      sendTestEmail,
    }),
    [
      items,
      unreadCount,
      status,
      permission,
      reload,
      markRead,
      markAllRead,
      requestPermission,
      emailReminders,
      setEmailReminders,
      sendTestEmail,
    ],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}
