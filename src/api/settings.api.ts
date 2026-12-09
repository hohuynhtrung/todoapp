// settings.api.ts
import { request } from "./client";

export const settingsApi = {
  // Báo múi giờ của trình duyệt lên server để tính đúng giờ nhắc việc
  syncTimeZone: () =>
    request<{ timeZone: string }>("/settings", {
      method: "PATCH",
      body: { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone },
    }),
};
