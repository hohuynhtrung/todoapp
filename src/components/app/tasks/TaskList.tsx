import DraggableTaskItem from "./DraggableTaskItem";
import type { Task } from "@/types/task";

type Props = { tasks: Task[]; showProject?: boolean };

export default function TaskList({ tasks, showProject = false }: Props) {
  return (
    <ul>
      {tasks.map((task) => (
        <DraggableTaskItem
          key={task.id}
          task={task}
          showProject={showProject}
        />
      ))}
    </ul>
  );
}
