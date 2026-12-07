import { SortableContext } from "@dnd-kit/sortable";
import { ownItemsOnlyStrategy } from "../dnd/strategy";
import SortableTaskItem from "./SortableTaskItem";
import type { Task } from "@/types/task";

type Props = {
  tasks: Task[]; // một nhóm anh em
  showProject?: boolean;
  depth?: number; // 0 = task gốc
};

export default function SortableTaskList({
  tasks,
  showProject = false,
  depth = 0,
}: Props) {
  return (
    <SortableContext
      items={tasks.map((t) => t.id)}
      strategy={ownItemsOnlyStrategy}
    >
      <ul>
        {tasks.map((task) => (
          <SortableTaskItem
            key={task.id}
            task={task}
            showProject={showProject}
            depth={depth}
          />
        ))}
      </ul>
    </SortableContext>
  );
}
