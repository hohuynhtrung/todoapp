import { useMemo, useState } from "react";
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import IconButton from "../IconButton";
import { ChevronDownIcon, PlusIcon } from "../icons";
import SortableProjectNavItem from "./SortableProjectNavItem";

export default function MyProjects() {
  const { projects, openAddProject, reorderProjects } = useProjects();
  const { tasks } = useTasks();
  const [expanded, setExpanded] = useState(true);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 6 },
    }),
  );

  // Số task chưa hoàn thành của từng project
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of tasks) {
      if (t.projectId) map.set(t.projectId, (map.get(t.projectId) ?? 0) + 1);
    }
    return map;
  }, [tasks]);

  const ids = projects.map((p) => p.id);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = ids.indexOf(String(active.id));
    const to = ids.indexOf(String(over.id));
    if (from < 0 || to < 0) return;
    void reorderProjects(arrayMove(ids, from, to));
  };

  return (
    <section>
      <div className="group/header flex items-center justify-between pr-1">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex flex-1 items-center gap-1 px-3 pb-1 pt-6 text-left text-[14px] font-semibold text-[#202020]/60 hover:text-[#202020]"
        >
          My Projects
          <ChevronDownIcon
            className={`transition-transform ${expanded ? "" : "-rotate-90"}`}
          />
        </button>
        <IconButton
          label="Add project"
          onClick={openAddProject}
          className={`mt-5 focus-visible:opacity-100 group-hover/header:opacity-100 ${
            projects.length === 0 ? "opacity-100" : "opacity-0"
          }`}
        >
          <PlusIcon width={18} height={18} />
        </IconButton>
      </div>

      {expanded && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={ids} strategy={verticalListSortingStrategy}>
            <ul className="space-y-0.5">
              {projects.map((p) => (
                <SortableProjectNavItem
                  key={p.id}
                  project={p}
                  count={counts.get(p.id) ?? 0}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
}
