import { useState } from "react";
import ActivityView from "@/components/app/activity/ActivityView";
import { useProjects } from "@/contexts/projects-context";
import type { ActivityFilters } from "@/types/activity";

export default function CompletedPage() {
  const { projects } = useProjects();

  const [filters, setFilters] = useState<ActivityFilters>({
    project: "all",
    action: "all",
    date: "any",
    people: "everyone",
  });

  // Project đang lọc bị xóa (ở sidebar) thì tự quay về "All projects"
  const project =
    filters.project === "all" ||
    filters.project === "inbox" ||
    projects.some((p) => p.id === filters.project)
      ? filters.project
      : "all";

  return (
    // key: đổi project, hành động hoặc ngày thì dựng lại và tải lại từ trang đầu
    <ActivityView
      key={`${project}|${filters.action}|${filters.date}`}
      filters={{ ...filters, project }}
      onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
    />
  );
}
