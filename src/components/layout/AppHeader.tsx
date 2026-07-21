import { Bell, Menu, Plus, Search } from "lucide-react";
import { dashboardRepository } from "../../services/repositories";

interface AppHeaderProps {
  page: string;
  onOpenMobileNav: () => void;
}

export function AppHeader({ page, onOpenMobileNav }: AppHeaderProps) {
  const dealer = dashboardRepository.getDealer();
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-3 sm:px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="shrink-0 rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold">{page}</p>
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {dealer.storeName} · {dealer.location}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <label className="relative hidden md:block">
          <span className="sr-only">Global search</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={15} />
          <input
            className="h-9 w-44 rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-[width] focus:w-56 focus:border-primary xl:w-56"
            placeholder="Search farmers, products..."
          />
        </label>
        <button
          className="relative rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary p-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 active:scale-[0.98] sm:px-3 sm:py-2">
          <Plus size={15} />
          <span className="hidden sm:inline">New sale</span>
        </button>
      </div>
    </header>
  );
}
