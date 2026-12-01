import { useProjects } from "@/contexts/projects-context";
import { usePopover } from "@/hooks/usePopover";
import { projectColorHex } from "@/utils/project-colors";
import { CheckIcon, ChevronDownIcon, HashIcon, InboxIcon } from "../icons";

type Props = { value: string; onChange: (value: string) => void }; // "all" | "inbox" | id project

export default function CompletedFilter({ value, onChange }: Props) {
  const { projects } = useProjects();
  const { open, setOpen, ref, toggle } = usePopover();

  const current = projects.find((p) => p.id === value);
  const label =
    value === "inbox" ? "Inbox" : current ? current.name : "All projects";

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
  };

  const row =
    "flex h-9 w-full items-center gap-2.5 px-3 text-left text-[14px] hover:bg-[#202020]/[0.05]";
  const check = (
    <CheckIcon width={16} height={16} className="text-[#202020]/60" />
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-8 max-w-50 items-center gap-1.5 rounded-md px-2 text-[14px] font-medium text-[#202020]/70 hover:bg-[#202020]/[0.07] hover:text-[#202020]"
      >
        <span className="truncate">{label}</span>
        <ChevronDownIcon className="shrink-0" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Filter by project"
          className="absolute right-0 top-full z-30 mt-1 max-h-72 w-60 overflow-y-auto rounded-lg border border-[#202020]/10 bg-white py-1 shadow-lg"
        >
          <li role="option" aria-selected={value === "all"}>
            <button type="button" onClick={() => pick("all")} className={row}>
              <span className="flex-1">All projects</span>
              {value === "all" && check}
            </button>
          </li>
          <li role="option" aria-selected={value === "inbox"}>
            <button type="button" onClick={() => pick("inbox")} className={row}>
              <InboxIcon width={18} height={18} />
              <span className="flex-1">Inbox</span>
              {value === "inbox" && check}
            </button>
          </li>
          {projects.map((p) => (
            <li key={p.id} role="option" aria-selected={p.id === value}>
              <button type="button" onClick={() => pick(p.id)} className={row}>
                <HashIcon
                  width={18}
                  height={18}
                  style={{ color: projectColorHex(p.color) }}
                />
                <span className="flex-1 truncate">{p.name}</span>
                {p.id === value && check}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
