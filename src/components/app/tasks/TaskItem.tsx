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
  HashIcon,
  InboxIcon,
  TagIcon,
  TrashIcon,
} from "../icons";
import TaskForm from "./TaskForm";
import { priorityColor } from "./priority";
import type { Label } from "@/types/label";
import type { Task } from "@/types/task";

type Props = { task: Task; showProject?: boolean };

export default function TaskItem({ task, showProject = false }: Props) {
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
      <li className="border-b border-[#202020]/[0.08] py-2">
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
    <li className="group flex items-start gap-2.5 border-b border-[#202020]/[0.08] py-2">
      <button
        type="button"
        onClick={handleComplete}
        aria-label={`Complete task: ${task.title}`}
        className="group/check mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors"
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
          className={`break-words text-[14px] leading-[22px] ${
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
        <span className="hidden max-w-[150px] shrink-0 items-center gap-1 self-end pb-0.5 text-[12px] text-[#202020]/55 sm:flex">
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
