// notifications.api.ts
import { request } from "./client";
import type { AppNotification } from "@/types/notification";

export const notificationsApi = {
  list: () =>
    request<{ notifications: AppNotification[]; unreadCount: number }>(
      "/notifications?limit=50",
    ),
  markRead: (id: string) =>
    request<null>(`/notifications/${id}/read`, { method: "PATCH" }),
  markAllRead: () =>
    request<null>("/notifications/read-all", { method: "POST" }),
};
