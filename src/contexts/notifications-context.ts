import { createContext, useContext } from "react";
import type { AppNotification } from "@/types/notification";

export type NotificationsStatus = "loading" | "ready" | "error";
export type DesktopPermission = NotificationPermission | "unsupported";

export type NotificationsContextValue = {
  notifications: AppNotification[];
  unreadCount: number;
  status: NotificationsStatus;
  permission: DesktopPermission;
  emailReminders: boolean | null;
  reload: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  requestPermission: () => Promise<void>;
  setEmailReminders: (on: boolean) => Promise<void>;
  sendTestEmail: () => Promise<void>;
};

export const NotificationsContext =
  createContext<NotificationsContextValue | null>(null);

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx)
    throw new Error(
      "useNotifications must be used inside <NotificationsProvider>",
    );
  return ctx;
}
