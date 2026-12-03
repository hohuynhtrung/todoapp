import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import CommandIcon from "./CommandIcon";
import Shortcut from "./Shortcut";
import {
  buildCommandGroups,
  type Command,
  type CommandGroup,
} from "./commands";
import { useRecentViews, type RecentId } from "./useRecentViews";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useProjects } from "@/contexts/projects-context";
import { useFilters } from "@/contexts/filters-context";
import { useLabels } from "@/contexts/labels-context";

type Props = { open: boolean; onClose: () => void; toggleSidebar: () => void };

function filterGroups(groups: CommandGroup[], query: string): CommandGroup[] {
  const q = query.trim().toLowerCase();
  if (!q) return groups.filter((g) => g.commands.length > 0);
  return groups
    .filter((g) => g.id !== "recent") // đang tìm kiếm thì ẩn mục "Recently viewed"
    .map((g) => ({
      ...g,
      commands: g.commands.filter((c) => c.label.toLowerCase().includes(q)),
    }))
    .filter((g) => g.commands.length > 0);
}

// In đậm phần chữ khớp với từ khóa
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim().toLowerCase();
  const i = q ? text.toLowerCase().indexOf(q) : -1;
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-transparent font-semibold text-inherit">
        {text.slice(i, i + q.length)}
      </mark>
      {text.slice(i + q.length)}
    </>
  );
}

type DialogProps = {
  recent: RecentId[];
  onClose: () => void;
  toggleSidebar: () => void;
};

function CommandDialog({ recent, onClose, toggleSidebar }: DialogProps) {
  const navigate = useNavigate();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const { open: openQuickAdd } = useQuickAdd();
  const { projects, openAddProject } = useProjects();
  const { labels } = useLabels();
  const { filters } = useFilters();

  const groups = useMemo(
    () =>
      buildCommandGroups({
        navigate,
        toggleSidebar,
        openQuickAdd,
        openAddProject,
        projects,
        labels,
        filters,
        recent,
      }),
    [
      navigate,
      toggleSidebar,
      openQuickAdd,
      openAddProject,
      projects,
      labels,
      filters,
      recent,
    ],
  );
  const visibleGroups = useMemo(
    () => filterGroups(groups, query),
    [groups, query],
  );
  const flat = useMemo(
    () => visibleGroups.flatMap((g) => g.commands),
    [visibleGroups],
  );
  const indexOf = useMemo(() => new Map(flat.map((c, i) => [c.id, i])), [flat]);

  const optionId = (cmd: Command) => `${listId}-${cmd.id}`;
  const activeCommand = activeIndex >= 0 ? flat[activeIndex] : undefined;

  // Mở modal: focus vào ô nhập; đóng modal: trả focus về chỗ cũ
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  // Nhấn Esc để đóng
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Dùng phím mũi tên thì tự cuộn tới dòng đang chọn
  useEffect(() => {
    if (activeCommand) {
      document
        .getElementById(optionId(activeCommand))
        ?.scrollIntoView({ block: "nearest" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCommand]);

  const run = (cmd: Command) => {
    onClose();
    cmd.run?.();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setActiveIndex(value.trim() ? 0 : -1); // đang gõ thì tự chọn kết quả đầu tiên
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (flat.length ? (i + 1) % flat.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) =>
        flat.length ? (i <= 0 ? flat.length - 1 : i - 1) : -1,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeCommand) run(activeCommand);
    }
  };

  return (
    // Lớp phủ toàn màn hình: bấm vào vùng này (ngoài modal) thì đóng
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[16vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search or type a command"
        className="flex max-h-[min(560px,72vh)] w-full max-w-180 flex-col overflow-hidden rounded-xl bg-white shadow-[0_12px_48px_rgba(0,0,0,0.18),0_0_0_1px_rgba(0,0,0,0.04)]"
      >
        {/* Ô tìm kiếm */}
        <div className="flex h-13.75 shrink-0 items-center gap-3 border-b border-[#202020]/8 px-4">
          <CommandIcon
            name="search"
            size={22}
            className="shrink-0 text-[#202020]"
          />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              activeCommand ? optionId(activeCommand) : undefined
            }
            aria-label="Search or type a command…"
            placeholder="Search or type a command…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 bg-transparent text-[18px] text-[#202020] outline-none placeholder:text-[#202020]/40"
          />
          <Shortcut keys={["Ctrl", "K"]} />
        </div>

        {/* Danh sách lệnh (preventDefault để bấm vào danh sách không làm mất focus của ô nhập) */}
        <div
          id={listId}
          role="listbox"
          aria-label="Search results"
          onMouseDown={(e) => e.preventDefault()}
          className="flex-1 overflow-y-auto py-1"
        >
          {visibleGroups.map((group, gi) => (
            <div
              key={group.id}
              role="group"
              aria-label={group.label}
              className={gi > 0 ? "mt-1 border-t border-[#202020]/8 pt-1" : ""}
            >
              {group.label && (
                <div className="px-5 pb-1 pt-3 text-[13px] text-[#202020]/60">
                  {group.label}
                </div>
              )}
              {group.commands.map((cmd) => {
                const active = indexOf.get(cmd.id) === activeIndex;
                return (
                  <div
                    key={cmd.id}
                    id={optionId(cmd)}
                    role="option"
                    aria-selected={active}
                    onClick={() => run(cmd)}
                    onMouseMove={() => {
                      if (!active) setActiveIndex(indexOf.get(cmd.id) ?? -1);
                    }}
                    className={`mx-2 flex h-11.5 cursor-pointer items-center gap-3 rounded-lg px-3 text-[14px] text-[#202020] ${
                      active ? "bg-[#202020]/6" : ""
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#202020]/70">
                      <CommandIcon name={cmd.icon} />
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      <Highlight text={cmd.label} query={query} />
                    </span>
                    {cmd.shortcut && <Shortcut {...cmd.shortcut} />}
                  </div>
                );
              })}
            </div>
          ))}

          {flat.length === 0 && (
            <p className="px-5 py-10 text-center text-[14px] text-[#202020]/60">
              No results for “{query.trim()}”
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CommandMenu({ open, onClose, toggleSidebar }: Props) {
  const recent = useRecentViews(); // luôn chạy để ghi nhớ trang đã xem, kể cả khi modal đang đóng
  if (!open) return null;

  // Mỗi lần mở là một lần dựng mới nên ô nhập và vị trí chọn luôn được đặt lại từ đầu
  return createPortal(
    <CommandDialog
      recent={recent}
      onClose={onClose}
      toggleSidebar={toggleSidebar}
    />,
    document.body,
  );
}
