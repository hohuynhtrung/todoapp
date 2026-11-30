import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTasks } from "@/contexts/tasks-context";
import { useToast } from "@/contexts/toast-context";
import type { QuickAddDefaults } from "@/contexts/quick-add-context";
import { InboxIcon } from "../icons";
import TaskForm from "./TaskForm";

type Props = { defaults: QuickAddDefaults; onClose: () => void };

export default function QuickAddModal({ defaults, onClose }: Props) {
  const { addTask } = useTasks();
  const { show } = useToast();
  const [formKey, setFormKey] = useState(0);

  // Esc để đóng (popover bên trong tự chặn Esc nên chỉ đóng popover trước)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[14vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick add task"
        className="w-full max-w-137.5 rounded-xl bg-white shadow-[0_12px_48px_rgba(0,0,0,0.2)]"
      >
        <TaskForm
          key={formKey}
          variant="modal"
          defaultDueDate={defaults.dueDate}
          submitLabel="Add task"
          footerLeft={
            <span className="flex items-center gap-1.5">
              <InboxIcon width={16} height={16} />
              Inbox
            </span>
          }
          onCancel={onClose}
          onSubmit={async (values) => {
            await addTask(values);
            show("Task added to Inbox");
            setFormKey((k) => k + 1); // giữ modal mở để thêm tiếp, Esc để đóng
          }}
        />
      </div>
    </div>,
    document.body,
  );
}
