import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import TodayEmptyState from "@/components/app/today/TodayEmptyState";
import AddTaskInline from "@/components/app/tasks/AddTaskInline";
import TaskList from "@/components/app/tasks/TaskList";
import TaskSection from "@/components/app/tasks/TaskSection";
import TasksGate from "@/components/app/tasks/TasksGate";
import { CheckCircleIcon, HelpIcon, TodayIcon } from "@/components/app/icons";
import { useAuth } from "@/hooks/useAuth";
import { useTasks } from "@/contexts/tasks-context";
import { sectionTitle, todayISO } from "@/utils/date";
import { overdueTasks, tasksDueOn } from "@/utils/task-selectors";

export default function TodayPage() {
  const { user } = useAuth();
  const { tasks, status, reload, rescheduleTasks } = useTasks();

  const today = todayISO();
  const overdue = overdueTasks(tasks, today);
  const dueToday = tasksDueOn(tasks, today);
  const total = overdue.length + dueToday.length;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <DisplayButton />
      </PageTopBar>

      <div className="mx-auto w-full max-w-200 flex-1 px-6">
        <header className="mt-2">
          <div className="flex items-center gap-3">
            <TodayIcon
              day={new Date().getDate()}
              width={24}
              height={24}
              className="text-[#dc4c3e]"
            />
            <h1 className="text-[26px] font-bold leading-none">Today</h1>
          </div>
          {total > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#202020]/60">
              <CheckCircleIcon width={16} height={16} />
              {total} {total === 1 ? "task" : "tasks"}
            </p>
          )}
        </header>

        <TasksGate status={status} onRetry={reload}>
          {total > 0 ? (
            <>
              {overdue.length > 0 && (
                <TaskSection
                  title="Overdue"
                  action={
                    <button
                      type="button"
                      onClick={() => void rescheduleTasks(overdue, today)}
                      className="text-[13px] text-[#c4302b] hover:underline"
                    >
                      Reschedule
                    </button>
                  }
                >
                  <TaskList tasks={overdue} showProject />
                </TaskSection>
              )}

              <TaskSection
                title={
                  overdue.length > 0 ? sectionTitle(today, today) : undefined
                }
              >
                <TaskList tasks={overdue} showProject />
                <AddTaskInline defaultDueDate={today} />
              </TaskSection>
            </>
          ) : (
            <>
              <div className="mt-5">
                <AddTaskInline defaultDueDate={today} />
              </div>
              <TodayEmptyState name={user?.name} />
            </>
          )}
        </TasksGate>
      </div>

      <footer className="pb-8 pt-10 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[14px] text-[#c4302b] underline underline-offset-2 hover:text-[#a02620]"
        >
          <HelpIcon width={20} height={20} />
          Adjust your schedule
        </a>
      </footer>
    </div>
  );
}
