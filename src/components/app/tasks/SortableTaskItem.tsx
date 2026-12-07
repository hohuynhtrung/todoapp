import { useSortable } from "@dnd-kit/sortable";
import { useTasks } from "@/contexts/tasks-context";
import { dragStyle } from "../dnd/drag";
import TaskItem from "./TaskItem";
import type { Task } from "@/types/task";

type Props = { task: Task; showProject?: boolean; depth: number };

export default function SortableTaskItem({
  task,
  showProject = false,
  depth,
}: Props) {
  const { childrenByParent } = useTasks();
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
      tree={{ children: childrenByParent.get(task.id) ?? [], depth }}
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
