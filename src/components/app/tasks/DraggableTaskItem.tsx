import { useDraggable } from "@dnd-kit/core";
import TaskItem from "./TaskItem";
import type { Task } from "@/types/task";

type Props = { task: Task; showProject?: boolean };

export default function DraggableTaskItem({
  task,
  showProject = false,
}: Props) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } =
    useDraggable({
      id: task.id,
      data: { type: "task" },
    });

  return (
    <TaskItem
      task={task}
      showProject={showProject}
      drag={{
        setNodeRef,
        setActivatorNodeRef,
        attributes,
        listeners,
        style: {},
        isDragging,
        sortable: false,
      }}
    />
  );
}
