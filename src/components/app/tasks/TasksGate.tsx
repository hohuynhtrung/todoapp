import type { ReactNode } from "react";
import type { TasksStatus } from "@/contexts/tasks-context";

type Props = { status: TasksStatus; onRetry: () => void; children: ReactNode };

export default function TasksGate({ status, onRetry, children }: Props) {
  if (status === "loading") {
    return (
      <p className="mt-10 text-center text-[14px] text-[#202020]/60">
        Loading tasks...
      </p>
    );
  }
  if (status === "error") {
    return (
      <div className="mt-10 text-center text-[14px]">
        <p className="text-[#202020]/65">Couldn’t load your tasks.</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-[#c4302b] underline"
        >
          Try again
        </button>
      </div>
    );
  }
  return <>{children}</>;
}
