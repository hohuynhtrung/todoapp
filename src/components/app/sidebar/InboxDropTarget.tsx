import type { ReactNode } from "react";
import { useDndContext, useDroppable } from "@dnd-kit/core";

// Bọc mục Inbox ở sidebar: nhận task được thả vào (chuyển task về Inbox)
export default function InboxDropTarget({ children }: { children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({
    id: "inbox-dropzone",
    data: { type: "inbox", area: "sidebar" },
  });
  const { active } = useDndContext();
  const highlight = isOver && active?.data.current?.type === "task";

  return (
    <li
      ref={setNodeRef}
      className={`rounded-lg transition-shadow ${
        highlight ? "bg-[#ffefe5] ring-2 ring-[#dc4c3e]/40" : ""
      }`}
    >
      {children}
    </li>
  );
}
