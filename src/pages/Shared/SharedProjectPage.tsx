import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getErrorMessage } from "@/api/errors";
import { shareApi, type SharedProject, type SharedTask } from "@/api/share.api";
import ReportDialog from "@/components/app/share/ReportDialog";

type Row = { task: SharedTask; depth: number };

// Xếp task cha trước, task con thụt vào dưới task cha
function orderTasks(tasks: SharedTask[]): Row[] {
  const byParent = new Map<string | null, SharedTask[]>();
  for (const t of tasks) {
    const list = byParent.get(t.parentId) ?? [];
    list.push(t);
    byParent.set(t.parentId, list);
  }
  const rows: Row[] = [];
  const walk = (parent: string | null, depth: number) => {
    for (const task of byParent.get(parent) ?? []) {
      rows.push({ task, depth });
      walk(task.id, depth + 1);
    }
  };
  walk(null, 0);
  return rows;
}

type ReportTarget = { taskId?: string; label: string };

export default function SharedProjectPage() {
  const { token = "" } = useParams();
  const [data, setData] = useState<SharedProject | null>(null);
  const [error, setError] = useState("");
  const [reporting, setReporting] = useState<ReportTarget | null>(null);

  useEffect(() => {
    shareApi
      .view(token)
      .then(setData)
      .catch((err) =>
        setError(
          getErrorMessage(
            err,
            "This link doesn’t exist or is no longer shared.",
          ),
        ),
      );
  }, [token]);

  const rows = useMemo(() => (data ? orderTasks(data.tasks) : []), [data]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-[20px] font-bold">Link not available</h1>
          <p className="mt-2 text-[14px] text-[#202020]/65">{error}</p>
        </div>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[14px] text-[#202020]/55">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-180 px-6 py-12">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="wrap-break-word text-[26px] font-bold leading-tight">
            {data.project.name}
          </h1>
          <p className="mt-1 text-[14px] text-[#202020]/60">
            Shared by {data.owner.name} · read-only
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReporting({ label: data.project.name })}
          className="shrink-0 rounded-md bg-[#202020]/6 px-3 py-1.5 text-[14px] font-medium hover:bg-[#202020]/10"
        >
          Report
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="mt-10 text-[14px] text-[#202020]/55">
          This project has no tasks.
        </p>
      ) : (
        <ul className="mt-6">
          {rows.map(({ task, depth }) => (
            <li
              key={task.id}
              style={{ paddingLeft: depth * 24 }}
              className="group flex items-start gap-3 border-b border-[#202020]/8 py-3"
            >
              <span
                aria-hidden="true"
                className={`mt-0.75 h-4.5 w-4.5 shrink-0 rounded-full border-[1.5px] ${
                  task.completed
                    ? "border-[#058527] bg-[#058527]"
                    : "border-[#202020]/35"
                }`}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`wrap-break-word text-[14px] leading-5.5 ${task.completed ? "text-[#202020]/45 line-through" : ""}`}
                >
                  {task.title}
                </p>
                {task.description && (
                  <p className="mt-0.5 whitespace-pre-wrap wrap-break-word text-[13px] text-[#202020]/65">
                    {task.description}
                  </p>
                )}
                {task.dueDate && (
                  <p className="mt-0.5 text-[12px] text-[#202020]/50">
                    Due {task.dueDate}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setReporting({ taskId: task.id, label: task.title })
                }
                className="shrink-0 text-[12px] text-[#202020]/45 opacity-0 hover:text-[#c4302b] focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
              >
                Report
              </button>
            </li>
          ))}
        </ul>
      )}

      {reporting && (
        <ReportDialog
          token={token}
          taskId={reporting.taskId}
          label={reporting.label}
          onClose={() => setReporting(null)}
        />
      )}
    </div>
  );
}
