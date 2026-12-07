import { useDndContext, useDroppable } from "@dnd-kit/core";
import AddTaskInline from "../tasks/AddTaskInline";
import SortableTaskList from "../tasks/SortableTaskList";
import type { Task } from "@/types/task";

type Props = { projectId: string; tasks: Task[] };

export default function UnsectionedZone({ projectId, tasks }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: `unsectioned-${projectId}`,
    data: { type: "unsectioned", projectId },
  });
  const { active } = useDndContext();
  const highlight = isOver && active?.data.current?.type === "task";

  return (
    <div
      ref={setNodeRef}
      className={`min-h-4 rounded-lg transition-shadow ${
        highlight ? "bg-[#ffefe5]/70 ring-2 ring-[#dc4c3e]/30" : ""
      }`}
    >
      <SortableTaskList tasks={tasks} />
      <AddTaskInline defaultProjectId={projectId} />
    </div>
  );
}
