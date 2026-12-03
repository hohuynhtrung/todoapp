import { usePopover } from "@/hooks/usePopover";
import IconButton from "../IconButton";
import { EditIcon, MoreIcon, TrashIcon } from "../icons";

type Props = { noun: string; onEdit: () => void; onDelete: () => void };

export default function EntityMenu({ noun, onEdit, onDelete }: Props) {
  const { open, setOpen, ref, toggle } = usePopover();
  const item =
    "flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[14px] hover:bg-[#202020]/[0.06]";

  return (
    <div ref={ref} className="relative">
      <IconButton
        label={`${noun} actions`}
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <MoreIcon width={18} height={18} />
      </IconButton>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-1 w-48 rounded-lg border border-[#202020]/10 bg-white p-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className={item}
          >
            <EditIcon width={18} height={18} />
            Edit {noun}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className={`${item} text-[#c4302b]`}
          >
            <TrashIcon width={18} height={18} />
            Delete {noun}
          </button>
        </div>
      )}
    </div>
  );
}
