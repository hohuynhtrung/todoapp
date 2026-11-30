import { usePopover } from "@/hooks/usePopover";
import { useProjects } from "@/contexts/projects-context";
import { projectColorHex } from "@/utils/project-colors";
import { CheckIcon, ChevronDownIcon, HashIcon, InboxIcon } from "../icons";

type Props = {
  value: string | null;
  onChange: (projectId: string | null) => void;
};

export default function ProjectPicker({ value, onChange }: Props) {
  const { projects } = useProjects();
  const { open, setOpen, ref, toggle } = usePopover();
  const current = value ? projects.find((p) => p.id === value) : undefined;

  const pick = (id: string | null) => {
    onChange(id);
    setOpen(false);
  };

  const row =
    "flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05]";

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-7 max-w-[180px] items-center gap-1.5 rounded-md px-2 text-[13px] text-[#202020]/70 hover:bg-[#202020]/[0.06]"
      >
        {current ? (
          <HashIcon
            width={16}
            height={16}
            style={{ color: projectColorHex(current.color) }}
          />
        ) : (
          <InboxIcon width={16} height={16} />
        )}
        <span className="truncate">{current ? current.name : "Inbox"}</span>
        <ChevronDownIcon width={12} height={12} className="shrink-0" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Project"
          className="absolute left-0 top-full z-30 mt-1 max-h-64 w-56 overflow-y-auto rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
        >
          <li role="option" aria-selected={!current}>
            <button type="button" onClick={() => pick(null)} className={row}>
              <InboxIcon width={18} height={18} />
              <span className="flex-1">Inbox</span>
              {!current && (
                <CheckIcon
                  width={16}
                  height={16}
                  className="text-[#202020]/60"
                />
              )}
            </button>
          </li>
          {projects.map((p) => (
            <li key={p.id} role="option" aria-selected={p.id === current?.id}>
              <button type="button" onClick={() => pick(p.id)} className={row}>
                <HashIcon
                  width={18}
                  height={18}
                  style={{ color: projectColorHex(p.color) }}
                />
                <span className="flex-1 truncate">{p.name}</span>
                {p.id === current?.id && (
                  <CheckIcon
                    width={16}
                    height={16}
                    className="text-[#202020]/60"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
