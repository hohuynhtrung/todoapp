import { PlusIcon } from "../icons";

export default function AddTaskRow() {
  return (
    <button
      type="button"
      className="group mt-6 flex h-9 items-center gap-3 rounded-md px-1 text-[14px] text-[#202020]/55 transition-colors hover:text-[#c4302b]"
    >
      <PlusIcon width={20} height={20} className="text-[#dc4c3e]" />
      Add task
    </button>
  );
}
