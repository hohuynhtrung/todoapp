import { useProjects } from "@/contexts/projects-context";
import { formatActivityTime } from "@/utils/date";
import { projectColorHex } from "@/utils/project-colors";
import { HashIcon, InboxIcon } from "../icons";
import type { ActivityAction, ActivityEvent } from "@/types/activity";

const VERBS: Record<ActivityAction, string> = {
  added: "You added",
  completed: "You completed",
  uncompleted: "You uncompleted",
  deleted: "You deleted",
};

// Huy hiệu nhỏ ở góc avatar: màu nền + nét vẽ biểu tượng (khung 10x10)
const BADGES: Record<ActivityAction, { bg: string; path: string }> = {
  completed: { bg: "#058527", path: "M2 5.200l2 2L8 3" },
  uncompleted: { bg: "#808080", path: "M2.500 2.500l5 5M7.500 2.500l-5 5" },
  added: { bg: "#058527", path: "M5 2v6M2 5h6" },
  deleted: { bg: "#db4035", path: "M2 5h6" },
};

function Glyph({ path, size = 8 }: { path: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

type Props = { event: ActivityEvent; initial: string; now: number };

export default function ActivityRow({ event, initial, now }: Props) {
  const { projects } = useProjects();
  const liveProject = event.projectId
    ? projects.find((p) => p.id === event.projectId)
    : undefined;
  const projectName =
    liveProject?.name ?? event.projectName ?? "Deleted project";
  const badge = BADGES[event.action];

  const isCompleted = event.action === "completed";
  const isDeleted = event.action === "deleted";

  return (
    <li className="flex items-center gap-3 border-b border-[#202020]/8 py-3">
      {/* Avatar + huy hiệu hành động */}
      <div className="relative h-7 w-7 shrink-0">
        <span className="flex h-full w-full items-center justify-center rounded-full bg-[#6a9f2f] text-[13px] font-semibold text-white">
          {initial}
        </span>
        <span
          className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-2 ring-white"
          style={{ background: badge.bg }}
        >
          <Glyph path={badge.path} />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-2 text-[14px]">
        <span className="shrink-0">{VERBS[event.action]}</span>

        {/* Chip tên task */}
        <span className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-[#202020]/10 bg-white px-2.5 py-1">
          {isCompleted ? (
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#202020]/25">
              <Glyph path="M2 5.200l2 2L8 3" />
            </span>
          ) : (
            <span
              className={`h-4 w-4 shrink-0 rounded-full border-[1.5px] ${
                isDeleted ? "border-[#202020]/20" : "border-[#202020]/45"
              }`}
            />
          )}
          <span
            className={`truncate ${
              isCompleted
                ? "text-[#202020]/55 line-through"
                : isDeleted
                  ? "text-[#202020]/45"
                  : ""
            }`}
          >
            {event.taskTitle}
          </span>
        </span>
      </div>

      {/* Project và thời gian */}
      <div className="hidden shrink-0 items-center gap-3 text-[13px] sm:flex">
        <span className="flex items-center gap-1.5 text-[#202020]/65">
          <span className="max-w-35 truncate">
            {event.projectId ? projectName : "Inbox"}
          </span>
          {event.projectId ? (
            <HashIcon
              width={14}
              height={14}
              style={{
                color: liveProject
                  ? projectColorHex(liveProject.color)
                  : "#808080",
              }}
            />
          ) : (
            <InboxIcon width={14} height={14} />
          )}
        </span>
        <span className="text-[#202020]/45">
          {formatActivityTime(event.occurredAt, now)}
        </span>
      </div>
    </li>
  );
}
