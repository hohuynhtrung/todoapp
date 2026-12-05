import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import AddTaskInline from "@/components/app/tasks/AddTaskInline";
import DaySection from "@/components/app/tasks/DaySection";
import TaskList from "@/components/app/tasks/TaskList";
import TaskSection from "@/components/app/tasks/TaskSection";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useTasks } from "@/contexts/tasks-context";
import { addDays, sectionTitle, todayISO } from "@/utils/date";
import { groupByDate, overdueTasks, tasksDueOn } from "@/utils/task-selectors";

export default function UpcomingPage() {
  const { tasks, status, reload, rescheduleTasks } = useTasks();

  const today = todayISO();
  const overdue = overdueTasks(tasks, today);
  const nextDays = Array.from({ length: 7 }, (_, i) => addDays(today, i)); // luôn hiện 7 ngày tới
  const later = groupByDate(
    tasks.filter((t) => t.dueDate !== null && t.dueDate > nextDays[6]),
  );

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        <DisplayButton />
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <h1 className="mt-2 text-[26px] font-bold leading-none">Upcoming</h1>

        <TasksGate status={status} onRetry={reload}>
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

          {nextDays.map((day) => (
            <DaySection key={day} date={day} title={sectionTitle(day, today)}>
              <TaskList tasks={tasksDueOn(tasks, day)} showProject />
              <AddTaskInline defaultDueDate={day} />
            </DaySection>
          ))}

          {later.map(([day, list]) => (
            <DaySection key={day} date={day} title={sectionTitle(day, today)}>
              <TaskList tasks={list} showProject />
              <AddTaskInline defaultDueDate={day} />
            </DaySection>
          ))}
        </TasksGate>
      </div>
    </div>
  );
}
