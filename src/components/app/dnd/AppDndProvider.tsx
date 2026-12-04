import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  pointerWithin,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useProjects } from "@/contexts/projects-context";
import { useTasks } from "@/contexts/tasks-context";
import { useToast } from "@/contexts/toast-context";
import { ProjectDragPreview, TaskDragPreview } from "./DragPreviews";
import type { Task } from "@/types/task";

type ActiveDrag = { kind: "task" | "project"; id: string } | null;

type Props = { sidebarCollapsed: boolean; children: ReactNode };

export default function AppDndProvider({ sidebarCollapsed, children }: Props) {
  const { tasks, reorderTasks, updateTask } = useTasks();
  const { projects, reorderProjects } = useProjects();
  const { show } = useToast();
  const [active, setActive] = useState<ActiveDrag>(null);

  // updateTask được tạo lại mỗi khi danh sách task đổi; dùng ref để nút Undo luôn gọi bản mới nhất
  const updateTaskRef = useRef(updateTask);
  useEffect(() => {
    updateTaskRef.current = updateTask;
  });

  // Chuột: kéo sau 5px (để bấm vẫn hoạt động); cảm ứng: nhấn giữ 250ms (để vẫn cuộn được); bàn phím
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Ưu tiên mục mà con trỏ đang nằm trong; không có thì lấy mục gần nhất.
  // Sidebar thu gọn thì bỏ qua các mục của sidebar (chúng bị ẩn nhưng vẫn còn trong DOM).
  const collisionDetection = useCallback<CollisionDetection>(
    (args) => {
      const droppableContainers = sidebarCollapsed
        ? args.droppableContainers.filter((c) => {
            const kind = c.data.current?.type;
            return kind !== "project" && kind !== "inbox";
          })
        : args.droppableContainers;
      const scoped = { ...args, droppableContainers };
      const within = pointerWithin(scoped);
      return within.length > 0 ? within : closestCenter(scoped);
    },
    [sidebarCollapsed],
  );

  const moveTask = async (task: Task, targetProjectId: string | null) => {
    if ((task.projectId ?? null) === targetProjectId) return; // thả vào chính project hiện tại
    const previousProjectId = task.projectId;
    const targetName = targetProjectId
      ? (projects.find((p) => p.id === targetProjectId)?.name ?? "project")
      : "Inbox";

    try {
      await updateTask(task.id, { projectId: targetProjectId });
    } catch {
      show("Couldn’t move the task. Please try again.", { tone: "error" });
      return;
    }

    show(`Task moved to ${targetName}`, {
      actionLabel: "Undo",
      onAction: () => {
        updateTaskRef
          .current(task.id, { projectId: previousProjectId })
          .catch(() => {
            show("Couldn’t undo the move.", { tone: "error" });
          });
      },
    });
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    const kind = active.data.current?.type;
    if (kind === "task" || kind === "project")
      setActive({ kind, id: String(active.id) });
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActive(null);
    if (!over) return;

    const kind = active.data.current?.type;
    const overKind = over.data.current?.type;
    const activeId = String(active.id);
    const overId = String(over.id);

    if (kind === "task") {
      const task = tasks.find((t) => t.id === activeId);
      if (!task) return;

      // Thả lên sidebar: chuyển project
      if (overKind === "project") {
        void moveTask(task, overId);
        return;
      }
      if (overKind === "inbox") {
        void moveTask(task, null);
        return;
      }

      // Thả lên task khác: đổi thứ tự trong cùng danh sách (Inbox hoặc cùng một project)
      if (overKind === "task" && activeId !== overId) {
        const ids = tasks
          .filter((t) => t.projectId === task.projectId)
          .map((t) => t.id);
        const from = ids.indexOf(activeId);
        const to = ids.indexOf(overId);
        if (from >= 0 && to >= 0) void reorderTasks(arrayMove(ids, from, to));
      }
      return;
    }

    if (kind === "project" && overKind === "project" && activeId !== overId) {
      const ids = projects.map((p) => p.id);
      const from = ids.indexOf(activeId);
      const to = ids.indexOf(overId);
      if (from >= 0 && to >= 0) void reorderProjects(arrayMove(ids, from, to));
    }
  };

  const activeTask =
    active?.kind === "task" ? tasks.find((t) => t.id === active.id) : undefined;
  const activeProject =
    active?.kind === "project"
      ? projects.find((p) => p.id === active.id)
      : undefined;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActive(null)}
    >
      {children}

      {/* Thẻ nổi theo con trỏ, không bị cắt bởi thanh cuộn của sidebar hay trang */}
      <DragOverlay>
        {activeTask ? (
          <TaskDragPreview task={activeTask} />
        ) : activeProject ? (
          <ProjectDragPreview project={activeProject} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
