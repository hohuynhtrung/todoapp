import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { sectionsApi } from "@/api/sections.api";
import { useProjects } from "./projects-context";
import {
  SectionsContext,
  type SectionsContextValue,
  type SectionsStatus,
} from "./sections-context";
import { useTasks } from "./tasks-context";
import { useToast } from "./toast-context";
import type { Section } from "@/types/section";

export function SectionsProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const { projects } = useProjects();
  const { removeLocalBySection } = useTasks();
  const [all, setAll] = useState<Section[]>([]);
  const [status, setStatus] = useState<SectionsStatus>("loading");

  useEffect(() => {
    let active = true;
    sectionsApi
      .list()
      .then(({ sections }) => {
        if (active) {
          setAll(sections);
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
      const { sections } = await sectionsApi.list();
      setAll(sections);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  // Section của project đã bị xóa thì bỏ đi
  const sections = useMemo(() => {
    const projectIds = new Set(projects.map((p) => p.id));
    return all
      .filter((s) => projectIds.has(s.projectId))
      .sort(
        (a, b) =>
          a.position - b.position || a.createdAt.localeCompare(b.createdAt),
      );
  }, [all, projects]);

  const createSection = useCallback(async (projectId: string, name: string) => {
    const { section } = await sectionsApi.create({ projectId, name });
    setAll((prev) => [...prev, section]);
    return section;
  }, []);

  const renameSection = async (id: string, name: string) => {
    const previous = all.find((s) => s.id === id);
    if (!previous) return;
    setAll((prev) => prev.map((s) => (s.id === id ? { ...s, name } : s)));
    try {
      const { section } = await sectionsApi.update(id, { name });
      setAll((prev) => prev.map((s) => (s.id === id ? section : s)));
    } catch (err) {
      setAll((prev) => prev.map((s) => (s.id === id ? previous : s)));
      throw err;
    }
  };

  const deleteSection = async (id: string) => {
    await sectionsApi.remove(id);
    setAll((prev) => prev.filter((s) => s.id !== id));
    removeLocalBySection(id);
    show("Section deleted");
  };

  const reorderSections = async (projectId: string, orderedIds: string[]) => {
    const snapshot = all;
    setAll((prev) =>
      prev.map((s) => {
        const index = orderedIds.indexOf(s.id);
        return index >= 0 ? { ...s, position: index + 1 } : s;
      }),
    );
    try {
      await sectionsApi.reorder(projectId, orderedIds);
    } catch {
      setAll(snapshot);
      show("Couldn’t save the new order. Please try again.", { tone: "error" });
    }
  };

  const value = useMemo<SectionsContextValue>(
    () => ({
      sections,
      status,
      reload,
      createSection,
      renameSection,
      deleteSection,
      reorderSections,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sections, status, reload, createSection],
  );

  return (
    <SectionsContext.Provider value={value}>
      {children}
    </SectionsContext.Provider>
  );
}
