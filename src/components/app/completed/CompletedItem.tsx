import { useProjects } from "@/contexts/projects-context";
import { formatTime } from "@/utils/date";
import { projectColorHex } from "@/utils/project-colors";
import IconButton from "../IconButton";
import { CheckIcon, HashIcon, InboxIcon, TrashIcon } from "../icons";
import { priorityColor } from "../tasks/priority";
import type { Task } from "@/types/task";

type Props = {
  task: Task;
  onReopen: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export default function CompletedItem({ task, onReopen, onDelete }: Props) {
  const { projects } = useProjects();
  const project = task.projectId
    ? projects.find((p) => p.id === task.projectId)
    : undefined;

  return (
    <li className="group flex items-start gap-2.5 border-b border-[#202020]/8 py-2.5">
      {/* Ô tròn đã tick: bấm để đánh dấu chưa hoàn thành */}
      <button
        type="button"
        onClick={() => onReopen(task)}
        aria-label={`Mark as incomplete: ${task.title}`}
        title="Mark as incomplete"
        className="mt-0.75 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-70"
        style={{ background: priorityColor(task.priority) }}
      >
        <CheckIcon width={12} height={12} className="text-white" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="wrap-break-word text-[14px] leading-5.5 text-[#202020]/65">
          {task.title}
        </p>
        {task.description && (
          <p className="line-clamp-1 text-[12px] text-[#202020]/50">
            {task.description}
          </p>
        )}
        {task.completedAt && (
          <p className="mt-0.5 text-[12px] text-[#202020]/50">
            Completed at {formatTime(task.completedAt)}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
        <IconButton label="Delete task" onClick={() => onDelete(task)}>
          <TrashIcon width={18} height={18} />
        </IconButton>
      </div>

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
    </li>
  );
}
