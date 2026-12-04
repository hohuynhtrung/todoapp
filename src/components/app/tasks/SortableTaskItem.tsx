import { useSortable } from "@dnd-kit/sortable";
import { dragStyle } from "../dnd/drag";
import TaskItem from "./TaskItem";
import type { Task } from "@/types/task";

type Props = { task: Task; showProject?: boolean };

export default function SortableTaskItem({ task, showProject = false }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: "task" } });

  return (
    <TaskItem
      task={task}
      showProject={showProject}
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
