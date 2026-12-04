import { projectColorHex } from "@/utils/project-colors";
import { HashIcon } from "../icons";
import { priorityColor } from "../tasks/priority";
import type { Project } from "@/types/project";
import type { Task } from "@/types/task";

export function TaskDragPreview({ task }: { task: Task }) {
  const color = priorityColor(task.priority);
  return (
    <div className="flex w-[min(360px,80vw)] cursor-grabbing items-center gap-2.5 rounded-lg bg-white px-3 py-2.5 text-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] ring-1 ring-[#202020]/10">
      <span
        className="h-[18px] w-[18px] shrink-0 rounded-full border-[1.5px]"
        style={{ borderColor: color, background: `${color}1f` }}
      />
      <span className="truncate">{task.title}</span>
    </div>
  );
}

export function ProjectDragPreview({ project }: { project: Project }) {
  return (
    <div className="flex w-[240px] cursor-grabbing items-center gap-2.5 rounded-lg bg-white px-2 py-1.5 text-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] ring-1 ring-[#202020]/10">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        <HashIcon
          width={18}
          height={18}
          style={{ color: projectColorHex(project.color) }}
        />
      </span>
      <span className="truncate">{project.name}</span>
    </div>
  );
}
