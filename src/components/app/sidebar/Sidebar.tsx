import { NavLink } from "react-router-dom";
import IconButton from "../IconButton";
import {
  BellIcon,
  ExternalLinkIcon,
  HelpIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  SidebarToggleIcon,
  TodayIcon,
  UpcomingIcon,
  WaveformIcon,
} from "../icons";
import MyProjects from "./MyProjects";
import { SidebarButton, SidebarLink } from "./SidebarNavItem";
import UserMenu from "./UserMenu";
import type { useResizableSidebar } from "@/hooks/useResizableSidebar";
import { useQuickAdd } from "@/contexts/quick-add-context";
import { useTasks } from "@/contexts/tasks-context";
import { addDays, todayISO } from "@/utils/date";
import MoreMenu from "@/components/app/sidebar/MoreMenu";
import Favorites from "./Favorites";
import InboxDropTarget from "./InboxDropTarget";
import DateDropTarget from "./DateDropTarget";
import { useNotifications } from "@/contexts/notifications-context";

type Props = {
  sidebar: ReturnType<typeof useResizableSidebar>;
  onOpenSearch: () => void;
};

const sectionTitle =
  "px-3 pb-1 pt-6 text-[14px] font-semibold text-[#202020]/60";

export default function Sidebar({ sidebar, onOpenSearch }: Props) {
  const { width, collapsed, isDragging, toggle, resizeHandleProps } = sidebar;
  const dayOfMonth = new Date().getDate();
  const { open: openQuickAdd } = useQuickAdd();
  const { tasks } = useTasks();
  const todayStr = todayISO();
  const todayCount = tasks.filter(
    (t) => t.dueDate !== null && t.dueDate <= todayStr,
  ).length;
  const inboxCount = tasks.filter((t) => !t.projectId).length;
  const { unreadCount } = useNotifications();

  return (
    <aside
      style={{ width: collapsed ? 0 : width }}
      className={`relative h-full shrink-0 overflow-hidden bg-[#fcfaf8] ${
        isDragging ? "" : "transition-[width] duration-200 ease-out"
      }`}
    >
      {/* Nội dung giữ chiều rộng cố định để không bị xếp lại chữ khi đang thu gọn */}
      <div
        style={{ width }}
        className={`flex h-full flex-col ${collapsed ? "invisible" : ""}`}
      >
        {/* Hàng trên cùng: avatar + chuông + nút thu gọn */}
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 px-3">
          <UserMenu />
          <div className="flex shrink-0 items-center gap-0.5">
            <NavLink
              to="/app/notifications"
              aria-label="Notifications"
              title="Notifications"
              className={({ isActive }) =>
                `flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                  isActive
                    ? "bg-[#ffefe5] text-[#c4302b]"
                    : "text-[#202020]/60 hover:bg-[#202020]/[0.07] hover:text-[#202020]"
                }`
              }
            >
              <BellIcon />
              {unreadCount > 0 && (
                <span className="absolute right-10.5 top-2.5 min-w-4 rounded-full bg-[#dc4c3e] px-1 text-center text-[10px] font-bold leading-4 text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </NavLink>
            <IconButton label="Close sidebar" onClick={toggle}>
              <SidebarToggleIcon />
            </IconButton>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {/* Add task + Ramble */}
          <div className="flex items-center justify-between gap-1">
            <button
              type="button"
              className="group flex h-8.5 flex-1 items-center gap-2.5 rounded-lg px-2 text-[14px] font-semibold text-[#c4302b] hover:bg-[#202020]/6"
              onClick={() => openQuickAdd()}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#dc4c3e] text-white">
                <PlusIcon width={16} height={16} />
              </span>
              Add task
            </button>
            <IconButton
              label="Ramble"
              className="text-[#dc4c3e] hover:text-[#dc4c3e]"
            >
              <WaveformIcon />
            </IconButton>
          </div>

          {/* Menu chính */}
          <ul className="mt-3 space-y-0.5">
            <li>
              <SidebarButton
                icon={<SearchIcon />}
                label="Search"
                onClick={onOpenSearch}
              />
            </li>
            <InboxDropTarget>
              <SidebarLink
                to="/app/inbox"
                icon={<InboxIcon />}
                label="Inbox"
                count={inboxCount}
              />
            </InboxDropTarget>
            <DateDropTarget id="sidebar-today" date={todayStr}>
              <SidebarLink
                to="/app/today"
                icon={<TodayIcon day={dayOfMonth} />}
                label="Today"
                count={todayCount}
              />
            </DateDropTarget>
            <DateDropTarget id="sidebar-upcoming" date={addDays(todayStr, 1)}>
              <SidebarLink
                to="/app/upcoming"
                icon={<UpcomingIcon />}
                label="Upcoming"
              />
            </DateDropTarget>
            <li>
              <MoreMenu />
            </li>
          </ul>

          <Favorites />
          <MyProjects />

          <h2 className={sectionTitle}>Apps</h2>
          <ul className="space-y-0.5">
            <li>
              <a
                href="#"
                className="flex h-8.5 items-center gap-2.5 rounded-lg px-2 text-[14px] hover:bg-[#202020]/6"
              >
                <span className="h-6 w-6 shrink-0 rounded-md bg-linear-to-br from-[#ff9a3c] to-[#e8590c]" />
                <span className="truncate">Todoist Automations</span>
                <span className="rounded bg-[#fdebcf] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#a05a00]">
                  BETA
                </span>
                <ExternalLinkIcon className="ml-auto shrink-0 text-[#202020]/50" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex h-8.5 items-center gap-2.5 rounded-lg px-2 text-[14px] hover:bg-[#202020]/6"
              >
                <span className="h-6 w-6 shrink-0 rounded-full bg-linear-to-br from-[#8f8cff] to-[#4b49d8]" />
                <span className="truncate">Todoist Comms</span>
                <ExternalLinkIcon className="ml-auto shrink-0 text-[#202020]/50" />
              </a>
            </li>
          </ul>
        </div>

        {/* Dưới cùng */}
        <div className="shrink-0 px-2 pb-3">
          <SidebarButton icon={<HelpIcon />} label="Help & resources" />
        </div>
      </div>

      {/* Tay nắm kéo ở mép phải: kéo để đổi chiều rộng, nhấp đúp để về mặc định */}
      {!collapsed && (
        <div
          {...resizeHandleProps}
          className={`absolute inset-y-0 right-0 w-1.5 cursor-col-resize touch-none transition-colors hover:bg-[#202020]/10 focus-visible:bg-[#dc4c3e]/40 focus-visible:outline-none ${
            isDragging ? "bg-[#dc4c3e]/30" : ""
          }`}
        />
      )}
    </aside>
  );
}
