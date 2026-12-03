import { Navigate, useParams } from "react-router-dom";
import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import { HashIcon } from "@/components/app/icons";
import ProjectMenu from "@/components/app/projects/ProjectMenu";
import AddTaskInline from "@/components/app/tasks/AddTaskInline";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useProjects } from "@/contexts/projects-context";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useTasks } from "@/contexts/tasks-context";
import { PlusIcon } from "@/components/app/icons";
import { projectColorHex } from "@/utils/project-colors";
import SortableTaskList from "@/components/app/tasks/SortableTaskList";

export default function ProjectPage() {
  const { projectId } = useParams();
  const {
    projects,
    status: projectsStatus,
    reload: reloadProjects,
  } = useProjects();
  const { tasks, status: tasksStatus, reload: reloadTasks } = useTasks();
  const { open: openQuickAdd } = useQuickAdd();

  const project = projects.find((p) => p.id === projectId);
  const projectTasks = tasks.filter((t) => t.projectId === projectId);

  // Project không tồn tại (đã bị xóa, hoặc gõ sai đường dẫn) thì về Inbox
  if (projectsStatus === "ready" && !project)
    return <Navigate to="/app/inbox" replace />;

  const status = projectsStatus === "ready" ? tasksStatus : projectsStatus;
  const retry = projectsStatus === "error" ? reloadProjects : reloadTasks;

  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar>
        {project && (
          <>
            <DisplayButton />
            <ProjectMenu project={project} />
          </>
        )}
      </PageTopBar>

      <div className="mx-auto w-full max-w-[800px] flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          {project && (
            <HashIcon
              width={24}
              height={24}
              style={{ color: projectColorHex(project.color) }}
            />
          )}
          <h1 className="min-w-0 break-words text-[26px] font-bold leading-tight">
            {project?.name}
          </h1>
        </header>

        <TasksGate status={status} onRetry={retry}>
          {projectTasks.length > 0 ? (
            <div className="mt-4">
              <SortableTaskList tasks={projectTasks} />
              <AddTaskInline defaultProjectId={project?.id} />
            </div>
          ) : (
            <div className="mt-24 flex flex-col items-center text-center">
              <h2 className="text-base font-semibold">No tasks yet</h2>
              <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
                Add tasks to{" "}
                <strong className="text-[#202020]">{project?.name}</strong> to
                start tracking this project.
              </p>
              <button
                type="button"
                onClick={() => openQuickAdd({ projectId: project?.id ?? null })}
                className="mt-4 flex h-9 items-center gap-2 rounded-md bg-[#d1372a] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#b82e22]"
              >
                <PlusIcon width={18} height={18} />
                Add task
              </button>
            </div>
          )}
        </TasksGate>
      </div>
    </div>
  );
}
