import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { projectsApi } from "@/api/projects.api";
import ConfirmDialog from "@/components/app/ConfirmDialog";
import ProjectDialog from "@/components/app/projects/ProjectDialog";
import { useTasks } from "./tasks-context";
import { useToast } from "./toast-context";
import {
  ProjectsContext,
  type ProjectsContextValue,
  type ProjectsStatus,
} from "./projects-context";
import type { Project, ProjectInput } from "@/types/project";

type DialogState =
  | { type: "add" }
  | { type: "edit"; project: Project }
  | { type: "delete"; project: Project }
  | null;

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const { tasks, removeLocalByProject } = useTasks();
  const navigate = useNavigate();
  const currentProject = useMatch("/app/project/:projectId");

  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<ProjectsStatus>("loading");
  const [dialog, setDialog] = useState<DialogState>(null);

  useEffect(() => {
    let active = true;
    projectsApi
      .list()
      .then(({ projects }) => {
        if (active) {
          setProjects(projects);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { projects } = await projectsApi.list();
      setProjects(projects);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  const closeDialog = useCallback(() => setDialog(null), []);

  const addProject = async (input: ProjectInput) => {
    const { project } = await projectsApi.create(input);
    setProjects((prev) => [...prev, project]);
    return project;
  };

  // Cập nhật lạc quan: lỗi thì hoàn lại bản cũ rồi ném lỗi cho hộp thoại hiển thị
  const updateProject = async (id: string, patch: Partial<ProjectInput>) => {
    const previous = projects.find((p) => p.id === id);
    if (!previous) return;
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    );
    try {
      const { project } = await projectsApi.update(id, patch);
      setProjects((prev) => prev.map((p) => (p.id === id ? project : p)));
    } catch (err) {
      setProjects((prev) => prev.map((p) => (p.id === id ? previous : p)));
      throw err;
    }
  };

  const deleteProject = async (id: string) => {
    await projectsApi.remove(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    removeLocalByProject(id);
    if (currentProject?.params.projectId === id)
      navigate("/app/inbox", { replace: true });
    show("Project deleted");
  };

  const reorderProjects = useCallback(
    async (orderedIds: string[]) => {
      const snapshot = projects;
      const byId = new Map(projects.map((p) => [p.id, p]));
      const reordered = orderedIds
        .map((id, i) => {
          const p = byId.get(id);
          return p ? { ...p, position: i + 1 } : undefined;
        })
        .filter((p): p is Project => p !== undefined);
      const rest = projects.filter((p) => !orderedIds.includes(p.id));

      setProjects([...reordered, ...rest]);
      try {
        await projectsApi.reorder(orderedIds);
      } catch {
        setProjects(snapshot);
        show("Couldn’t save the new order. Please try again.", {
          tone: "error",
        });
      }
    },
    [projects, show],
  );

  const openAddProject = useCallback(() => setDialog({ type: "add" }), []);
  const openEditProject = useCallback(
    (project: Project) => setDialog({ type: "edit", project }),
    [],
  );
  const openDeleteProject = useCallback(
    (project: Project) => setDialog({ type: "delete", project }),
    [],
  );

  const value = useMemo<ProjectsContextValue>(
    () => ({
      projects,
      status,
      reload,
      openAddProject,
      openEditProject,
      openDeleteProject,
      reorderProjects,
    }),
    [
      projects,
      status,
      reload,
      openAddProject,
      openEditProject,
      openDeleteProject,
      reorderProjects,
    ],
  );

  const deleting = dialog?.type === "delete" ? dialog.project : null;
  const deletingTaskCount = deleting
    ? tasks.filter((t) => t.projectId === deleting.id).length
    : 0;

  return (
    <ProjectsContext.Provider value={value}>
      {children}

      {dialog?.type === "add" && (
        <ProjectDialog
          title="Add project"
          submitLabel="Add"
          onClose={closeDialog}
          onSubmit={async (values) => {
            const project = await addProject(values);
            closeDialog();
            navigate(`/app/project/${project.id}`); // mở luôn project vừa tạo
          }}
        />
      )}

      {dialog?.type === "edit" && (
        <ProjectDialog
          key={dialog.project.id}
          title="Edit project"
          submitLabel="Save"
          initial={{ name: dialog.project.name, color: dialog.project.color }}
          onClose={closeDialog}
          onSubmit={async (values) => {
            await updateProject(dialog.project.id, values);
            closeDialog();
          }}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete project?"
          confirmLabel="Delete"
          onClose={closeDialog}
          onConfirm={async () => {
            await deleteProject(deleting.id);
            closeDialog();
          }}
        >
          Are you sure you want to delete{" "}
          <strong className="text-[#202020]">{deleting.name}</strong>?
          {deletingTaskCount > 0 &&
            ` This will also delete ${deletingTaskCount} ${deletingTaskCount === 1 ? "task" : "tasks"} in it.`}{" "}
          This can’t be undone.
        </ConfirmDialog>
      )}
    </ProjectsContext.Provider>
  );
}
