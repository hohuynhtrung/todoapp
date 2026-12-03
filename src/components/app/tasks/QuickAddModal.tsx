import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import { useToast } from "@/contexts/toast-context";
import type { QuickAddDefaults } from "@/contexts/quick-add-context";
import TaskForm from "./TaskForm";

type Props = { defaults: QuickAddDefaults; onClose: () => void };

export default function QuickAddModal({ defaults, onClose }: Props) {
  const { addTask } = useTasks();
  const { projects } = useProjects();
  const { show } = useToast();
  const [formKey, setFormKey] = useState(0);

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
          defaultProjectId={defaults.projectId}
          defaultLabelIds={defaults.labelIds}
          submitLabel="Add task"
          onCancel={onClose}
          onSubmit={async (values) => {
            await addTask(values);
            const name =
              projects.find((p) => p.id === values.projectId)?.name ?? "Inbox";
            show(`Task added to ${name}`);
            setFormKey((k) => k + 1);
          }}
        />
      </div>
    </div>,
    document.body,
  );
}
