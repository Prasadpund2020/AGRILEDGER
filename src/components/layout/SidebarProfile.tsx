import { Settings } from "lucide-react";
import { dashboardRepository } from "../../services/repositories";

export function SidebarProfile() {
  const dealer = dashboardRepository.getDealer();
  return (
    <div className="shrink-0 space-y-1 border-t border-white/10 p-3">
      <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/50 transition hover:bg-white/5 hover:text-white focus-visible:bg-white/5 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50">
        <Settings size={16} aria-hidden="true" />
        <span>Settings</span>
      </button>
      <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-800 text-xs font-bold ring-2 ring-emerald-400/30"
          aria-hidden="true"
        >
          {dealer.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{dealer.name}</p>
          <p className="truncate text-xs text-white/50">
            {dealer.storeName}, {dealer.location}
          </p>
        </div>
        <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-400" title="Online" />
      </div>
    </div>
  );
}
