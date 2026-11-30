export type NotificationTab = "all" | "unread";

const TABS: { id: NotificationTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
];

type Props = {
  value: NotificationTab;
  onChange: (tab: NotificationTab) => void;
};

export default function NotificationTabs({ value, onChange }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Notification filter"
      className="inline-flex rounded-full border border-[#202020]/[0.06] bg-[#202020]/[0.05] p-1"
    >
      {TABS.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`rounded-full px-4 py-1.5 text-[15px] font-medium transition-colors ${
              active
                ? "bg-white text-[#202020] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                : "text-[#202020]/60 hover:text-[#202020]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
