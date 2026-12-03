import type { NavigateFunction } from "react-router-dom";
import type { IconName } from "./CommandIcon";
import type { ShortcutKeys } from "./Shortcut";
import type { RecentId } from "./useRecentViews";
import type { Project } from "@/types/project";
import type { Filter } from "@/types/filter";
import type { Label } from "@/types/label";

export type Command = {
  id: string;
  label: string;
  icon: IconName;
  shortcut?: ShortcutKeys;
  run?: () => void; // chưa có run thì chọn xong chỉ đóng modal
};

export type CommandGroup = { id: string; label?: string; commands: Command[] };

type Context = {
  navigate: NavigateFunction;
  toggleSidebar: () => void;
  openQuickAdd: () => void;
  openAddProject: () => void;
  projects: Project[];
  recent: RecentId[];
  labels: Label[];
  filters: Filter[];
};

const seq = (...keys: string[]): ShortcutKeys => ({ keys, sequence: true });
const combo = (...keys: string[]): ShortcutKeys => ({ keys });

const RECENT_META: Record<
  RecentId,
  { label: string; icon: IconName; path: string }
> = {
  inbox: { label: "Inbox", icon: "inbox", path: "/app/inbox" },
  today: { label: "Today", icon: "today", path: "/app/today" },
  upcoming: { label: "Upcoming", icon: "upcoming", path: "/app/upcoming" },
};

export function buildCommandGroups({
  navigate,
  toggleSidebar,
  openQuickAdd,
  openAddProject,
  projects,
  labels,
  filters,
  recent,
}: Context): CommandGroup[] {
  const go = (path: string) => () => navigate(path);

  return [
    {
      id: "recent",
      label: "Recently viewed",
      commands: recent.map((id) => ({
        id: `recent-${id}`,
        label: RECENT_META[id].label,
        icon: RECENT_META[id].icon,
        run: go(RECENT_META[id].path),
      })),
    },
    {
      id: "navigation",
      label: "Navigation",
      commands: [
        {
          id: "go-home",
          label: "Go to home",
          icon: "home",
          shortcut: seq("G", "H"),
          run: go("/app/inbox"),
        },
        {
          id: "go-inbox",
          label: "Go to Inbox",
          icon: "inbox",
          shortcut: seq("G", "i"),
          run: go("/app/inbox"),
        },
        {
          id: "go-today",
          label: "Go to Today",
          icon: "today",
          shortcut: seq("G", "T"),
          run: go("/app/today"),
        },
        {
          id: "go-upcoming",
          label: "Go to Upcoming",
          icon: "upcoming",
          shortcut: seq("G", "U"),
          run: go("/app/upcoming"),
        },
        {
          id: "go-filters",
          label: "Go to Filters & Labels",
          icon: "filters",
          shortcut: seq("G", "V"),
          run: go("/app/filters-labels"),
        },
        {
          id: "go-completed",
          label: "Go to Completed",
          icon: "completed",
          shortcut: seq("G", "C"),
          run: go("/app/completed"),
        },
        {
          id: "go-reporting",
          label: "Go to reporting",
          icon: "reporting",
          shortcut: seq("G", "A"),
          run: go("/app/completed"),
        },
        {
          id: "open-project",
          label: "Open project…",
          icon: "projects",
          shortcut: seq("G", "P"),
        },
        {
          id: "open-section",
          label: "Open section…",
          icon: "section",
          shortcut: seq("G", "/"),
        },
        {
          id: "open-label",
          label: "Open label…",
          icon: "label",
          shortcut: seq("G", "L"),
        },
      ],
    },
    {
      id: "projects",
      label: "Projects",
      commands: projects.map((p) => ({
        id: `project-${p.id}`,
        label: p.name,
        icon: "projects" as const,
        run: go(`/app/project/${p.id}`),
      })),
    },
    {
      id: "add",
      label: "Add",
      commands: [
        {
          id: "add-task",
          label: "Add task",
          icon: "add",
          shortcut: combo("Q"),
          run: () => openQuickAdd(),
        },
        {
          id: "add-project",
          label: "Add project",
          icon: "addProject",
          shortcut: combo("Alt", "P"),
          run: () => openAddProject(),
        },
      ],
    },
    {
      id: "view",
      commands: [
        {
          id: "add-section",
          label: "Add section",
          icon: "section",
          shortcut: combo("S"),
        },
        {
          id: "toggle-completed",
          label: "Show/hide completed tasks",
          icon: "completed",
        },
        {
          id: "toggle-all",
          label: "Collapse/expand view",
          icon: "collapse",
          shortcut: combo("Ctrl", "Alt", "T"),
        },
        {
          id: "change-layout",
          label: "Change layout & view",
          icon: "layout",
          shortcut: combo("Shift", "V"),
        },
        {
          id: "comments",
          label: "Comments",
          icon: "comments",
          shortcut: combo("C"),
        },
      ],
    },
    {
      id: "templates",
      label: "Templates",
      commands: [
        {
          id: "browse-templates",
          label: "Browse templates",
          icon: "templates",
        },
        { id: "import-csv", label: "Import from CSV", icon: "import" },
        { id: "export-csv", label: "Export as CSV", icon: "export" },
      ],
    },
    {
      id: "project-tools",
      commands: [
        { id: "email-tasks", label: "Email tasks to project", icon: "email" },
        {
          id: "subscribe-calendar",
          label: "Subscribe to project calendar",
          icon: "projects",
        },
      ],
    },
    {
      id: "open",
      commands: [
        {
          id: "open-productivity",
          label: "Open Productivity",
          icon: "productivity",
          shortcut: seq("O", "P"),
        },
        {
          id: "open-notifications",
          label: "Open notifications",
          icon: "bell",
          shortcut: seq("O", "N"),
          run: go("/app/notifications"),
        },
        {
          id: "open-user-menu",
          label: "Open user menu",
          icon: "user",
          shortcut: seq("O", "U"),
        },
        {
          id: "open-settings",
          label: "Open settings",
          icon: "settings",
          shortcut: seq("O", "S"),
        },
      ],
    },
    {
      id: "help",
      label: "Help",
      commands: [
        {
          id: "shortcuts",
          label: "Show keyboard shortcuts",
          icon: "keyboard",
          shortcut: combo("?"),
        },
      ],
    },
    {
      id: "misc",
      label: "Miscellaneous",
      commands: [
        {
          id: "copy-link",
          label: "Copy link to current view",
          icon: "link",
          shortcut: combo("Shift", "Ctrl", "C"),
          run: () => void navigator.clipboard?.writeText(window.location.href),
        },
        {
          id: "print",
          label: "Print current view",
          icon: "print",
          shortcut: combo("Ctrl", "P"),
          run: () => void setTimeout(() => window.print(), 100), // đợi modal đóng hẳn rồi mới in
        },
        {
          id: "toggle-sidebar",
          label: "Open/close sidebar",
          icon: "menu",
          shortcut: combo("M"),
          run: toggleSidebar,
        },
      ],
    },
    {
      id: "ai",
      label: "AI Assist",
      commands: [
        { id: "create-filter", label: "Create new filter", icon: "sparkle" },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      commands: [
        {
          id: "set-general",
          label: "General",
          icon: "settings",
          shortcut: seq("O", "S"),
        },
        {
          id: "set-theme",
          label: "Theme",
          icon: "theme",
          shortcut: seq("O", "T"),
        },
        { id: "set-sidebar", label: "Sidebar", icon: "sidebar" },
        { id: "set-quick-add", label: "Quick Add", icon: "quickAdd" },
        { id: "set-productivity", label: "Productivity", icon: "productivity" },
        { id: "set-reminders", label: "Reminders", icon: "reminders" },
        { id: "set-notifications", label: "Notifications", icon: "bell" },
        { id: "set-backups", label: "Backups", icon: "backups" },
      ],
    },
    {
      id: "account",
      label: "Account",
      commands: [
        { id: "acc-account", label: "Account", icon: "user" },
        { id: "acc-email", label: "Change email address", icon: "user" },
        { id: "acc-password", label: "Change password", icon: "user" },
        { id: "acc-2fa", label: "Enable 2FA", icon: "user" },
        { id: "acc-recovery", label: "Recovery codes", icon: "user" },
        { id: "acc-delete", label: "Delete account", icon: "user" },
      ],
    },
    {
      id: "subscription",
      label: "Subscription",
      commands: [
        { id: "sub-subscription", label: "Subscription", icon: "subscription" },
      ],
    },
    {
      id: "integrations",
      label: "Integrations",
      commands: [
        { id: "int-integrations", label: "Integrations", icon: "integrations" },
        { id: "int-developer", label: "Developer", icon: "integrations" },
      ],
    },
    {
      id: "labels",
      label: "Labels",
      commands: labels.map((l) => ({
        id: `label-${l.id}`,
        label: `@${l.name}`,
        icon: "label" as const,
        run: go(`/app/label/${l.id}`),
      })),
    },
    {
      id: "filters",
      label: "Filters",
      commands: filters.map((f) => ({
        id: `filter-${f.id}`,
        label: f.name,
        icon: "filters" as const,
        run: go(`/app/filter/${f.id}`),
      })),
    },
  ];
}
