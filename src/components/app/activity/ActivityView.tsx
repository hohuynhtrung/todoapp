import { useMemo, useState } from "react";
import PageTopBar from "@/components/app/PageTopBar";
import CommandIcon from "@/components/app/command-menu/CommandIcon";
import { ChevronDownIcon, DownloadIcon } from "@/components/app/icons";
import TasksGate from "@/components/app/tasks/TasksGate";
import { activityApi } from "@/api/activity.api";
import { getErrorMessage } from "@/api/errors";
import { useProjects } from "@/contexts/projects-context";
import { useToast } from "@/contexts/toast-context";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useAuth } from "@/hooks/useAuth";
import { ACTION_LABELS, dateRange, groupByDay } from "@/utils/activity";
import { activityDayTitle, todayISO } from "@/utils/date";
import { exportActivityCsv } from "@/utils/export-activity";
import ActivityFiltersBar from "./ActivityFiltersBar";
import ActivityRow from "./ActivityRow";
import OptionMenu from "./OptionMenu";
import { ACTION_OPTIONS, labelOf } from "./options";
import type { ActivityFilters } from "@/types/activity";

type Props = {
  filters: ActivityFilters;
  onChange: (patch: Partial<ActivityFilters>) => void;
};

const TITLE_OPTIONS = ACTION_OPTIONS.map((o) =>
  o.value === "all" ? { ...o, label: "All" } : o,
);

export default function ActivityView({ filters, onChange }: Props) {
  const { user } = useAuth();
  const { projects } = useProjects();
  const { show } = useToast();
  const [now] = useState(() => Date.now()); // mốc thời gian để tính "x hours ago"
  const [exporting, setExporting] = useState(false);
  const today = todayISO();

  // Toàn bộ bộ lọc do server xử lý
  const range = dateRange(filters.date, today);
  const query = {
    projectId: filters.project,
    action: filters.action,
    from: range.from,
    to: range.to,
  };
  const feed = useActivityFeed(query);

  const groups = useMemo(() => groupByDay(feed.events), [feed.events]);
  const initial = user?.name.trim().charAt(0).toUpperCase() || "?";

  const handleExport = async () => {
    setExporting(true);
    try {
      const all = await activityApi.listAll(query);
      exportActivityCsv(
        all.map((e) => ({
          date: e.occurredAt,
          action: ACTION_LABELS[e.action],
          task: e.taskTitle,
          project: e.projectId
            ? (projects.find((p) => p.id === e.projectId)?.name ??
              e.projectName ??
              "")
            : "Inbox",
        })),
      );
    } catch (err) {
      show(getErrorMessage(err), { tone: "error" });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={exporting || feed.events.length === 0}
          className="flex h-8 items-center gap-2 rounded-md px-2 text-[14px] font-medium text-[#202020]/70 hover:bg-[#202020]/[0.07] hover:text-[#202020] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <DownloadIcon />
          {exporting ? "Exporting..." : "Export"}
        </button>
      </PageTopBar>

      <div className="mx-auto w-full max-w-220 flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          <CommandIcon
            name="reporting"
            size={26}
            className="shrink-0 text-[#dc4c3e]"
          />
          <h1 className="sr-only">Reporting</h1>
          <OptionMenu
            label="Report type"
            value={filters.action}
            options={TITLE_OPTIONS}
            onChange={(action) => onChange({ action })}
            menuClassName="w-52"
            triggerClassName="-ml-1 flex items-center gap-2 rounded-md px-1 text-left hover:bg-[#202020]/[0.05]"
            trigger={
              <>
                <span className="text-[26px] font-bold leading-tight">
                  Reporting: {labelOf(TITLE_OPTIONS, filters.action)}
                </span>
                <ChevronDownIcon className="text-[#202020]/60" />
              </>
            }
          />
        </header>

        <ActivityFiltersBar filters={filters} onChange={onChange} />

        <TasksGate status={feed.status} onRetry={feed.reload}>
          {groups.length === 0 ? (
            <div className="mt-24 flex flex-col items-center text-center">
              <CommandIcon
                name="reporting"
                size={48}
                className="text-[#202020]/25"
              />
              <h2 className="mt-4 text-base font-semibold">
                No activity found
              </h2>
              <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
                Your activity will show up here. Try changing the filters if you
                expected more.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-8 space-y-10">
                {groups.map(([day, list]) => (
                  <section key={day}>
                    <h2 className="border-b border-[#202020]/10 pb-2 text-[15px]">
                      <span className="font-bold">
                        {activityDayTitle(day, today)}
                      </span>
                      <span className="ml-2 text-[#202020]/50">
                        {list.length}
                      </span>
                    </h2>
                    <ul>
                      {list.map((event) => (
                        <ActivityRow
                          key={event.id}
                          event={event}
                          initial={initial}
                          now={now}
                        />
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              {feed.nextCursor && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => void feed.loadMore()}
                    disabled={feed.loadingMore}
                    className="rounded-md bg-[#202020]/6 px-4 py-2 text-[14px] font-medium hover:bg-[#202020]/10 disabled:opacity-60"
                  >
                    {feed.loadingMore ? "Loading..." : "Load more"}
                  </button>
                </div>
              )}
            </>
          )}
        </TasksGate>
      </div>
    </div>
  );
}
