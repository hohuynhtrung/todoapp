export type AppNotification = {
  id: string;
  kind: string;
  title: string;
  body: string;
  taskId: string | null;
  remindAt: string | null;
  readAt: string | null;
  createdAt: string;
};
