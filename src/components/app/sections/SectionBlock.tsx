import { useState } from "react";
import { useDndContext } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { useSections } from "@/contexts/sections-context";
import ConfirmDialog from "../ConfirmDialog";
import { dragStyle } from "../dnd/drag";
import { ChevronDownIcon, GripIcon } from "../icons";
import EntityMenu from "../organize/EntityMenu";
import AddTaskInline from "../tasks/AddTaskInline";
import SortableTaskList from "../tasks/SortableTaskList";
import SectionNameForm from "./SectionNameForm";
import type { Section } from "@/types/section";
import type { Task } from "@/types/task";

type Props = {
  section: Section;
  tasks: Task[]; // task gốc của section này
  count: number; // tổng số task (kể cả task con) trong section
};

export default function SectionBlock({ section, tasks, count }: Props) {
  const { renameSection, deleteSection } = useSections();
  const { active } = useDndContext();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id: section.id,
    data: {
      type: "section",
      projectId: section.projectId,
      sectionId: section.id,
    },
  });
  const [collapsed, setCollapsed] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const taskIsOver = isOver && active?.data.current?.type === "task";

  return (
    <section
      ref={setNodeRef}
      style={dragStyle(transform, transition, isDragging)}
      className={`mt-8 rounded-lg transition-shadow ${isDragging ? "opacity-40" : ""} ${
        taskIsOver ? "bg-[#ffefe5]/70 ring-2 ring-[#dc4c3e]/30" : ""
      }`}
    >
      <header className="group/section relative flex items-center gap-1 border-b border-[#202020]/10 pb-1.5">
        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          aria-label={`Reorder section: ${section.name}`}
          title="Drag to reorder"
          className="absolute -left-5 top-1 flex h-5 w-4 cursor-grab touch-none items-center justify-center text-[#202020]/35 opacity-0 hover:text-[#202020]/70 focus-visible:opacity-100 group-hover/section:opacity-100 [@media(hover:none)]:opacity-60"
        >
          <GripIcon width={14} height={14} />
        </button>

        {renaming ? (
          <SectionNameForm
            initialName={section.name}
            submitLabel="Save"
            onCancel={() => setRenaming(false)}
            onSubmit={async (name) => {
              await renameSection(section.id, name);
              setRenaming(false);
            }}
          />
        ) : (
          <>
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-expanded={!collapsed}
              className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
            >
              <ChevronDownIcon
                className={`shrink-0 text-[#202020]/60 transition-transform ${collapsed ? "-rotate-90" : ""}`}
              />
              <h2 className="truncate text-[15px] font-bold">{section.name}</h2>
              <span className="shrink-0 text-[13px] text-[#202020]/50">
                {count}
              </span>
            </button>
            <div className="opacity-0 focus-within:opacity-100 group-hover/section:opacity-100">
              <EntityMenu
                noun="section"
                onEdit={() => setRenaming(true)}
                onDelete={() => setConfirmDelete(true)}
              />
            </div>
          </>
        )}
      </header>

      {!collapsed && (
        <div>
          <SortableTaskList tasks={tasks} />
          <AddTaskInline
            defaultProjectId={section.projectId}
            defaultSectionId={section.id}
          />
        </div>
      )}

      {confirmDelete && (
        <ConfirmDialog
          title="Delete section?"
          confirmLabel="Delete"
          onClose={() => setConfirmDelete(false)}
          onConfirm={async () => {
            await deleteSection(section.id);
            setConfirmDelete(false);
          }}
        >
          Are you sure you want to delete{" "}
          <strong className="text-[#202020]">{section.name}</strong>?
          {count > 0 &&
            ` This will also delete ${count} ${count === 1 ? "task" : "tasks"} in it.`}{" "}
          This can’t be undone.
        </ConfirmDialog>
      )}
    </section>
  );
}
