import { useState } from "react";
import { useTasks } from "@/contexts/tasks-context";
import { PlusIcon } from "../icons";
import TaskForm from "./TaskForm";

type Props = {
  defaultDueDate?: string | null;
  defaultProjectId?: string | null;
  defaultSectionId?: string | null;
  defaultLabelIds?: string[];
};

export default function AddTaskInline({
  defaultDueDate,
  defaultProjectId,
  defaultSectionId,
  defaultLabelIds,
}: Props) {
  const { addTask } = useTasks();
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-1 flex h-9 items-center gap-3 rounded-md px-1 text-[14px] text-[#202020]/55 transition-colors hover:text-[#c4302b]"
      >
        <PlusIcon width={20} height={20} className="text-[#dc4c3e]" />
        Add task
      </button>
    );
  }

  return (
    <div className="py-2">
      <TaskForm
        key={formKey}
        defaultDueDate={defaultDueDate}
        defaultProjectId={defaultProjectId}
        defaultSectionId={defaultSectionId}
        defaultLabelIds={defaultLabelIds}
        submitLabel="Add task"
        onCancel={() => setOpen(false)}
        onSubmit={async (values) => {
          await addTask(values);
          setFormKey((k) => k + 1);
        }}
      />
    </div>
  );
}
