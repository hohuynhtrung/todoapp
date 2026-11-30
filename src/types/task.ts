export type Priority = 1 | 2 | 3 | 4;

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null; // "YYYY-MM-DD"
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TaskInput = {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
};

export type TaskPatch = Partial<TaskInput> & { completed?: boolean };

// Giá trị mà form thêm/sửa task trả về
export type TaskFormValues = {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
};
