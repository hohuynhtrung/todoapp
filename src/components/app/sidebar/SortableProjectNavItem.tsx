import { useDndContext } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { dragStyle } from "../dnd/drag";
import ProjectNavItem from "./ProjectNavItem";
import type { Project } from "@/types/project";

type Props = { project: Project; count: number };

export default function SortableProjectNavItem({ project, count }: Props) {
  const { active } = useDndContext();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id: project.id,
    data: { type: "project", area: "sidebar" },
  });

  // Chỉ sáng lên khi thứ đang rê vào là một task (kéo project đổi thứ tự thì không sáng)
  const taskIsOver = isOver && active?.data.current?.type === "task";

  return (
    <ProjectNavItem
      project={project}
      count={count}
      dropActive={taskIsOver}
      drag={{
        setNodeRef,
        setActivatorNodeRef,
        attributes,
        listeners,
        style: dragStyle(transform, transition, isDragging),
        isDragging,
        sortable: true,
      }}
    />
  );
}
