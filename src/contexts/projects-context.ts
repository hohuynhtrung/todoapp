import { createContext, useContext } from "react";
import type { Project } from "@/types/project";

export type ProjectsStatus = "loading" | "ready" | "error";

export type ProjectsContextValue = {
  projects: Project[];
  status: ProjectsStatus;
  reload: () => Promise<void>;
  // Mở các hộp thoại (hộp thoại được hiển thị bởi ProjectsProvider)
  openAddProject: () => void;
  openEditProject: (project: Project) => void;
  openDeleteProject: (project: Project) => void;
  reorderProjects: (orderedIds: string[]) => Promise<void>;
};

export const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx)
    throw new Error("useProjects must be used inside <ProjectsProvider>");
  return ctx;
}
