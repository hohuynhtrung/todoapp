import { useState } from "react";
import { useLabels } from "@/contexts/labels-context";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import { DUE_TONE_CLASS, describeDue, todayISO } from "@/utils/date";
import { projectColorHex } from "@/utils/project-colors";
import IconButton from "../IconButton";
import {
  CalendarIcon,
  CheckIcon,
  EditIcon,
  GripIcon,
  HashIcon,
  InboxIcon,
  TagIcon,
  TrashIcon,
} from "../icons";
import type { DragBindings } from "../dnd/drag";
import TaskForm from "./TaskForm";
import { priorityColor } from "./priority";
import type { Label } from "@/types/label";
import type { Task } from "@/types/task";

type Props = { task: Task; showProject?: boolean; drag?: DragBindings };

export default function TaskItem({ task, showProject = false, drag }: Props) {
  const { updateTask, completeTask, deleteTask } = useTasks();
  const { projects } = useProjects();
  const { labels } = useLabels();
  const [editing, setEditing] = useState(false);
  const [checked, setChecked] = useState(false);

  const due = task.dueDate ? describeDue(task.dueDate, todayISO()) : null;
  const color = priorityColor(task.priority);
  const project = task.projectId
    ? projects.find((p) => p.id === task.projectId)
    : undefined;
  const taskLabels = task.labelIds
    .map((id) => labels.find((l) => l.id === id))
    .filter((l): l is Label => Boolean(l));

  if (editing) {
    return (
      <li
        ref={drag?.setNodeRef}
        style={drag?.style}
        className="border-b border-[#202020]/8 py-2"
      >
        <TaskForm
          initial={{
            title: task.title,
            description: task.description,
            dueDate: task.dueDate,
            priority: task.priority,
            projectId: task.projectId,
            labelIds: task.labelIds,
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

  const handleComplete = () => {
    setChecked(true);
    window.setTimeout(() => void completeTask(task.id), 250);
  };

  return (
    <li
      ref={drag?.setNodeRef}
      style={drag?.style}
      className={`group relative flex items-start gap-2.5 border-b border-[#202020]/8 py-2 ${
        drag?.isDragging ? "opacity-40" : ""
      }`}
    >
      {drag && (
        <button
          type="button"
          ref={drag.setActivatorNodeRef}
          {...drag.attributes}
          {...drag.listeners}
          aria-label={
            drag.sortable
              ? `Reorder or move task: ${task.title}`
              : `Move task: ${task.title}`
          }
          title={
            drag.sortable
              ? "Drag to reorder, or drop on a project to move"
              : "Drag onto a project to move"
          }
          className="absolute -left-5 top-2.5 flex h-5 w-4 cursor-grab touch-none items-center justify-center text-[#202020]/35 opacity-0 hover:text-[#202020]/70 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-60"
        >
          <GripIcon width={14} height={14} />
        </button>
      )}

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
        {(due || taskLabels.length > 0) && (
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px]">
            {due && (
              <span
                className={`flex items-center gap-1 ${DUE_TONE_CLASS[due.tone]}`}
              >
                <CalendarIcon width={14} height={14} />
                {due.label}
              </span>
            )}
            {taskLabels.map((l) => (
              <span
                key={l.id}
                className="flex items-center gap-1 text-[#202020]/60"
              >
                <TagIcon
                  width={13}
                  height={13}
                  style={{ color: projectColorHex(l.color) }}
                />
                {l.name}
              </span>
            ))}
          </div>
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

      {showProject && (
        <span className="hidden max-w-37.5 shrink-0 items-center gap-1 self-end pb-0.5 text-[12px] text-[#202020]/55 sm:flex">
          <span className="truncate">{project ? project.name : "Inbox"}</span>
          {project ? (
            <HashIcon
              width={14}
              height={14}
              style={{ color: projectColorHex(project.color) }}
            />
          ) : (
            <InboxIcon width={14} height={14} />
          )}
        </span>
      )}
    </li>
  );
}
