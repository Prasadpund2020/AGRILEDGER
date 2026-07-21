import type { NavigationItem } from "../../config/navigation";

interface SidebarNavItemProps {
  item: NavigationItem;
  active: boolean;
  onNavigate: (pageId: string) => void;
}

export function SidebarNavItem({ item, active, onNavigate }: SidebarNavItemProps) {
  const { icon: Icon, label, badge, id } = item;
  return (
    <li>
      <button
        onClick={() => onNavigate(id)}
        aria-current={active ? "page" : undefined}
        className={
          active
            ? "flex w-full items-center gap-3 rounded-xl bg-emerald-300/15 px-3 py-2.5 text-left text-sm font-semibold text-emerald-100 ring-1 ring-inset ring-emerald-300/20"
            : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/60 transition hover:bg-white/5 hover:text-white focus-visible:bg-white/5 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50"
        }
      >
        <Icon size={17} aria-hidden="true" />
        <span className="flex-1">{label}</span>
        {badge && (
          <span
            className="grid h-5 min-w-5 place-items-center rounded-full bg-emerald-400 px-1 text-[10px] font-bold text-emerald-950"
            aria-label={`${badge} pending`}
          >
            {badge}
          </span>
        )}
      </button>
    </li>
  );
}
