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
import { describeDue, todayISO } from "@/utils/date";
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

  const collisionDetection = useCallback<CollisionDetection>(
    (args) => {
      // Sidebar thu gọn: các mục của sidebar bị ẩn nhưng vẫn còn trong DOM nên phải loại ra
      const containers = sidebarCollapsed
        ? args.droppableContainers.filter(
            (c) => c.data.current?.area !== "sidebar",
          )
        : args.droppableContainers;
      const scoped = { ...args, droppableContainers: containers };

      // 1) Mục nào đang nằm dưới con trỏ thì thả vào mục đó
      const within = pointerWithin(scoped);
      if (within.length > 0) return within;

      // 2) Không có mục nào dưới con trỏ: chỉ dùng "gần nhất" để đổi thứ tự trong cùng loại
      //    (thả ở khoảng trống thì không được chuyển task vào project hay ngày nào cả)
      const kind = args.active.data.current?.type;
      return closestCenter({
        ...scoped,
        droppableContainers: containers.filter(
          (c) => c.data.current?.type === kind,
        ),
      });
    },
    [sidebarCollapsed],
  );

  // Chuyển task sang project khác (hoặc về Inbox)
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

  // Đặt ngày hạn cho task (thả lên Today, Upcoming hoặc một khối ngày)
  const scheduleTask = async (task: Task, date: string) => {
    if (task.dueDate === date) return; // đã đúng ngày đó
    const previousDate = task.dueDate;
    const label = describeDue(date, todayISO()).label;

    try {
      await updateTask(task.id, { dueDate: date });
    } catch {
      show("Couldn’t reschedule the task. Please try again.", {
        tone: "error",
      });
      return;
    }

    show(`Task scheduled for ${label}`, {
      actionLabel: "Undo",
      onAction: () => {
        updateTaskRef.current(task.id, { dueDate: previousDate }).catch(() => {
          show("Couldn’t undo the change.", { tone: "error" });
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

      // Thả lên sidebar hoặc một khối ngày: chuyển project / đặt ngày hạn
      if (overKind === "project") {
        void moveTask(task, overId);
        return;
      }
      if (overKind === "inbox") {
        void moveTask(task, null);
        return;
      }
      if (overKind === "date") {
        const date = over.data.current?.date as string | undefined;
        if (date) void scheduleTask(task, date);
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
