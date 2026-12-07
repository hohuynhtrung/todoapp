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
import { useSections } from "@/contexts/sections-context";
import { useTasks } from "@/contexts/tasks-context";
import { useToast } from "@/contexts/toast-context";
import { describeDue, todayISO } from "@/utils/date";
import {
  ProjectDragPreview,
  SectionDragPreview,
  TaskDragPreview,
} from "./DragPreviews";
import type { Task } from "@/types/task";

type ActiveDrag = { kind: "task" | "project" | "section"; id: string } | null;

type Props = { sidebarCollapsed: boolean; children: ReactNode };

export default function AppDndProvider({ sidebarCollapsed, children }: Props) {
  const { tasks, reorderTasks, updateTask, siblingsOf } = useTasks();
  const { projects, reorderProjects } = useProjects();
  const { sections, reorderSections } = useSections();
  const { show } = useToast();
  const [active, setActive] = useState<ActiveDrag>(null);

  // updateTask được tạo lại mỗi khi danh sách task đổi; dùng ref để nút Undo luôn gọi bản mới nhất
  const updateTaskRef = useRef(updateTask);
  useEffect(() => {
    updateTaskRef.current = updateTask;
  });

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
      const kind = args.active.data.current?.type;

      // Kéo section: chỉ so với các section khác (bỏ qua task và sidebar)
      if (kind === "section") {
        return closestCenter({
          ...scoped,
          droppableContainers: containers.filter(
            (c) => c.data.current?.type === "section",
          ),
        });
      }

      // 1) Mục nào đang nằm dưới con trỏ thì thả vào mục đó
      const within = pointerWithin(scoped);
      if (within.length > 0) return within;

      // 2) Không có mục nào dưới con trỏ: chỉ dùng "gần nhất" để đổi thứ tự trong cùng loại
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
    if ((task.projectId ?? null) === targetProjectId) return;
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
    if (task.dueDate === date) return;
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

  // Thả task vào một section (hoặc vùng "chưa thuộc section"): task gốc nằm cuối danh sách đó
  const moveTaskToSection = (
    task: Task,
    sectionId: string | null,
    projectId: string | null,
  ) => {
    if (task.parentId) {
      show("Sub-tasks stay in the same section as their parent.", {
        tone: "error",
      });
      return;
    }
    if (task.projectId !== projectId || task.sectionId === sectionId) return;
    const targetIds = tasks
      .filter(
        (t) =>
          !t.parentId && t.projectId === projectId && t.sectionId === sectionId,
      )
      .map((t) => t.id);
    void reorderTasks([...targetIds, task.id], { parentId: null, sectionId });
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    const kind = active.data.current?.type;
    if (kind === "task" || kind === "project" || kind === "section") {
      setActive({ kind, id: String(active.id) });
    }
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

      // Thả lên sidebar, khối ngày hoặc section
      if (overKind === "project") return void moveTask(task, overId);
      if (overKind === "inbox") return void moveTask(task, null);
      if (overKind === "date") {
        const date = over.data.current?.date as string | undefined;
        if (date) void scheduleTask(task, date);
        return;
      }
      if (overKind === "section" || overKind === "unsectioned") {
        const sectionId = overKind === "section" ? overId : null;
        moveTaskToSection(
          task,
          sectionId,
          (over.data.current?.projectId as string) ?? null,
        );
        return;
      }

      // Thả lên một task khác
      if (overKind === "task" && activeId !== overId) {
        const overTask = tasks.find((t) => t.id === overId);
        if (!overTask) return;

        // Cùng nhóm anh em (cùng task cha và section): đổi thứ tự
        const ids = siblingsOf(task).map((t) => t.id);
        const from = ids.indexOf(activeId);
        const to = ids.indexOf(overId);
        if (from >= 0 && to >= 0) {
          void reorderTasks(arrayMove(ids, from, to));
          return;
        }

        // Task gốc thả lên task gốc của section khác (cùng project): chuyển vào section đó, đúng vị trí
        if (
          !task.parentId &&
          !overTask.parentId &&
          task.projectId === overTask.projectId &&
          task.sectionId !== overTask.sectionId
        ) {
          const targetIds = siblingsOf(overTask).map((t) => t.id);
          targetIds.splice(targetIds.indexOf(overId), 0, activeId);
          void reorderTasks(targetIds, {
            parentId: null,
            sectionId: overTask.sectionId,
          });
        }
      }
      return;
    }

    if (kind === "project" && overKind === "project" && activeId !== overId) {
      const ids = projects.map((p) => p.id);
      const from = ids.indexOf(activeId);
      const to = ids.indexOf(overId);
      if (from >= 0 && to >= 0) void reorderProjects(arrayMove(ids, from, to));
      return;
    }

    if (kind === "section" && overKind === "section" && activeId !== overId) {
      const projectId = active.data.current?.projectId as string | undefined;
      if (!projectId || over.data.current?.projectId !== projectId) return;
      const ids = sections
        .filter((s) => s.projectId === projectId)
        .map((s) => s.id);
      const from = ids.indexOf(activeId);
      const to = ids.indexOf(overId);
      if (from >= 0 && to >= 0)
        void reorderSections(projectId, arrayMove(ids, from, to));
    }
  };

  const activeTask =
    active?.kind === "task" ? tasks.find((t) => t.id === active.id) : undefined;
  const activeProject =
    active?.kind === "project"
      ? projects.find((p) => p.id === active.id)
      : undefined;
  const activeSection =
    active?.kind === "section"
      ? sections.find((s) => s.id === active.id)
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
        ) : activeSection ? (
          <SectionDragPreview section={activeSection} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
