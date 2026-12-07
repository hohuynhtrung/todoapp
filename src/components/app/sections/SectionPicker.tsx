import { useSections } from "@/contexts/sections-context";
import { usePopover } from "@/hooks/usePopover";
import { CheckIcon, ChevronDownIcon } from "../icons";

type Props = {
  projectId: string;
  value: string | null;
  onChange: (sectionId: string | null) => void;
};

export default function SectionPicker({ projectId, value, onChange }: Props) {
  const { sections } = useSections();
  const { open, setOpen, ref, toggle } = usePopover();

  const options = sections.filter((s) => s.projectId === projectId);
  if (options.length === 0) return null;

  const current = options.find((s) => s.id === value);
  const pick = (id: string | null) => {
    onChange(id);
    setOpen(false);
  };
  const row =
    "flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05]";
  const check = (
    <CheckIcon width={16} height={16} className="text-[#202020]/60" />
  );

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-7 max-w-40 items-center gap-1.5 rounded-md px-2 text-[13px] text-[#202020]/70 hover:bg-[#202020]/6"
      >
        <span className="truncate">
          {current ? current.name : "No section"}
        </span>
        <ChevronDownIcon width={12} height={12} className="shrink-0" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Section"
          className="absolute left-0 top-full z-30 mt-1 max-h-64 w-56 overflow-y-auto rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
        >
          <li role="option" aria-selected={!current}>
            <button type="button" onClick={() => pick(null)} className={row}>
              <span className="flex-1">No section</span>
              {!current && check}
            </button>
          </li>
          {options.map((s) => (
            <li key={s.id} role="option" aria-selected={s.id === current?.id}>
              <button type="button" onClick={() => pick(s.id)} className={row}>
                <span className="flex-1 truncate">{s.name}</span>
                {s.id === current?.id && check}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
