import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/app/sidebar/Sidebar";
import IconButton from "@/components/app/IconButton";
import CommandMenu from "@/components/app/command-menu/CommandMenu";
import { SidebarToggleIcon } from "@/components/app/icons";
import { useResizableSidebar } from "@/hooks/useResizableSidebar";
import { ToastProvider } from "@/contexts/ToastProvider";
import { TasksProvider } from "@/contexts/TasksProvider";
import { QuickAddProvider } from "@/contexts/QuickAddProvider";
import { ProjectsProvider } from "@/contexts/ProjectsProvider";
import { LabelsProvider } from "@/contexts/LabelsProvider";
import { FiltersProvider } from "@/contexts/FiltersProvider";
import AppDndProvider from "@/components/app/dnd/AppDndProvider";
import { SectionsProvider } from "@/contexts/SectionsProvider";
import { NotificationsProvider } from "@/contexts/NotificationsProvider";

function AppShell() {
  const sidebar = useResizableSidebar();
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AppDndProvider sidebarCollapsed={sidebar.collapsed}>
      <div className="flex h-screen overflow-hidden bg-white text-[#202020]">
        <Sidebar sidebar={sidebar} onOpenSearch={openSearch} />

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

        <CommandMenu
          open={searchOpen}
          onClose={closeSearch}
          toggleSidebar={sidebar.toggle}
        />
      </div>
    </AppDndProvider>
  );
}

export default function AppLayout() {
  return (
    <ToastProvider>
      <NotificationsProvider>
        <TasksProvider>
          <ProjectsProvider>
            <SectionsProvider>
              <LabelsProvider>
                <FiltersProvider>
                  <QuickAddProvider>
                    <AppShell />
                  </QuickAddProvider>
                </FiltersProvider>
              </LabelsProvider>
            </SectionsProvider>
          </ProjectsProvider>
        </TasksProvider>
      </NotificationsProvider>
    </ToastProvider>
  );
}
