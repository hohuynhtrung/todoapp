export type ActivityAction = "added" | "completed" | "uncompleted" | "deleted";
export type ActionFilter = "all" | ActivityAction;
export type DateFilter = "any" | "today" | "yesterday" | "last7" | "last30";

// Một dòng trong nhật ký hoạt động
export type ActivityEvent = {
  id: string;
  action: ActivityAction;
  taskTitle: string;
  projectId: string | null; // null = Inbox
  occurredAt: string; // ISO
};

export type ActivityFilters = {
  project: string; // "all" | "inbox" | id project
  action: ActionFilter;
  date: DateFilter;
  people: "everyone" | "me";
};
