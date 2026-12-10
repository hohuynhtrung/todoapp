import { request } from "./client";

export type UserSettings = { timeZone: string; emailReminders: boolean };

export const settingsApi = {
  get: () => request<UserSettings>("/settings"),
  update: (patch: Partial<UserSettings>) =>
    request<UserSettings>("/settings", { method: "PATCH", body: patch }),
  // Báo múi giờ của trình duyệt lên server để tính đúng giờ nhắc việc (trả về cả cài đặt hiện tại)
  syncTimeZone: () =>
    request<UserSettings>("/settings", {
      method: "PATCH",
      body: { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone },
    }),
  sendTestEmail: () =>
    request<null>("/settings/test-email", { method: "POST" }),
};
