import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useTasks } from "@/contexts/tasks-context";
import SortableTaskItem from "./SortableTaskItem";
import type { Task } from "@/types/task";

type Props = { tasks: Task[]; showProject?: boolean };

// Danh sách task kéo thả được. `tasks` phải là TOÀN BỘ task của một ngăn (Inbox hoặc một project)
export default function SortableTaskList({
  tasks,
  showProject = false,
}: Props) {
  const { reorderTasks } = useTasks();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const ids = tasks.map((t) => t.id);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = ids.indexOf(String(active.id));
    const to = ids.indexOf(String(over.id));
    if (from < 0 || to < 0) return;
    void reorderTasks(arrayMove(ids, from, to));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ul>
          {tasks.map((task) => (
            <SortableTaskItem
              key={task.id}
              task={task}
              showProject={showProject}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
