import { useProjects } from "@/contexts/projects-context";
import { projectColorHex } from "@/utils/project-colors";
import CommandIcon from "../command-menu/CommandIcon";
import { ChevronDownIcon, HashIcon, InboxIcon } from "../icons";
import OptionMenu from "./OptionMenu";
import {
  DATE_OPTIONS,
  buildActionOptions,
  labelOf,
  type Option,
} from "./options";
import type { ActivityFilters } from "@/types/activity";

type Props = {
  demo: boolean;
  filters: ActivityFilters;
  onChange: (patch: Partial<ActivityFilters>) => void;
};

const trigger =
  "flex h-8 items-center gap-2 rounded-lg border border-[#202020]/15 bg-white px-3 text-[14px] hover:bg-[#202020]/[0.04]";
const muted = "shrink-0 text-[#202020]/55";

const WORKSPACE_OPTIONS: Option<"all">[] = [
  { value: "all", label: "All workspaces" },
];
const PEOPLE_OPTIONS: Option<"everyone" | "me">[] = [
  { value: "everyone", label: "Everyone" },
  { value: "me", label: "You" },
];

export default function ActivityFiltersBar({ demo, filters, onChange }: Props) {
  const { projects } = useProjects();

  const projectOptions: Option<string>[] = [
    {
      value: "all",
      label: "All projects",
      icon: <HashIcon width={18} height={18} className="text-[#202020]/45" />,
    },
    {
      value: "inbox",
      label: "Inbox",
      icon: <InboxIcon width={18} height={18} />,
    },
    ...projects.map((p) => ({
      value: p.id,
      label: p.name,
      icon: (
        <HashIcon
          width={18}
          height={18}
          style={{ color: projectColorHex(p.color) }}
        />
      ),
    })),
  ];
  const actionOptions = buildActionOptions(demo);

  return (
    <div className="mt-4 flex flex-wrap gap-3">
      {/* App chưa có workspace nên chỉ có một lựa chọn */}
      <OptionMenu
        label="Workspace"
        value="all"
        options={WORKSPACE_OPTIONS}
        onChange={() => {}}
        triggerClassName={trigger}
        trigger={
          <>
            <CommandIcon name="filters" size={18} className={muted} />
            All workspaces
            <ChevronDownIcon className={muted} />
          </>
        }
      />

      <OptionMenu
        label="Project"
        value={filters.project}
        options={projectOptions}
        onChange={(project) => onChange({ project })}
        menuClassName="w-60"
        triggerClassName={trigger}
        trigger={
          <>
            <HashIcon width={18} height={18} className={muted} />
            <span className="max-w-40 truncate">
              {labelOf(projectOptions, filters.project)}
            </span>
            <ChevronDownIcon className={muted} />
          </>
        }
      />

      <OptionMenu
        label="People"
        value={filters.people}
        options={PEOPLE_OPTIONS}
        onChange={(people) => onChange({ people })}
        menuClassName="w-44"
        triggerClassName={trigger}
        trigger={
          <>
            <CommandIcon name="user" size={18} className={muted} />
            {labelOf(PEOPLE_OPTIONS, filters.people)}
            <ChevronDownIcon className={muted} />
          </>
        }
      />

      <OptionMenu
        label="Actions"
        value={filters.action}
        options={actionOptions}
        onChange={(action) => onChange({ action })}
        triggerClassName={trigger}
        trigger={
          <>
            <CommandIcon name="reporting" size={18} className={muted} />
            {labelOf(actionOptions, filters.action)}
            <ChevronDownIcon className={muted} />
          </>
        }
      />

      <OptionMenu
        label="Date"
        value={filters.date}
        options={DATE_OPTIONS}
        onChange={(date) => onChange({ date })}
        menuClassName="w-48"
        triggerClassName={trigger}
        trigger={
          <>
            <CommandIcon name="upcoming" size={18} className={muted} />
            {labelOf(DATE_OPTIONS, filters.date)}
            <ChevronDownIcon className={muted} />
          </>
        }
      />
    </div>
  );
}
