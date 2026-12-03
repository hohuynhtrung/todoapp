import { useSortable } from "@dnd-kit/sortable";
import { dragStyle } from "../dnd/drag";
import ProjectNavItem from "./ProjectNavItem";
import type { Project } from "@/types/project";

type Props = { project: Project; count: number };

export default function SortableProjectNavItem({ project, count }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.id });

  return (
    <ProjectNavItem
      project={project}
      count={count}
      drag={{
        setNodeRef,
        setActivatorNodeRef,
        attributes,
        listeners,
        style: dragStyle(transform, transition, isDragging),
        isDragging,
      }}
    />
  );
}
