import type { ReactNode } from "react";
import { useDndContext, useDroppable } from "@dnd-kit/core";

type Props = { id: string; date: string; children: ReactNode };

// Bọc một mục ở sidebar (Today, Upcoming): thả task vào thì đặt hạn của task thành `date`
export default function DateDropTarget({ id, date, children }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: { type: "date", date, area: "sidebar" },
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
