import { Outlet } from "react-router-dom";
import Sidebar from "@/components/app/sidebar/Sidebar";
import IconButton from "@/components/app/IconButton";
import { SidebarToggleIcon } from "@/components/app/icons";
import { useResizableSidebar } from "@/hooks/useResizableSidebar";

export default function AppLayout() {
  const sidebar = useResizableSidebar();

  return (
    <div className="flex h-screen overflow-hidden bg-white text-[#202020]">
      <Sidebar sidebar={sidebar} />

      {/* Các trang của /app hiển thị ở đây */}
      <main className="relative min-w-0 flex-1 overflow-y-auto">
        {sidebar.collapsed && (
          <IconButton
            label="Open sidebar"
            onClick={sidebar.toggle}
            className="absolute left-3 top-3 z-10"
          >
            <SidebarToggleIcon />
          </IconButton>
        )}
        <Outlet />
      </main>
    </div>
  );
}
