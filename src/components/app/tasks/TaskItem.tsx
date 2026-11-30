import { useState } from "react";
import { useTasks } from "@/contexts/tasks-context";
import { DUE_TONE_CLASS, describeDue, todayISO } from "@/utils/date";
import IconButton from "../IconButton";
import { CalendarIcon, CheckIcon, EditIcon, TrashIcon } from "../icons";
import TaskForm from "./TaskForm";
import { priorityColor } from "./priority";
import type { Task } from "@/types/task";

export default function TaskItem({ task }: { task: Task }) {
  const { updateTask, completeTask, deleteTask } = useTasks();
  const [editing, setEditing] = useState(false);
  const [checked, setChecked] = useState(false);

  const due = task.dueDate ? describeDue(task.dueDate, todayISO()) : null;
  const color = priorityColor(task.priority);

  if (editing) {
    return (
      <li className="border-b border-[#202020]/8 py-2">
        <TaskForm
          initial={{
            title: task.title,
            description: task.description,
            dueDate: task.dueDate,
            priority: task.priority,
          }}
          submitLabel="Save"
          onCancel={() => setEditing(false)}
          onSubmit={async (values) => {
            await updateTask(task.id, values);
            setEditing(false);
          }}
        />
      </li>
    );
  }

  // Tô ô tròn và gạch tên task trong 250ms rồi mới hoàn thành (giống Todoist)
  const handleComplete = () => {
    setChecked(true);
    window.setTimeout(() => void completeTask(task.id), 250);
  };

  return (
    <li className="group flex items-start gap-2.5 border-b border-[#202020]/8 py-2">
      <button
        type="button"
        onClick={handleComplete}
        aria-label={`Complete task: ${task.title}`}
        className="group/check mt-0.75 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors"
        style={{
          borderColor: color,
          background: checked ? color : `${color}1f`,
        }}
      >
        <CheckIcon
          width={12}
          height={12}
          className={
            checked ? "text-white" : "opacity-0 group-hover/check:opacity-100"
          }
          style={checked ? undefined : { color }}
        />
      </button>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setEditing(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setEditing(true);
        }}
        className="min-w-0 flex-1 cursor-pointer"
      >
        <p
          className={`wrap-break-word text-[14px] leading-5.5 ${
            checked ? "text-[#202020]/40 line-through" : ""
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="line-clamp-1 text-[12px] text-[#202020]/60">
            {task.description}
          </p>
        )}
        {due && (
          <p
            className={`mt-0.5 flex items-center gap-1 text-[12px] ${DUE_TONE_CLASS[due.tone]}`}
          >
            <CalendarIcon width={14} height={14} />
            {due.label}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
        <IconButton label="Edit task" onClick={() => setEditing(true)}>
          <EditIcon width={18} height={18} />
        </IconButton>
        <IconButton
          label="Delete task"
          onClick={() => void deleteTask(task.id)}
        >
          <TrashIcon width={18} height={18} />
        </IconButton>
      </div>
    </li>
  );
}
