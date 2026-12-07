import { Navigate, useParams } from "react-router-dom";
import { SortableContext } from "@dnd-kit/sortable";
import PageTopBar, { DisplayButton } from "@/components/app/PageTopBar";
import { ownItemsOnlyStrategy } from "@/components/app/dnd/strategy";
import { HashIcon, PlusIcon } from "@/components/app/icons";
import ProjectMenu from "@/components/app/projects/ProjectMenu";
import AddSectionRow from "@/components/app/sections/AddSectionRow";
import SectionBlock from "@/components/app/sections/SectionBlock";
import UnsectionedZone from "@/components/app/sections/UnsectionedZone";
import TasksGate from "@/components/app/tasks/TasksGate";
import { useProjects } from "@/contexts/projects-context";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useSections } from "@/contexts/sections-context";
import { useTasks } from "@/contexts/tasks-context";
import { projectColorHex } from "@/utils/project-colors";

export default function ProjectPage() {
  const { projectId } = useParams();
  const {
    projects,
    status: projectsStatus,
    reload: reloadProjects,
  } = useProjects();
  const { tasks, status: tasksStatus, reload: reloadTasks } = useTasks();
  const { sections: allSections } = useSections();
  const { open: openQuickAdd } = useQuickAdd();

  const project = projects.find((p) => p.id === projectId);
  const sections = allSections.filter((s) => s.projectId === projectId);
  const projectTasks = tasks.filter((t) => t.projectId === projectId);
  // Chỉ task gốc được liệt kê ở đây; task con hiện lồng bên trong task cha
  const roots = projectTasks.filter((t) => !t.parentId);
  const unsectioned = roots.filter(
    (t) => !t.sectionId || !sections.some((s) => s.id === t.sectionId),
  );

  // Project không tồn tại (đã bị xóa, hoặc gõ sai đường dẫn) thì về Inbox
  if (projectsStatus === "ready" && !project)
    return <Navigate to="/app/inbox" replace />;

  const status = projectsStatus === "ready" ? tasksStatus : projectsStatus;
  const retry = projectsStatus === "error" ? reloadProjects : reloadTasks;
  const isEmpty = projectTasks.length === 0 && sections.length === 0;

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

      <div className="mx-auto w-full max-w-200 flex-1 px-6 pb-16">
        <header className="mt-2 flex items-center gap-3">
          {project && (
            <HashIcon
              width={24}
              height={24}
              style={{ color: projectColorHex(project.color) }}
            />
          )}
          <h1 className="min-w-0 wrap-break-word text-[26px] font-bold leading-tight">
            {project?.name}
          </h1>
        </header>

        <TasksGate status={status} onRetry={retry}>
          {project && isEmpty && (
            <div className="mt-24 flex flex-col items-center text-center">
              <h2 className="text-base font-semibold">No tasks yet</h2>
              <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
                Add tasks to{" "}
                <strong className="text-[#202020]">{project.name}</strong> to
                start tracking this project.
              </p>
              <button
                type="button"
                onClick={() => openQuickAdd({ projectId: project.id })}
                className="mt-4 flex h-9 items-center gap-2 rounded-md bg-[#d1372a] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#b82e22]"
              >
                <PlusIcon width={18} height={18} />
                Add task
              </button>
              <div className="mt-6 w-full max-w-sm">
                <AddSectionRow projectId={project.id} />
              </div>
            </div>
          )}

          {project && !isEmpty && (
            <div className="mt-4">
              <UnsectionedZone projectId={project.id} tasks={unsectioned} />

              <SortableContext
                items={sections.map((s) => s.id)}
                strategy={ownItemsOnlyStrategy}
              >
                {sections.map((s) => (
                  <SectionBlock
                    key={s.id}
                    section={s}
                    tasks={roots.filter((t) => t.sectionId === s.id)}
                    count={
                      projectTasks.filter((t) => t.sectionId === s.id).length
                    }
                  />
                ))}
              </SortableContext>

              <AddSectionRow projectId={project.id} />
            </div>
          )}
        </TasksGate>
      </div>
    </div>
  );
}
