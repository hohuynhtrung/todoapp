import { NavLink } from "react-router-dom";
import { projectColorHex } from "@/utils/project-colors";
import { HashIcon } from "../icons";
import ProjectMenu from "../projects/ProjectMenu";
import { activeClass, idleClass, itemClass } from "./SidebarNavItem";
import type { Project } from "@/types/project";

type Props = { project: Project; count: number };

export default function ProjectNavItem({ project, count }: Props) {
  return (
    <li className="group/item relative">
      <NavLink
        to={`/app/project/${project.id}`}
        className={({ isActive }) =>
          `${itemClass} pr-9 ${isActive ? activeClass : idleClass}`
        }
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
          <HashIcon
            width={18}
            height={18}
            style={{ color: projectColorHex(project.color) }}
          />
        </span>
        <span className="truncate">{project.name}</span>
        {count > 0 && (
          <span className="ml-auto text-xs text-[#202020]/50 group-focus-within/item:invisible group-hover/item:invisible">
            {count}
          </span>
        )}
      </NavLink>

      {/* Nút "..." chỉ hiện khi rê chuột vào dòng project (nằm cạnh NavLink nên bấm không chuyển trang) */}
      <div className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 focus-within:opacity-100 group-hover/item:opacity-100">
        <ProjectMenu project={project} />
      </div>
    </li>
  );
}
