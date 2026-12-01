import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ActivityView from "@/components/app/activity/ActivityView";
import { useProjects } from "@/contexts/projects-context";
import type { ActivityFilters } from "@/types/activity";

export default function CompletedPage() {
  const [searchParams] = useSearchParams();
  const demo = searchParams.get("demo") === "1"; // /app/completed?demo=1 để xem dữ liệu mẫu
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
    // key: đổi project, ngày hoặc chế độ demo thì dựng lại và tải lại từ trang đầu
    <ActivityView
      key={`${project}|${filters.date}|${demo}`}
      demo={demo}
      filters={{ ...filters, project }}
      onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
    />
  );
}
