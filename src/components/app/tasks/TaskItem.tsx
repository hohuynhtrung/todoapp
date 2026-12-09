import { useState } from "react";
import { useLabels } from "@/contexts/labels-context";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import { DUE_TONE_CLASS, describeDue, todayISO } from "@/utils/date";
import { projectColorHex } from "@/utils/project-colors";
import { countDescendants } from "@/utils/task-tree";
import ConfirmDialog from "../ConfirmDialog";
import type { DragBindings } from "../dnd/drag";
import IconButton from "../IconButton";
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  EditIcon,
  GripIcon,
  HashIcon,
  InboxIcon,
  TagIcon,
  TrashIcon,
  RepeatIcon,
  BellIcon,
} from "../icons";
import SortableTaskList from "./SortableTaskList";
import TaskForm from "./TaskForm";
import TaskRowMenu from "./TaskRowMenu";
import { priorityColor } from "./priority";
import type { Label } from "@/types/label";
import type { Task } from "@/types/task";
import { capitalize } from "@/utils/recurrence-parser";

type Props = {
  task: Task;
  showProject?: boolean;
  drag?: DragBindings;
  // Có `tree` thì hiện cả cây task con (Inbox, trang project); không có thì chỉ hiện một dòng (Today, nhãn...)
  tree?: { children: Task[]; depth: number };
};

export default function TaskItem({
  task,
  showProject = false,
  drag,
  tree,
}: Props) {
  const {
    tasks,
    childrenByParent,
    addTask,
    updateTask,
    completeTask,
    deleteTask,
  } = useTasks();
  const { projects } = useProjects();
  const { labels } = useLabels();
  const [editing, setEditing] = useState(false);
  const [checked, setChecked] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [addingSub, setAddingSub] = useState(false);
  const [subFormKey, setSubFormKey] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const due = task.dueDate
    ? describeDue(task.dueDate, todayISO(), task.dueTime)
    : null;
  const color = priorityColor(task.priority);
  const project = task.projectId
    ? projects.find((p) => p.id === task.projectId)
    : undefined;
  const taskLabels = task.labelIds
    .map((id) => labels.find((l) => l.id === id))
    .filter((l): l is Label => Boolean(l));

  const children = tree?.children ?? [];
  const depth = tree?.depth ?? 0;
  const descendantCount = countDescendants(childrenByParent, task.id);
  // Ở danh sách phẳng (Today, nhãn...), cho biết đây là task con của task nào
  const parent =
    !tree && task.parentId
      ? tasks.find((t) => t.id === task.parentId)
      : undefined;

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
            dueTime: task.dueTime,
            reminders: task.reminders,
            priority: task.priority,
            projectId: task.projectId,
            sectionId: task.sectionId,
            labelIds: task.labelIds,
            recurrence: task.recurrence,
          }}
          lockProject={task.parentId !== null}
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
    window.setTimeout(() => {
      void completeTask(task.id).finally(() => setChecked(false));
    }, 250);
  };

  const handleDelete = () => {
    if (descendantCount > 0) setConfirmDelete(true);
    else void deleteTask(task.id);
  };

  return (
    <li
      ref={drag?.setNodeRef}
      style={drag?.style}
      className={drag?.isDragging ? "opacity-40" : ""}
    >
      {/* "group" nằm trên dòng này để rê chuột vào task con không làm hiện nút của task cha */}
      <div className="group relative flex items-start gap-2.5 border-b border-[#202020]/8 py-2">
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
                ? "Drag to reorder, or drop on a project or section"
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
          {parent && (
            <p className="truncate text-[11px] text-[#202020]/50">
              {parent.title} ›
            </p>
          )}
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
          {(due || taskLabels.length > 0 || children.length > 0) && (
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px]">
              {due && (
                <span
                  className={`flex items-center gap-1 ${DUE_TONE_CLASS[due.tone]}`}
                  title={
                    task.recurrence
                      ? capitalize(task.recurrence.text)
                      : undefined
                  }
                >
                  <CalendarIcon width={14} height={14} />
                  {due.label}
                  {task.recurrence && <RepeatIcon width={13} height={13} />}
                  {task.reminders.length > 0 && (
                    <span title="Has reminders">
                      <BellIcon
                        width={13}
                        height={13}
                        aria-label="Has reminders"
                      />
                    </span>
                  )}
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
              {children.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpanded((v) => !v);
                  }}
                  aria-expanded={expanded}
                  className="flex items-center gap-1 text-[#202020]/55 hover:text-[#202020]"
                >
                  <ChevronDownIcon
                    width={12}
                    height={12}
                    className={`transition-transform ${expanded ? "" : "-rotate-90"}`}
                  />
                  {children.length}{" "}
                  {children.length === 1 ? "sub-task" : "sub-tasks"}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <IconButton label="Edit task" onClick={() => setEditing(true)}>
            <EditIcon width={18} height={18} />
          </IconButton>
          <IconButton label="Delete task" onClick={handleDelete}>
            <TrashIcon width={18} height={18} />
          </IconButton>
          {tree && (
            <TaskRowMenu
              task={task}
              depth={depth}
              onAddSubtask={() => {
                setExpanded(true);
                setAddingSub(true);
              }}
            />
          )}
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
      </div>

      {addingSub && (
        <div className="py-2 pl-6">
          <TaskForm
            key={subFormKey}
            lockProject
            defaultProjectId={task.projectId}
            submitLabel="Add sub-task"
            onCancel={() => setAddingSub(false)}
            onSubmit={async (values) => {
              await addTask({ ...values, parentId: task.id });
              setSubFormKey((k) => k + 1); // giữ form mở để thêm tiếp
            }}
          />
        </div>
      )}

      {tree && children.length > 0 && expanded && (
        <div className="pl-6">
          <SortableTaskList tasks={children} depth={depth + 1} />
        </div>
      )}

      {confirmDelete && (
        <ConfirmDialog
          title="Delete task?"
          confirmLabel="Delete"
          onClose={() => setConfirmDelete(false)}
          onConfirm={async () => {
            await deleteTask(task.id);
            setConfirmDelete(false);
          }}
        >
          Are you sure you want to delete{" "}
          <strong className="text-[#202020]">{task.title}</strong>? This will
          also delete {descendantCount}{" "}
          {descendantCount === 1 ? "sub-task" : "sub-tasks"}.
        </ConfirmDialog>
      )}
    </li>
  );
}
