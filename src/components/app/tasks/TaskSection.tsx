import type { ReactNode } from "react";

type Props = { title?: string; action?: ReactNode; children: ReactNode };

export default function TaskSection({ title, action, children }: Props) {
  return (
    <section className="mt-5">
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-[#202020]/8 pb-1.5">
          <h2 className="text-[14px] font-bold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
