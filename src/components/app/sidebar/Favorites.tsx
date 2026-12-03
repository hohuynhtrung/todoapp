import { NavLink } from "react-router-dom";
import { useCompiledFilters } from "@/hooks/useCompiledFilters";
import { useFilters } from "@/contexts/filters-context";
import { useLabels } from "@/contexts/labels-context";
import { useTasks } from "@/contexts/tasks-context";
import { projectColorHex } from "@/utils/project-colors";
import CommandIcon from "../command-menu/CommandIcon";
import { TagIcon } from "../icons";
import { activeClass, idleClass, itemClass } from "./SidebarNavItem";

const sectionTitle =
  "px-3 pb-1 pt-6 text-[14px] font-semibold text-[#202020]/60";

export default function Favorites() {
  const { labels } = useLabels();
  const { filters } = useFilters();
  const { tasks } = useTasks();
  const compiled = useCompiledFilters();

  const favFilters = filters.filter((f) => f.isFavorite);
  const favLabels = labels.filter((l) => l.isFavorite);
  if (favFilters.length + favLabels.length === 0) return null;

  const link = ({ isActive }: { isActive: boolean }) =>
    `${itemClass} ${isActive ? activeClass : idleClass}`;
  const count = (n: number) =>
    n > 0 ? (
      <span className="ml-auto text-xs text-[#202020]/50">{n}</span>
    ) : null;

  return (
    <section>
      <h2 className={sectionTitle}>Favorites</h2>
      <ul className="space-y-0.5">
        {favFilters.map((f) => {
          const result = compiled.get(f.id);
          const n = result?.ok ? tasks.filter(result.test).length : 0;
          return (
            <li key={f.id}>
              <NavLink to={`/app/filter/${f.id}`} className={link}>
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center"
                  style={{ color: projectColorHex(f.color) }}
                >
                  <CommandIcon name="filters" size={18} />
                </span>
                <span className="truncate">{f.name}</span>
                {count(n)}
              </NavLink>
            </li>
          );
        })}

        {favLabels.map((l) => (
          <li key={l.id}>
            <NavLink to={`/app/label/${l.id}`} className={link}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                <TagIcon
                  width={18}
                  height={18}
                  style={{ color: projectColorHex(l.color) }}
                />
              </span>
              <span className="truncate">{l.name}</span>
              {count(tasks.filter((t) => t.labelIds.includes(l.id)).length)}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
